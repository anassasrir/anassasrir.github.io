import { profile } from '../../data/profile';
import { pageMessages } from '../../i18n/messages';
import { closeOnOutsideOrEscape, setDialogOpen } from './dialog';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface Message {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Each field, the error shown under it and the rule it must follow */
const FIELDS = [
  {
    id: 'contactName',
    errorId: 'nameError',
    isValid: (value: string) => value.length >= 2,
    error: 'nameError',
  },
  {
    id: 'contactEmail',
    errorId: 'emailError',
    isValid: (value: string) => EMAIL_PATTERN.test(value),
    error: 'emailError',
  },
  {
    id: 'contactMessage',
    errorId: 'messageError',
    isValid: (value: string) => value.length >= 5,
    error: 'messageError',
  },
] as const;

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
const valueOf = (id: string) => byId<HTMLInputElement>(id)?.value.trim() ?? '';

/** Text written in the form when it opens, such as the question the chat could not answer */
export interface ContactPrefill {
  subject?: string;
  message?: string;
}

let openDialog: ((prefill?: ContactPrefill) => void) | undefined;

/** The message field grows with its text (up to a limit), so a prefilled message shows whole */
const MAX_MESSAGE_HEIGHT = 260;
function fitToText(field: HTMLTextAreaElement) {
  field.style.height = 'auto';
  if (field.scrollHeight > field.clientHeight) {
    field.style.height = `${Math.min(field.scrollHeight + 2, MAX_MESSAGE_HEIGHT)}px`;
  }
}

/** Opens the contact form, from any [data-open-contact] element, the search palette or the chat */
export function openContactForm(prefill?: ContactPrefill) {
  openDialog?.(prefill);
}

/** Sends through Web3Forms; returns the reason of a failure, or nothing once sent */
async function send(message: Message): Promise<string | undefined> {
  const text = pageMessages().contact;
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: profile.web3formsKey,
        ...message,
        from_name: message.name,
        botcheck: '',
      }),
    });
    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      message?: string;
    } | null;
    if (response.ok && (data?.success === true || data?.success === 'true')) return undefined;
    return data?.message || text.serviceError(response.status);
  } catch {
    return text.networkError;
  }
}

/** A link that writes the same message in the visitor's own mail application */
function mailtoLink({ name, email, subject, message }: Message) {
  const text = pageMessages().contact;
  const body = `${text.from} ${name} <${email}>\n\n${message}`;
  const link = document.createElement('a');
  link.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.className = 'contact-form-alert-link';
  link.textContent = text.mailto;
  return link;
}

/** Contact form dialog (ContactModal.astro): checks the fields, then sends the message */
export function initContactForm() {
  const dialog = byId('contactModal');
  const form = byId<HTMLFormElement>('contactForm');
  const success = byId('contactSuccessState');
  const alert = byId('contactFormError');
  const submit = byId<HTMLButtonElement>('submitContactBtn');
  if (!dialog || !form || !success || !alert || !submit) return;
  const text = pageMessages().contact;
  const submitLabel = submit.querySelector('.btn-text');
  const spinner = submit.querySelector<HTMLElement>('.btn-spinner');

  const setError = (field: (typeof FIELDS)[number], message: string) => {
    byId(field.id)?.classList.toggle('invalid', !!message);
    const error = byId(field.errorId);
    if (error) error.textContent = message;
  };
  const clearErrors = () => {
    FIELDS.forEach((field) => setError(field, ''));
    alert.hidden = true;
  };
  const setSending = (sending: boolean) => {
    submit.disabled = sending;
    if (submitLabel) submitLabel.textContent = sending ? text.sending : text.send;
    if (spinner) spinner.hidden = !sending;
  };

  /** What the last opening wrote in the form */
  let filled = { subject: '', message: '' };

  const open = (prefill?: ContactPrefill) => {
    setDialogOpen(dialog, 'show', true);
    // A new message after one was sent starts from an empty form
    if (!success.hidden) {
      form.reset();
      form.hidden = false;
      success.hidden = true;
      setSending(false);
    }
    clearErrors();
    const subject = byId<HTMLInputElement>('contactSubject');
    const message = byId<HTMLTextAreaElement>('contactMessage');
    // Text written by the chat that the visitor left as is goes away on any other opening
    if (subject && subject.value === filled.subject) subject.value = '';
    if (message && message.value === filled.message) message.value = '';
    filled = { subject: prefill?.subject ?? '', message: prefill?.message ?? '' };
    if (subject && prefill?.subject) subject.value = prefill.subject;
    if (message && prefill?.message) message.value = prefill.message;
    if (message) fitToText(message);
    setTimeout(() => byId('contactName')?.focus(), 150);
  };
  const close = () => {
    setDialogOpen(dialog, 'show', false);
    clearErrors();
  };
  openDialog = open;

  document.querySelectorAll('[data-open-contact]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      open();
    });
  });
  const messageField = byId<HTMLTextAreaElement>('contactMessage');
  messageField?.addEventListener('input', () => fitToText(messageField));
  for (const id of ['closeContactModal', 'cancelContactBtn', 'closeSuccessBtn']) {
    byId(id)?.addEventListener('click', close);
  }
  closeOnOutsideOrEscape(dialog, () => dialog.classList.contains('show'), close);

  // An error goes away as soon as the field becomes valid
  for (const field of FIELDS) {
    byId(field.id)?.addEventListener('input', () => {
      if (field.isValid(valueOf(field.id))) setError(field, '');
    });
  }

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    clearErrors();
    const invalid = FIELDS.filter((field) => !field.isValid(valueOf(field.id)));
    invalid.forEach((field) => setError(field, text[field.error]));
    if (invalid.length) return;

    const message: Message = {
      name: valueOf('contactName'),
      email: valueOf('contactEmail'),
      subject: valueOf('contactSubject') || text.defaultSubject,
      message: valueOf('contactMessage'),
    };
    setSending(true);
    const failure = await send(message);
    setSending(false);

    if (!failure) {
      form.hidden = true;
      success.hidden = false;
      return;
    }
    // The reason comes from the server: written as text, never as HTML
    const title = document.createElement('strong');
    title.textContent = text.failed;
    alert.replaceChildren(
      '⚠️ ',
      title,
      ` ${failure}`,
      document.createElement('br'),
      document.createElement('br'),
      mailtoLink(message),
      '.',
    );
    alert.hidden = false;
  });
}

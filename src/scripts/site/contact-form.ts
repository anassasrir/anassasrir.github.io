import { profile } from '../../data/profile';
import { closeOnOutsideOrEscape, setDialogOpen } from './dialog';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DEFAULT_SUBJECT = 'Nouveau message portfolio';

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
    error: 'Veuillez indiquer votre nom ou société.',
  },
  {
    id: 'contactEmail',
    errorId: 'emailError',
    isValid: (value: string) => EMAIL_PATTERN.test(value),
    error: 'Veuillez entrer une adresse email valide.',
  },
  {
    id: 'contactMessage',
    errorId: 'messageError',
    isValid: (value: string) => value.length >= 5,
    error: 'Veuillez saisir votre message (min. 5 caractères).',
  },
] as const;

const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
const valueOf = (id: string) => byId<HTMLInputElement>(id)?.value.trim() ?? '';

let openDialog: (() => void) | undefined;

/** Opens the contact form, from any [data-open-contact] element or the search palette */
export function openContactForm() {
  openDialog?.();
}

/** Sends through Web3Forms; returns the reason of a failure, or nothing once sent */
async function send(message: Message): Promise<string | undefined> {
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
    return data?.message || `Erreur Web3Forms (code ${response.status})`;
  } catch {
    return "Erreur de connexion lors de l'envoi du message.";
  }
}

/** A link that writes the same message in the visitor's own mail application */
function mailtoLink({ name, email, subject, message }: Message) {
  const body = `De : ${name} <${email}>\n\n${message}`;
  const link = document.createElement('a');
  link.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  link.className = 'contact-form-alert-link';
  link.textContent = "Cliquez ici pour l'envoyer directement via votre messagerie";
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
    if (submitLabel) submitLabel.textContent = sending ? 'Envoi en cours...' : 'Envoyer le message';
    if (spinner) spinner.hidden = !sending;
  };

  const open = () => {
    setDialogOpen(dialog, 'show', true);
    // A new message after one was sent starts from an empty form
    if (!success.hidden) {
      form.reset();
      form.hidden = false;
      success.hidden = true;
      setSending(false);
    }
    clearErrors();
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
    invalid.forEach((field) => setError(field, field.error));
    if (invalid.length) return;

    const message: Message = {
      name: valueOf('contactName'),
      email: valueOf('contactEmail'),
      subject: valueOf('contactSubject') || DEFAULT_SUBJECT,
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
    title.textContent = "Échec d'envoi :";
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

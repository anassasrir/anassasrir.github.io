/**
 * Conversation of the chat panel (ChatPanel.astro), loaded the first time the panel opens:
 * sends the question to the Worker (chat/) with a Turnstile token, then shows the checked answer
 * and its sources, or what to do when there is none (the contact form, filled with the question).
 */
import type { ChatAnswer, ChatStatus } from '../../../chat/src/answer';
import type { Turn } from '../../../chat/src/prompt';
import { chatConfig } from '../../data/chat';
import { documentLocale } from '../../i18n';
import { pageMessages } from '../../i18n/messages';
import { answerNodes, isSitePath, pagePath, smallTalk } from './chat-format';
import { openContactForm } from './contact-form';
import { createTurnstile } from './turnstile';

/** The last 4 exchanges, as the Worker reads them */
const MAX_HISTORY = 8;
const STATUSES: readonly ChatStatus[] = ['answered', 'unknown', 'refused', 'limit', 'error'];

const element = <K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className: string,
  text?: string,
) => {
  const node = document.createElement(tag);
  node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

export interface Conversation {
  /** Sends the question typed in the field */
  submit(): void;
  /** Sends a suggested question */
  ask(question: string): void;
}

export function initChatPanel(panel: HTMLElement, close: () => void): Conversation | undefined {
  const log = panel.querySelector<HTMLElement>('#chatLog');
  const input = panel.querySelector<HTMLInputElement>('#chatInput');
  const send = panel.querySelector<HTMLButtonElement>('#chatSend');
  const check = panel.querySelector<HTMLElement>('#chatTurnstile');
  if (!log || !input || !send || !check) return undefined;
  const lang = documentLocale();
  const text = pageMessages().chat;
  const turnstile = createTurnstile(check, chatConfig.turnstileSiteKey, lang);
  turnstile.preload();

  const history: Turn[] = [];
  let busy = false;

  const scrollDown = () => log.scrollTo({ top: log.scrollHeight });
  const setBusy = (value: boolean) => {
    busy = value;
    send.disabled = value;
    log.setAttribute('aria-busy', String(value));
  };

  async function request(question: string): Promise<ChatAnswer> {
    try {
      const token = await turnstile.token();
      const response = await fetch(chatConfig.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          lang,
          page: pagePath(window.location.pathname),
          history,
          token,
        }),
      });
      const data = (await response.json().catch(() => null)) as ChatAnswer | null;
      if (data && STATUSES.includes(data.status)) return data;
      return { status: response.status === 429 ? 'limit' : 'error' };
    } catch {
      return { status: 'error' };
    }
  }

  const contactButton = (question: string) => {
    const button = element('button', 'chat-contact', text.contact);
    button.type = 'button';
    button.addEventListener('click', () => {
      close();
      openContactForm({ subject: text.contactSubject, message: text.contactMessage(question) });
    });
    return button;
  };

  const answerBubble = (answer: ChatAnswer, question: string) => {
    const bubble = element('div', `chat-msg chat-msg-reply chat-msg-${answer.status}`);
    bubble.dataset.status = answer.status;
    if (answer.status === 'answered' && answer.answer) {
      bubble.append(...answerNodes(answer.answer));
      const sources = (answer.sources ?? []).filter((source) => isSitePath(source.url));
      if (sources.length) {
        const nav = element('nav', 'chat-sources');
        nav.setAttribute('aria-label', text.sources);
        nav.append(element('span', 'chat-sources-label', text.sources));
        for (const source of sources) {
          const link = element('a', 'chat-source', source.title);
          link.href = source.url;
          // A link to the page in view only scrolls: the panel makes way for it
          link.addEventListener('click', close);
          nav.append(link);
        }
        bubble.append(nav);
      }
      return bubble;
    }
    const status = answer.status === 'answered' ? 'unknown' : answer.status;
    bubble.append(element('p', '', text[status]), contactButton(question));
    return bubble;
  };

  async function ask(question: string) {
    if (busy || !log) return;
    setBusy(true);
    panel.querySelector('.chat-suggestions')?.remove();
    log.append(element('div', 'chat-msg chat-msg-user', question));
    const kind = smallTalk(question);
    if (kind) {
      const reply = element('div', 'chat-msg chat-msg-reply');
      reply.dataset.status = kind;
      reply.append(element('p', '', text[kind]));
      log.append(reply);
      scrollDown();
      setBusy(false);
      return;
    }
    const typing = element('div', 'chat-msg chat-msg-reply chat-typing');
    typing.append(
      element('span', 'chat-typing-dots'),
      element('span', 'chat-visually-hidden', text.thinking),
    );
    log.append(typing);
    scrollDown();

    const answer = await request(question);
    typing.replaceWith(answerBubble(answer, question));
    if (answer.status === 'answered' && answer.answer) {
      history.push(
        { role: 'user', content: question },
        { role: 'assistant', content: answer.answer },
      );
      history.splice(0, Math.max(0, history.length - MAX_HISTORY));
    }
    scrollDown();
    setBusy(false);
    input?.focus();
  }

  return {
    submit() {
      const question = input.value.trim();
      if (!question || busy) return;
      input.value = '';
      void ask(question);
    },
    ask(question) {
      if (question) void ask(question);
    },
  };
}

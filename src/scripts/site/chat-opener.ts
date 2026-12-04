/**
 * Opens and closes the chat panel (ChatPanel.astro), from any [data-open-chat] element, the search
 * palette or the #chat address. Never on its own. The conversation code and Turnstile are loaded
 * the first time it opens, so pages where nobody asks anything load nothing more.
 */
import type { Conversation } from './chat-panel';
import { closeOnOutsideOrEscape, setDialogOpen, trapFocus } from './dialog';

let panel: HTMLElement | null = null;
let opener: HTMLElement | null = null;
let conversation: Promise<Conversation | undefined> | undefined;

const isOpen = () => !!panel?.classList.contains('show');
const focusInput = () => document.getElementById('chatInput')?.focus();

function closeChat() {
  if (!panel || !isOpen()) return;
  setDialogOpen(panel, 'show', false);
  if (window.location.hash === '#chat') {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  opener?.focus();
}

/** Opens the panel; the first time, loads the conversation */
export function openChat() {
  if (!panel || isOpen()) return;
  opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  setDialogOpen(panel, 'show', true);
  loadConversation();
  setTimeout(focusInput, 150);
}

function loadConversation() {
  const current = panel;
  if (current) {
    conversation ??= import('./chat-panel').then(({ initChatPanel }) =>
      initChatPanel(current, closeChat),
    );
  }
  return conversation;
}

export function initChatOpener() {
  panel = document.getElementById('chatPanel');
  const card = panel?.querySelector<HTMLElement>('.chat-panel-card');
  if (!panel || !card) return;

  document.querySelectorAll('[data-open-chat]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      openChat();
    });
  });
  document.getElementById('closeChatPanel')?.addEventListener('click', closeChat);
  closeOnOutsideOrEscape(panel, isOpen, closeChat);
  card.addEventListener('keydown', (event) => trapFocus(card, event));
  // A question sent while the conversation is still loading waits for it
  document.getElementById('chatForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    void loadConversation()?.then((loaded) => loaded?.submit());
  });
  panel.querySelectorAll<HTMLButtonElement>('[data-chat-suggestion]').forEach((button) => {
    button.addEventListener('click', () => {
      void loadConversation()?.then((loaded) => loaded?.ask(button.textContent?.trim() ?? ''));
    });
  });

  if (window.location.hash === '#chat') openChat();
  window.addEventListener('hashchange', () => {
    if (window.location.hash === '#chat') openChat();
  });
}

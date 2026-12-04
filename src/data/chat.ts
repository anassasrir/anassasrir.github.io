import type { Localized } from '../i18n';

/**
 * The chat of the site (ChatPanel.astro) and the Worker that answers it (chat/).
 * Both values are public. A local Worker (`pnpm chat:dev`) is reached by setting
 * PUBLIC_CHAT_URL=http://localhost:8787/ask and the Turnstile test key 1x00000000000000000000AA
 * in PUBLIC_TURNSTILE_SITEKEY.
 */
export const chatConfig = {
  endpoint: import.meta.env.PUBLIC_CHAT_URL || 'https://chat.anass-asrir-auditeur.workers.dev/ask',
  turnstileSiteKey: import.meta.env.PUBLIC_TURNSTILE_SITEKEY || '0x4AAAAAAGewxQLcjkXI-EpU',
};

/** Same limit as the Worker */
export const MAX_QUESTION = 500;

/** Questions offered before the first one, each answered by the content of the site */
export const chatSuggestions: Localized<readonly string[]> = {
  fr: [
    'Quel est le poste actuel d’Anass ?',
    'Quels frameworks de test a-t-il utilisés ?',
    'Quelles formations propose-t-il ?',
    'Quels sont ses projets personnels ?',
  ],
  en: [
    'What is Anass’s current role?',
    'Which test frameworks has he used?',
    'Which courses does he offer?',
    'What are his side projects?',
  ],
};

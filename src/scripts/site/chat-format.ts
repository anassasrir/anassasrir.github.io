/**
 * Turns an answer of the chat into elements. Nothing is read as HTML: the text is written as text,
 * only **bold**, list items and paragraphs keep their shape.
 */

const BOLD = /(\*\*[^*\n]+\*\*)/g;
const LIST_ITEM = /^(?:[-*•]|\d+[.)])\s+(.*)$/;

function inline(text: string): Node[] {
  return text
    .split(BOLD)
    .filter(Boolean)
    .map((part) => {
      if (part.length > 4 && part.startsWith('**') && part.endsWith('**')) {
        const strong = document.createElement('strong');
        strong.textContent = part.slice(2, -2);
        return strong;
      }
      return document.createTextNode(part);
    });
}

/** Paragraphs and lists of an answer */
export function answerNodes(answer: string): HTMLElement[] {
  const blocks: HTMLElement[] = [];
  for (const block of answer.split(/\n\s*\n/)) {
    let list: HTMLUListElement | undefined;
    let paragraph: HTMLParagraphElement | undefined;
    for (const raw of block.split('\n')) {
      // A heading reads as a line in bold
      const line = raw.trim().replace(/^#{1,6}\s+(.*)$/, '**$1**');
      if (!line) continue;
      const item = LIST_ITEM.exec(line);
      if (item) {
        paragraph = undefined;
        if (!list) {
          list = document.createElement('ul');
          blocks.push(list);
        }
        const entry = document.createElement('li');
        entry.append(...inline(item[1]));
        list.append(entry);
        continue;
      }
      list = undefined;
      if (paragraph) paragraph.append(document.createElement('br'));
      else {
        paragraph = document.createElement('p');
        blocks.push(paragraph);
      }
      paragraph.append(...inline(line));
    }
  }
  return blocks;
}

/** Path of the page as the corpus writes it: /about, /en/blog/…, / */
export const pagePath = (pathname: string) =>
  pathname
    .replace(/\.html$/, '')
    .replace(/\/index$/, '')
    .replace(/\/$/, '') || '/';

/** Only the pages of the site become links, never another address */
export const isSitePath = (url: string) => url.startsWith('/') && !url.startsWith('//');

export type SmallTalk = 'greeting' | 'wellbeing' | 'identity' | 'thanks' | 'bye';

/** Lower case, without accents or punctuation: "Comment ça va ?" → "comment ca va" */
const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’`]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const either = (...phrases: string[]) => `(?:${phrases.join('|')})`;
const GREETING = either(
  'bonjour',
  'bonsoir',
  'salut',
  'coucou',
  'hello',
  'hi',
  'hey',
  'yo',
  'good (?:morning|afternoon|evening)',
);
const WHO = "(?:anass|a tous|there|everyone|toi|vous|et toi|et vous|and you|l'ami|le chat)";
/** Each kind, said alone or after a greeting ("bonjour, ça va ?") */
const PHRASES: [Exclude<SmallTalk, 'greeting'>, string][] = [
  [
    'wellbeing',
    either(
      'ca va(?: bien)?',
      'comment (?:ca va|vas tu|tu vas|allez vous|vous allez)',
      'tu vas bien',
      'vous allez bien',
      'la forme',
      'quoi de neuf',
      'how are (?:you|u)(?: doing)?',
      "how's it going",
      'how is it going',
      "what's up",
      'whats up',
      'sup',
    ),
  ],
  [
    'identity',
    either(
      'qui es tu',
      'qui etes vous',
      'tu es qui',
      'vous etes qui',
      "t'es qui",
      "c'est quoi (?:ce chat|ca)",
      'que (?:sais|peux) tu faire',
      'que (?:savez|pouvez) vous faire',
      'tu (?:sers|sais faire) (?:a )?quoi',
      'tu fais quoi',
      'comment (?:ca marche|tu marches|fonctionnes tu)',
      'aide(?: moi)?',
      'help(?: me)?',
      'who are you',
      'what are you',
      'what (?:can|do) you do',
      'how does (?:this|it) work',
      'are you (?:a robot|human|real)',
      'es tu (?:un robot|humain)',
    ),
  ],
  [
    'thanks',
    either(
      'merci(?: beaucoup| bien| infiniment)?',
      'thanks?(?: a lot| so much)?',
      'thank you(?: very much| so much)?',
      'super merci',
      'parfait merci',
      'top merci',
      'ok merci',
      'great thanks',
      'cool thanks',
    ),
  ],
  [
    'bye',
    either(
      'au revoir',
      'a bientot',
      'a plus',
      'bonne (?:journee|soiree)',
      'bye(?: bye)?',
      'goodbye',
      'see you(?: soon)?',
      'have a (?:nice|good) day',
    ),
  ],
];
const AFTER_GREETING = new RegExp(`^(?:${GREETING}(?: ${WHO})? )?`);
const ALONE = new RegExp(`^${GREETING}(?: ${WHO})?$`);
const KINDS = PHRASES.map(
  ([kind, phrase]) => [kind, new RegExp(`^${phrase}(?: ${WHO})?$`)] as const,
);

/**
 * Small talk without a question about the site (greeting, "how are you", "who are you", thanks,
 * goodbye): the panel answers it without asking the Worker. A real question that starts with a
 * greeting ("bonjour, où travaille-t-il ?") is not small talk.
 */
export function smallTalk(question: string): SmallTalk | undefined {
  const text = plain(question);
  if (ALONE.test(text)) return 'greeting';
  const rest = text.replace(AFTER_GREETING, '');
  return KINDS.find(([, pattern]) => pattern.test(rest))?.[0];
}

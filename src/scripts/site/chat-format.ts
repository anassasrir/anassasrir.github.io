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

const GREETING =
  /^(?:bonjour|bonsoir|salut|coucou|hello|hi|hey|good (?:morning|afternoon|evening))(?:\s+(?:anass|à tous|there))?[\s!.,]*$/i;
const THANKS =
  /^(?:merci(?: beaucoup| bien)?|thanks?(?: a lot)?|thank you(?: very much)?)[\s!.,]*$/i;

/** A greeting or a thank-you alone: the panel answers it without asking the Worker */
export function smallTalk(question: string): 'greeting' | 'thanks' | undefined {
  const text = question.trim();
  if (GREETING.test(text)) return 'greeting';
  if (THANKS.test(text)) return 'thanks';
  return undefined;
}

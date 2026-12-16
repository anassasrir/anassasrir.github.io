import type { SearchEntry } from '../../data/types';
import { pageMessages } from '../../i18n/messages';
import { openChat } from './chat-opener';
import { openContactForm } from './contact-form';
import { setDialogOpen } from './dialog';
import { openQrModal } from './qr-modal';
import { searchEntries, type SearchResult } from './search';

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

/** Goes to a result: a page, an anchor of the current page, a link, or opens a dialog */
function run(result: SearchResult) {
  if (result.url === 'action:open-contact') return openContactForm();
  if (result.url === 'action:open-chat') return openChat();
  if (result.url === 'action:open-qr') return openQrModal();
  if (/^https?:/.test(result.url)) {
    window.open(result.url, '_blank', 'noopener,noreferrer');
    return;
  }

  // An anchor of the current page scrolls there instead of reloading it
  const [path, hash] = result.url.split('#');
  if (hash) {
    const current = window.location.pathname.replace(/(\.html|\/index|\/)$/, '');
    const target = document.getElementById(hash);
    if (current === path.replace(/\/$/, '') && target) {
      target.scrollIntoView({ behavior: 'smooth' });
      window.location.hash = hash;
      return;
    }
  }
  window.location.href = result.url;
}

/** ⌘K / Ctrl+K palette (CommandPalette.astro): full-text search of the site, keyboard driven */
export function initCommandPalette(index: readonly SearchEntry[]) {
  const palette = document.getElementById('cmdPalette');
  const input = document.getElementById('cmdSearchInput') as HTMLInputElement | null;
  const list = document.getElementById('cmdResultsList');
  if (!palette || !input || !list) return;

  let results: SearchResult[] = [];
  let selected = 0;

  const isOpen = () => palette.classList.contains('active');
  const close = () => setDialogOpen(palette, 'active', false);
  const open = () => {
    setDialogOpen(palette, 'active', true);
    input.value = '';
    render('');
    setTimeout(() => input.focus(), 50);
  };
  const choose = (result: SearchResult | undefined) => {
    if (!result) return;
    close();
    run(result);
  };

  const select = (position: number) => {
    selected = position;
    list.querySelectorAll('.cmd-item').forEach((item, itemPosition) => {
      item.classList.toggle('selected', itemPosition === selected);
      if (itemPosition === selected) item.scrollIntoView({ block: 'nearest' });
    });
  };

  const renderEmpty = (query: string) => {
    const { noResult, suggestions: words } = pageMessages().palette;
    const empty = element('div', 'cmd-empty', noResult);
    empty.append(element('strong', 'cmd-empty-query', `"${query}"`), '.');
    const suggestions = element('div', 'cmd-empty-suggestions');
    // Offered when nothing matches
    for (const word of words) {
      const button = element('button', 'cmd-kbd-badge cmd-empty-suggestion', word);
      button.type = 'button';
      button.addEventListener('click', () => {
        input.value = word;
        render(word);
      });
      suggestions.append(button);
    }
    empty.append(suggestions);
    list.replaceChildren(empty);
  };

  const render = (query: string) => {
    selected = 0;
    // Grouped by category, in the order of their best result; the keyboard follows this order
    const groups = new Map<string, SearchResult[]>();
    for (const result of searchEntries(index, query)) {
      groups.set(result.category, [...(groups.get(result.category) ?? []), result]);
    }
    results = [...groups.values()].flat();
    if (!results.length) return renderEmpty(query);

    let position = 0;
    const nodes: HTMLElement[] = [];
    for (const [category, entries] of groups) {
      nodes.push(element('div', 'cmd-group-label', category));
      for (const result of entries) {
        const itemPosition = position++;
        const item = element('div', `cmd-item${itemPosition === selected ? ' selected' : ''}`);
        item.setAttribute('role', 'button');
        item.tabIndex = 0;
        item.dataset.index = String(itemPosition);
        const left = element('div', 'cmd-item-left');
        const text = document.createElement('div');
        text.append(
          element('span', 'cmd-item-title', result.title),
          element('span', 'cmd-item-subtitle', result.displaySubtitle),
        );
        left.append(element('span', 'cmd-item-icon', result.icon), text);
        item.append(left, element('span', 'cmd-item-action', result.action));
        item.addEventListener('click', () => choose(results[itemPosition]));
        item.addEventListener('mouseenter', () => select(itemPosition));
        nodes.push(item);
      }
    }
    list.replaceChildren(...nodes);
  };

  document.getElementById('openCmdBtn')?.addEventListener('click', open);
  palette.addEventListener('click', (event) => {
    if (event.target === palette) close();
  });
  window.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (isOpen()) close();
      else open();
    }
    if (event.key === 'Escape' && isOpen()) close();
  });

  input.addEventListener('input', () => render(input.value));
  input.addEventListener('keydown', (event) => {
    if (!results.length) return;
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      select((selected + 1) % results.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      select((selected - 1 + results.length) % results.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      choose(results[selected]);
    }
  });

  render('');
}

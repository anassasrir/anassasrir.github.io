import { showToast } from './site/toast';

/**
 * CV download menu of the home page. The button opens the menu of versions;
 * its FR / EN badges download that version straight away.
 */
export function initCvMenu() {
  const wrapper = document.getElementById('cvDropdownWrapper');
  const btn = document.getElementById('cvDropdownBtn');
  const popover = document.getElementById('cvMenuPopover');
  if (!wrapper || !btn || !popover) return;

  const setOpen = (open: boolean) => {
    popover.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', (e) => {
    const badge = (e.target as Element).closest<HTMLElement>('[data-dl-lang]');
    if (!badge) {
      setOpen(!popover.classList.contains('is-open'));
      return;
    }
    e.stopPropagation();
    const link = document.createElement('a');
    link.download = badge.dataset.file ?? '';
    link.href = `/${link.download}`;
    document.body.append(link);
    link.click();
    link.remove();
    if (badge.dataset.toast) showToast(badge.dataset.toast);
  });

  document.addEventListener('click', (e) => {
    if (!wrapper.contains(e.target as Node)) setOpen(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popover.classList.contains('is-open')) setOpen(false);
  });
}

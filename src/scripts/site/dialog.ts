/** Shows or hides a dialog backdrop, locking the page scroll while it is open */
export function setDialogOpen(dialog: HTMLElement, openClass: string, open: boolean) {
  dialog.classList.toggle(openClass, open);
  dialog.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

/** Closes on a click on the backdrop itself (outside the card) and on Escape */
export function closeOnOutsideOrEscape(
  dialog: HTMLElement,
  isOpen: () => boolean,
  close: () => void,
) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) close();
  });
}

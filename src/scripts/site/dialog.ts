const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/** Focusable elements of a dialog that are shown */
const focusableIn = (container: HTMLElement) =>
  [...container.querySelectorAll<HTMLElement>(FOCUSABLE)].filter(
    (item) => item.getClientRects().length > 0,
  );

/** Keeps Tab and Shift+Tab inside an open dialog */
export function trapFocus(container: HTMLElement, event: KeyboardEvent) {
  if (event.key !== 'Tab') return;
  const items = focusableIn(container);
  const first = items[0];
  const last = items.at(-1);
  if (!first || !last) return;
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

/** The element that had the focus when each dialog opened, to give it back on closing */
const openers = new WeakMap<HTMLElement, HTMLElement>();
const trapped = new WeakSet<HTMLElement>();

/**
 * Shows or hides a dialog backdrop, locking the page scroll while it is open.
 * Closed, the dialog is inert: out of the keyboard order and of assistive technologies.
 * Open, the keyboard stays inside it; closed, the focus goes back where it was.
 */
export function setDialogOpen(dialog: HTMLElement, openClass: string, open: boolean) {
  const wasOpen = dialog.classList.contains(openClass);
  dialog.classList.toggle(openClass, open);
  dialog.setAttribute('aria-hidden', String(!open));
  dialog.inert = !open;
  document.body.style.overflow = open ? 'hidden' : '';

  if (!trapped.has(dialog)) {
    trapped.add(dialog);
    dialog.addEventListener('keydown', (event) => trapFocus(dialog, event));
  }

  if (open && !wasOpen) {
    if (document.activeElement instanceof HTMLElement && document.activeElement !== document.body) {
      openers.set(dialog, document.activeElement);
    }
    // Dialogs focus their own field; the others get the focus on their first control
    setTimeout(() => {
      if (dialog.classList.contains(openClass) && !dialog.contains(document.activeElement)) {
        focusableIn(dialog)[0]?.focus();
      }
    }, 200);
  } else if (!open && wasOpen) {
    const opener = openers.get(dialog);
    openers.delete(dialog);
    const focusLost =
      dialog.contains(document.activeElement) || document.activeElement === document.body;
    if (opener?.isConnected && focusLost) opener.focus();
  }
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

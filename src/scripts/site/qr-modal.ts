import { pageMessages } from '../../i18n/messages';
import { closeOnOutsideOrEscape, setDialogOpen } from './dialog';
import { showToast } from './toast';

const SITE_URL = 'https://anassasrir.github.io/';

let dialog: HTMLElement | null = null;

export function openQrModal() {
  if (dialog) setDialogOpen(dialog, 'active', true);
}

function closeQrModal() {
  if (dialog) setDialogOpen(dialog, 'active', false);
}

/** Copies through a hidden field where the clipboard API is missing or refused */
function copyWithSelection(text: string) {
  const field = document.createElement('input');
  field.value = text;
  document.body.append(field);
  field.select();
  document.execCommand('copy');
  field.remove();
}

/** Window with the QR code of the site (QrModal.astro), opened by the button of the header */
export function initQrModal() {
  dialog = document.getElementById('qrModal');
  if (!dialog) return;

  document.querySelectorAll('[data-open-qr]').forEach((button) => {
    button.addEventListener('click', openQrModal);
  });
  document.getElementById('closeQrModal')?.addEventListener('click', closeQrModal);
  closeOnOutsideOrEscape(dialog, () => !!dialog?.classList.contains('active'), closeQrModal);

  document.getElementById('copyQrUrlBtn')?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(SITE_URL);
    } catch {
      copyWithSelection(SITE_URL);
    }
    showToast(pageMessages().qr.copied);
  });
}

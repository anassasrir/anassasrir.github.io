/** Notice at the bottom of the screen (Toast.astro), hidden again after 3 seconds */
let hideTimer: ReturnType<typeof setTimeout> | undefined;

export function showToast(message: string) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toastMsg');
  if (!toast || !text) return;

  text.textContent = message;
  toast.classList.add('show');
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

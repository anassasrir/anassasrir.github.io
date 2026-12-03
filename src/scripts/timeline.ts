/**
 * Jobs timeline of the About page: the year chips and dots scroll to their job,
 * and the job being read (under 42% of the screen height) is highlighted.
 */
export function initTimeline() {
  const wrap = document.getElementById('timelineWrap');
  if (!wrap) return;
  const items = [...wrap.querySelectorAll<HTMLElement>('.timeline-item')];
  if (!items.length) return;

  // Clicking a year or a dot scrolls to the job and briefly spotlights it
  wrap.querySelectorAll<HTMLElement>('.timeline-year-chip, .stepper-node').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const card = document.getElementById(trigger.dataset.target ?? '');
      if (!card) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });

      items.forEach((item) => item.classList.remove('is-spotlighted'));
      const item = card.closest('.timeline-item');
      if (item) {
        item.classList.add('is-spotlighted');
        setTimeout(() => item.classList.remove('is-spotlighted'), 2200);
      }
    });
  });

  // The job under the reading line gets the highlight; the first one by default
  let ticking = false;
  function updateActive() {
    const focalY = window.innerHeight * 0.42;
    let active = items[0];
    items.forEach((item) => {
      const rect = item.querySelector('.timeline-card')?.getBoundingClientRect();
      if (rect && rect.top <= focalY && rect.bottom >= focalY - 40) active = item;
    });
    items.forEach((item) => item.classList.toggle('is-active', item === active));
    ticking = false;
  }

  const schedule = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateActive);
    }
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  updateActive();
}

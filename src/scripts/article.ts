/** Reading progress of an article: a bar at the top that fills as the article is read */
export function initReadingProgress() {
  const bar = document.getElementById('readingProgress');
  const article = document.querySelector<HTMLElement>('.article-body');
  if (!bar || !article) return;

  let frame = 0;
  function update() {
    frame = 0;
    const { top, height } = article!.getBoundingClientRect();
    const read = Math.min(1, Math.max(0, -top / Math.max(1, height - window.innerHeight)));
    bar!.style.transform = `scaleX(${read})`;
  }

  const schedule = () => {
    frame ||= requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  update();
}

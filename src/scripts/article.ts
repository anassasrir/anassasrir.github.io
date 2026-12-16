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

/**
 * Each demo plays while most of it is on screen and pauses when it leaves: nothing loads before.
 * Never on its own for visitors who ask for less motion, nor after the visitor paused it.
 */
export function initDemos() {
  const lessMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const pausedByVisitor = new WeakSet<HTMLVideoElement>();
  const pausedHere = new WeakSet<HTMLVideoElement>();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        if (isIntersecting && !lessMotion.matches && !pausedByVisitor.has(video)) {
          video.play().catch(() => {});
        } else if (!isIntersecting && !video.paused) {
          pausedHere.add(video);
          video.pause();
        }
      }
    },
    { threshold: 0.6 },
  );

  document.querySelectorAll<HTMLVideoElement>('.demo video').forEach((video) => {
    video.addEventListener('pause', () => {
      if (pausedHere.has(video)) pausedHere.delete(video);
      else pausedByVisitor.add(video);
    });
    video.addEventListener('play', () => pausedByVisitor.delete(video));
    observer.observe(video);
  });
}

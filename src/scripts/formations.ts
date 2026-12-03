import { courseId, playlist, playlistId, videoUrl } from '../data/formations';
import { documentLocale } from '../i18n';
import { pageMessages } from '../i18n/messages';

function byId<T extends HTMLElement = HTMLElement>(id: string) {
  return document.getElementById(id) as T;
}

/**
 * Formations page: the catalogue, and the course view with its player and playlist.
 * The course view is opened from the catalogue or from the URL (#framework-tests-automatises&v=3).
 */
export function initFormationsPage() {
  const lang = documentLocale();
  const { playing } = pageMessages().course;
  const catalogView = byId('formationsCatalogView');
  const courseView = byId('coursePlaylistView');
  const navTrail = byId('formationsNavTrail');
  const player = byId<HTMLIFrameElement>('mainPlaylistPlayer');
  const modulePill = byId('activeVideoModulePill');
  const durationEl = byId('activeVideoDuration');
  const titleEl = byId('activeVideoTitle');
  const descEl = byId('activeVideoDesc');
  const prevBtn = byId<HTMLButtonElement>('prevVideoBtn');
  const nextBtn = byId<HTMLButtonElement>('nextVideoBtn');
  const ytLink = byId<HTMLAnchorElement>('activeVideoYtLink');
  const queueItems = [...document.querySelectorAll<HTMLElement>('.yt-queue-item')];
  const total = String(playlist.length).padStart(2, '0');

  let current = 0;

  function selectVideo(index: number, autoPlay = false) {
    if (index < 0 || index >= playlist.length) return;
    current = index;
    const video = playlist[index];

    player.src = `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=${autoPlay ? 1 : 0}&rel=0&list=${playlistId}&index=${index + 1}`;
    modulePill.textContent = `MODULE ${video.num} / ${total}`;
    durationEl.textContent = `⏱ ${video.duration}`;
    titleEl.textContent = video.title;
    descEl.textContent = video.description[lang];
    ytLink.href = videoUrl(video.id, index);
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === playlist.length - 1;

    queueItems.forEach((item, i) => {
      item.classList.toggle('is-active', i === index);
      item.querySelector('.yt-queue-idx')!.textContent =
        i === index ? playing : `MODULE ${item.dataset.num}`;
    });

    history.replaceState(null, '', `#${courseId}&v=${index + 1}`);

    // Small screens: bring the player into view
    if (window.innerWidth <= 960 && autoPlay) {
      document
        .querySelector('.yt-stage-player-container')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function showCatalog() {
    catalogView.hidden = false;
    courseView.hidden = true;
    navTrail.hidden = true;
    player.removeAttribute('src'); // stops the video
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function showCourse(index = 0, autoPlay = false) {
    catalogView.hidden = true;
    courseView.hidden = false;
    navTrail.hidden = false;
    selectVideo(index, autoPlay);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Opening the course or going back to the catalogue adds a history entry,
  // so the browser Back button moves between the two views
  function openCatalog() {
    history.pushState(null, '', window.location.pathname);
    showCatalog();
  }

  function openCourse() {
    history.pushState(null, '', `#${courseId}&v=1`);
    showCourse(0, false);
  }

  prevBtn.addEventListener('click', () => selectVideo(current - 1, true));
  nextBtn.addEventListener('click', () => selectVideo(current + 1, true));
  byId('btnBackToCatalog').addEventListener('click', openCatalog);
  byId('btnCourseBackTop').addEventListener('click', openCatalog);
  document.querySelectorAll('[data-open-course]').forEach((button) => {
    button.addEventListener('click', openCourse);
  });

  queueItems.forEach((item, index) => {
    item.addEventListener('click', () => selectVideo(index, true));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectVideo(index, true);
      }
    });
  });

  // View from the URL: #framework-tests-automatises&v=3 or ?course=framework-tests-automatises
  function showFromUrl() {
    const { hash, search } = window.location;
    if (hash.includes(courseId) || new URLSearchParams(search).get('course') === courseId) {
      const match = hash.match(/v=(\d+)/);
      const index = match ? Number(match[1]) - 1 : 0;
      showCourse(Math.max(0, Math.min(playlist.length - 1, index)), false);
    } else {
      showCatalog();
    }
  }

  showFromUrl();
  window.addEventListener('popstate', showFromUrl);
}

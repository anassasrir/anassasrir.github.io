import { stacks, type Stack } from '../data/stacks';
import { documentLocale, localizePath } from '../i18n';
import { pageMessages } from '../i18n/messages';
import { showToast } from './site/toast';

interface Item {
  data: Stack;
  el: HTMLElement;
  x: number;
  y: number;
  vx: number;
  vy: number;
  isHovered: boolean;
  isCaptured: boolean;
}

const ITEM_SIZE = 44;
const COLS = 6;

/** Random direction at a gentle speed */
function randomVelocity() {
  const angle = Math.random() * Math.PI * 2;
  const speed = 0.35 + Math.random() * 0.45;
  return { vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed };
}

function byId<T extends HTMLElement>(id: string) {
  return document.getElementById(id) as T;
}

/**
 * Catch My Stack: the logos drift around the arena; hovering one shows where it was used,
 * clicking it captures it (it stops, greys out and gets a check mark).
 */
export function initStackHunter() {
  const arenaWrap = document.getElementById('shArenaWrap');
  const arena = document.getElementById('shArena');
  const popover = document.getElementById('shPopover');
  if (!arenaWrap || !arena || !popover) return;

  const soundToggleBtn = byId<HTMLButtonElement>('shSoundToggle');
  const soundIconEl = byId('shSoundIcon');
  const resetBtn = byId<HTMLButtonElement>('shResetBtn');
  const expTemplate = byId<HTMLTemplateElement>('shExpTemplate');
  const popoverImg = byId<HTMLImageElement>('shPopoverImg');

  const lang = documentLocale();
  const text = pageMessages().game;

  // Sound (Web Audio synthesiser), remembered between visits
  let soundEnabled = localStorage.getItem('sh_sound') !== 'off';
  let audio: AudioContext | undefined;

  function updateSoundIcon() {
    soundIconEl.textContent = soundEnabled ? '🔊' : '🔇';
    soundToggleBtn.title = soundEnabled ? text.soundOff : text.soundOn;
  }

  function playPopSound() {
    if (!soundEnabled || !window.AudioContext) return;
    try {
      audio ??= new AudioContext();
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const now = audio.currentTime;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(1180, now + 0.1);
      gain.gain.setValueAtTime(0.18, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start();
      osc.stop(now + 0.13);
    } catch {
      // No sound is not an error
    }
  }

  updateSoundIcon();
  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem('sh_sound', soundEnabled ? 'on' : 'off');
    updateSoundIcon();
  });

  let arenaWidth = 600;
  let arenaHeight = 400;
  function updateArenaDimensions() {
    arenaWidth = arenaWrap!.clientWidth || 600;
    arenaHeight = arenaWrap!.clientHeight || 400;
  }
  updateArenaDimensions();
  window.addEventListener('resize', updateArenaDimensions);

  const clampX = (x: number) => Math.max(10, Math.min(arenaWidth - ITEM_SIZE - 10, x));
  const clampY = (y: number) => Math.max(10, Math.min(arenaHeight - ITEM_SIZE - 10, y));
  const place = (item: Item, digits?: number) => {
    const x = digits === undefined ? item.x : item.x.toFixed(digits);
    const y = digits === undefined ? item.y : item.y.toFixed(digits);
    item.el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };

  // Logos are rendered by the page; start them on a loose grid
  const rows = Math.ceil(stacks.length / COLS);
  const items: Item[] = stacks.map((data, index) => {
    const el = arena.querySelector<HTMLElement>(`.sh-item[data-id="${data.id}"]`)!;
    const row = Math.floor(index / COLS);
    const col = index % COLS;
    const item: Item = {
      data,
      el,
      x: clampX(col * (arenaWidth / COLS) + (Math.random() * 30 - 15)),
      y: clampY(row * (arenaHeight / rows) + (Math.random() * 25 - 12)),
      ...randomVelocity(),
      isHovered: false,
      isCaptured: false,
    };
    place(item);

    el.addEventListener('mouseenter', () => {
      item.isHovered = true;
      el.classList.add('is-hovered');
      showPopover(item);
    });
    el.addEventListener('mouseleave', () => {
      item.isHovered = false;
      el.classList.remove('is-hovered');
      scheduleHidePopover();
    });

    // Click, or tap on touch screens
    const handleCapture = (e: Event) => {
      e.stopPropagation();
      captureItem(item);
      showPopover(item);
    };
    el.addEventListener('click', handleCapture);
    el.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch') handleCapture(e);
    });
    return item;
  });
  arena.classList.add('is-ready');

  // Popover
  let hidePopoverTimer: ReturnType<typeof setTimeout> | undefined;

  function cancelHidePopover() {
    clearTimeout(hidePopoverTimer);
    hidePopoverTimer = undefined;
  }

  function scheduleHidePopover() {
    cancelHidePopover();
    hidePopoverTimer = setTimeout(() => popover!.classList.remove('is-visible'), 220);
  }

  function showPopover(item: Item) {
    cancelHidePopover();
    const { data } = item;

    byId('shPopoverCategoryText').textContent = data.category[lang];
    byId('shPopoverTimingText').textContent = data.timing[lang];
    popoverImg.src = data.icon;
    popoverImg.alt = data.name;
    byId('shPopoverTitle').textContent = data.name;
    byId('shPopoverRole').textContent = data.role[lang];
    byId('shPopoverExpList').replaceChildren(
      ...data.experiences.map(({ label, metric }) => {
        const node = expTemplate.content.cloneNode(true) as DocumentFragment;
        node.querySelector('.sh-exp-company')!.textContent = label[lang];
        node.querySelector('.sh-exp-metric')!.textContent = metric[lang];
        return node;
      }),
    );
    byId<HTMLAnchorElement>('shPopoverLink').href = localizePath(data.link, lang);

    // Measure the real height, then keep the popover inside the arena
    updateArenaDimensions();
    popover!.style.visibility = 'hidden';
    popover!.classList.add('is-visible');
    const popoverWidth = Math.min(320, arenaWidth - 20);
    const popoverHeight = popover!.offsetHeight || 270;
    popover!.style.visibility = '';

    // Right of the logo when there is room, otherwise left
    let posX = item.x + ITEM_SIZE + 14;
    if (posX + popoverWidth > arenaWidth - 10) posX = item.x - popoverWidth - 14;
    posX = Math.max(10, posX);

    // Centred on the logo, never cut at the bottom
    const posY = Math.max(
      10,
      Math.min(arenaHeight - popoverHeight - 10, item.y + ITEM_SIZE / 2 - popoverHeight / 2),
    );

    popover!.style.left = `${Math.round(posX)}px`;
    popover!.style.top = `${Math.round(posY)}px`;
  }

  popover.addEventListener('mouseenter', cancelHidePopover);
  popover.addEventListener('mouseleave', scheduleHidePopover);

  // A tap or click outside the logos closes the popover
  document.addEventListener('pointerdown', (e) => {
    const target = e.target as Element;
    if (!popover.contains(target) && !target.closest('.sh-item')) {
      popover.classList.remove('is-visible');
    }
  });

  function captureItem(item: Item) {
    if (item.isCaptured) return;
    item.isCaptured = true;
    item.vx = 0;
    item.vy = 0;
    item.el.classList.add('is-captured', 'is-squashing');
    setTimeout(() => item.el.classList.remove('is-squashing'), 350);
    playPopSound();

    if (items.every((i) => i.isCaptured)) {
      showToast(text.allCaptured);
    }
  }

  resetBtn.addEventListener('click', () => {
    popover.classList.remove('is-visible');
    items.forEach((item) => {
      item.isCaptured = false;
      item.isHovered = false;
      item.el.classList.remove('is-captured', 'is-hovered', 'is-squashing');
      item.x = clampX(Math.random() * (arenaWidth - ITEM_SIZE));
      item.y = clampY(Math.random() * (arenaHeight - ITEM_SIZE));
      Object.assign(item, randomVelocity());
      place(item);
    });
    showToast(text.reset);
  });

  // Animation loop: logos bounce off the edges; a hovered or captured logo stays still
  function animate() {
    const maxX = arenaWidth - ITEM_SIZE;
    const maxY = arenaHeight - ITEM_SIZE;
    for (const item of items) {
      if (item.isCaptured || item.isHovered) continue;
      item.x += item.vx;
      item.y += item.vy;

      if (item.x <= 0) {
        item.x = 0;
        item.vx = Math.abs(item.vx);
      } else if (item.x >= maxX) {
        item.x = maxX;
        item.vx = -Math.abs(item.vx);
      }

      if (item.y <= 0) {
        item.y = 0;
        item.vy = Math.abs(item.vy);
      } else if (item.y >= maxY) {
        item.y = maxY;
        item.vy = -Math.abs(item.vy);
      }

      place(item, 1);
    }
    requestAnimationFrame(animate);
  }
  requestAnimationFrame(animate);
}

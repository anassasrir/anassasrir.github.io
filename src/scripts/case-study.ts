/**
 * Table of contents of the case study: the link of the chapter being read is highlighted
 * and, on narrow screens, scrolled into view inside the bar.
 */
export function initTableOfContents() {
  const links = [...document.querySelectorAll<HTMLAnchorElement>('.cs-toc-link')];
  const sections = [...document.querySelectorAll<HTMLElement>('.cs-section')];
  if (!links.length || !sections.length) return;

  let activeId = '';

  function update() {
    const readingLine = window.scrollY + 120;
    const current = sections.find(
      (section) =>
        readingLine >= section.offsetTop && readingLine < section.offsetTop + section.offsetHeight,
    );
    if (!current || current.id === activeId) return;
    activeId = current.id;

    for (const link of links) {
      const isActive = link.getAttribute('href') === `#${activeId}`;
      link.classList.toggle('active', isActive);
      if (!isActive) continue;
      // Scroll the bar sideways only: scrollIntoView() would also move the page
      const nav = link.parentElement!;
      const offset = link.getBoundingClientRect().left - nav.getBoundingClientRect().left;
      nav.scrollTo({
        left: nav.scrollLeft + offset - (nav.clientWidth - link.offsetWidth) / 2,
        behavior: 'smooth',
      });
    }
  }

  window.addEventListener('scroll', update, { passive: true });
}

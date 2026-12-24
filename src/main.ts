const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- scroll reveal ---------------- */
const revealItems = Array.from(document.querySelectorAll<HTMLElement>('.reveal')).filter(
  (el) => el.closest('.filmstrip') === null,
);
const filmFrames = Array.from(document.querySelectorAll<HTMLElement>('.filmstrip .frame'));
const filmstripBlock = document.querySelector<HTMLElement>('.filmstrip');

if (reduceMotion) {
  [...revealItems, ...filmFrames].forEach((el) => el.classList.add('visible'));
} else {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
  );

  revealItems.forEach((el, index) => {
    el.style.transitionDelay = `${(index % 4) * 70}ms`;
    revealObserver.observe(el);
  });

  // The film strip scrolls horizontally, so reveal all frames as one block.
  if (filmstripBlock) {
    const stripObserver = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        filmFrames.forEach((frame, index) => {
          frame.style.transitionDelay = `${index * 80}ms`;
          frame.classList.add('visible');
        });
        stripObserver.disconnect();
      },
      { threshold: 0.15 },
    );
    stripObserver.observe(filmstripBlock);
  }
}

/* ---------------- projector screen: play / pause ---------------- */
const playButton = document.querySelector<HTMLButtonElement>('.big-play');
const tickerLine = document.querySelector<HTMLElement>('.screen-content .tickerline');

if (playButton && tickerLine) {
  let playing = false;

  playButton.addEventListener('click', () => {
    playing = !playing;
    playButton.setAttribute('aria-pressed', String(playing));
    playButton.setAttribute('aria-label', playing ? '暂停' : '播放');
    tickerLine.innerHTML = playing
      ? 'NOW PLAYING — <b>播放中 · 无广告</b>'
      : 'NOW PAUSED — <b>暂停，稍后继续</b>';
  });
}

/* ---------------- mobile menu ---------------- */
const navToggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
const mobileMenu = document.getElementById('mobile-menu');

function setMenu(open: boolean): void {
  document.body.classList.toggle('menu-open', open);
  navToggle?.setAttribute('aria-expanded', String(open));
  navToggle?.setAttribute('aria-label', open ? '关闭菜单' : '打开菜单');
  if (mobileMenu) mobileMenu.toggleAttribute('inert', !open);
}

if (navToggle && mobileMenu) {
  mobileMenu.toggleAttribute('inert', true);

  navToggle.addEventListener('click', () => {
    setMenu(!document.body.classList.contains('menu-open'));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenu(false);
  });

  const desktopQuery = window.matchMedia('(min-width: 961px)');
  desktopQuery.addEventListener('change', (event) => {
    if (event.matches) setMenu(false);
  });
}

/* ---------------- filmstrip: drag to scroll ---------------- */
const filmstrip = document.querySelector<HTMLElement>('.filmstrip');

if (filmstrip) {
  let activePointer: number | null = null;
  let startX = 0;
  let startScroll = 0;
  let dragged = false;

  filmstrip.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    activePointer = event.pointerId;
    startX = event.clientX;
    startScroll = filmstrip.scrollLeft;
    dragged = false;
    filmstrip.setPointerCapture(event.pointerId);
  });

  filmstrip.addEventListener('pointermove', (event) => {
    if (activePointer !== event.pointerId) return;
    const delta = event.clientX - startX;
    if (!dragged && Math.abs(delta) > 4) {
      dragged = true;
      filmstrip.classList.add('dragging');
    }
    if (dragged) filmstrip.scrollLeft = startScroll - delta;
  });

  const endDrag = (event: PointerEvent): void => {
    if (activePointer !== event.pointerId) return;
    if (filmstrip.hasPointerCapture(event.pointerId)) {
      filmstrip.releasePointerCapture(event.pointerId);
    }
    activePointer = null;
    filmstrip.classList.remove('dragging');
  };

  filmstrip.addEventListener('pointerup', endDrag);
  filmstrip.addEventListener('pointercancel', endDrag);
  filmstrip.addEventListener(
    'click',
    (event) => {
      if (!dragged) return;
      event.preventDefault();
      event.stopPropagation();
      dragged = false;
    },
    true,
  );
}

/* ---------------- scroll spy for the chapter nav ---------------- */
const chapterLinks = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('.nav-links a[href^="#"]'),
);

if (chapterLinks.length > 0 && !reduceMotion) {
  const sections = chapterLinks
    .map((link) => document.querySelector<HTMLElement>(link.getAttribute('href') ?? ''))
    .filter((section): section is HTMLElement => section !== null);

  const spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const id = `#${entry.target.id}`;
        chapterLinks.forEach((link) => {
          const isCurrent = link.getAttribute('href') === id;
          link.classList.toggle('active', isCurrent);
          if (isCurrent) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );

  sections.forEach((section) => spy.observe(section));

  // Clear the chapter highlight while the opening titles are on screen.
  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 240) return;
      chapterLinks.forEach((link) => {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      });
    },
    { passive: true },
  );
}

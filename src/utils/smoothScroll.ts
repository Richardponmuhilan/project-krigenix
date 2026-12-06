import Lenis from 'lenis';

let lenis: Lenis | null = null;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** How far above an element to stop: its own scroll-margin-top, which clears the fixed navbar. */
function marginOf(element: HTMLElement): number {
  return parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
}

/* ---------- Per-frame scroll subscription ---------- */

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());
let nativeAttached = false;

/**
 * Calls `fn` synchronously whenever the scroll position changes: from Lenis's own `scroll` event, which
 * fires in the same frame Lenis moves the page (a native `scroll` event would arrive a frame later), and
 * from the native event when Lenis is off. Callers should only read layout and write the DOM directly.
 */
export function onScrollFrame(fn: () => void): () => void {
  listeners.add(fn);
  if (!nativeAttached) {
    window.addEventListener('scroll', notify, { passive: true });
    nativeAttached = true;
  }
  return () => {
    listeners.delete(fn);
  };
}

/* ---------- Programmatic scrolling ---------- */

/** Beyond this distance a glide would scrub through whole chapters (and the pinned lookbook), so we cut instead. */
const FAR = 2.5;
const FADE_OUT_MS = 110;
const FADE_IN_MS = 160;
let jump = 0;

function jumpTo(y: number) {
  if (lenis) lenis.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo({ top: y, behavior: 'instant' });
  // Navbar theme and active link settle on this exact frame, not on the next scroll event.
  notify();
}

/**
 * The editorial cut for long jumps: the page fades out, the scroll lands instantly, the page fades back.
 * Only <main> and the footer fade; the masthead stays put as the reader's fixed point.
 */
async function fadeJump(y: number) {
  const token = ++jump;
  const pages = [document.getElementById('main-content'), document.querySelector('footer')].filter(
    (el): el is HTMLElement => el !== null,
  );
  const out = pages.map((el) =>
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: FADE_OUT_MS, easing: 'ease-in', fill: 'forwards' }),
  );
  await Promise.all(out.map((a) => a.finished)).catch(() => undefined);
  if (token !== jump) {
    // A newer scroll request took over mid-fade: restore the page and let that one run.
    out.forEach((a) => a.cancel());
    return;
  }
  jumpTo(y);
  pages.forEach((el) => el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE_IN_MS, easing: 'ease-out' }));
  out.forEach((a) => a.cancel());
}

/**
 * Scrolls to an element (respecting its scroll-margin-top) or to an absolute y position.
 * Nearby targets glide with Lenis; targets more than 2.5 screens away fade-jump; under reduced motion
 * every jump is instant.
 */
export function scrollToTarget(target: HTMLElement | number) {
  const y =
    typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - marginOf(target);
  if (prefersReducedMotion()) {
    jumpTo(y);
  } else if (Math.abs(y - window.scrollY) > window.innerHeight * FAR) {
    void fadeJump(y);
  } else if (lenis) {
    jump++;
    lenis.scrollTo(y, { duration: 1.1, force: true });
  } else {
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

/**
 * Honours a deep link such as /#contact. The browser looks for the target before React has rendered it,
 * so the jump is made once the page exists: instantly, since the visitor asked to start there.
 */
export function scrollToHashOnLoad() {
  const id = decodeURIComponent(window.location.hash.slice(1));
  const target = id ? document.getElementById(id) : null;
  if (!target || id === 'home') return;
  const y = target.getBoundingClientRect().top + window.scrollY - marginOf(target);
  // Native and instant: Lenis may not have measured the page yet, and it follows native scrolls anyway.
  window.scrollTo({ top: y, behavior: 'instant' });
}

/** Freezes inertia scrolling while an overlay (the mobile drawer) holds the page. */
export function setSmoothScrollPaused(paused: boolean) {
  if (!lenis) return;
  if (paused) lenis.stop();
  else lenis.start();
}

/**
 * Starts Lenis inertia scrolling unless the visitor prefers reduced motion, and routes in-page anchor
 * links through it. Returns a cleanup function.
 */
export function startSmoothScroll(): () => void {
  if (prefersReducedMotion()) return () => {};

  lenis = new Lenis({ lerp: 0.1, autoRaf: true });
  const offLenis = lenis.on('scroll', notify);

  // Bubble phase: React's handlers have run, so links that already handled the click are left alone.
  const onClick = (event: MouseEvent) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
    const link = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!hash || hash.length < 2) return;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;
    event.preventDefault();
    history.pushState(null, '', hash);
    // Next frame: a link inside the mobile drawer must first let the drawer release the page.
    requestAnimationFrame(() => scrollToTarget(hash === '#home' ? 0 : target));
  };
  document.addEventListener('click', onClick);

  return () => {
    document.removeEventListener('click', onClick);
    offLenis();
    lenis?.destroy();
    lenis = null;
  };
}

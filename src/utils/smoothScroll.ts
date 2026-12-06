import Lenis from 'lenis';

let lenis: Lenis | null = null;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** How far above an element to stop: its own scroll-margin-top, which clears the fixed navbar. */
function marginOf(element: HTMLElement): number {
  return parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
}

/**
 * Scrolls to an element (respecting its scroll-margin-top) or to an absolute y position.
 * Glides with Lenis when it runs, otherwise uses the browser, instantly under reduced motion.
 */
export function scrollToTarget(target: HTMLElement | number) {
  const y =
    typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - marginOf(target);
  if (lenis) {
    lenis.scrollTo(y, { duration: 1.1, force: true });
  } else {
    window.scrollTo({ top: y, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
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
    lenis?.destroy();
    lenis = null;
  };
}

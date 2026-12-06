import { useEffect, useRef } from 'react';
import { onScrollFrame, scrollToTarget } from '../../utils/smoothScroll';
import { GlideArrow } from '../ui/LinkMarks';

/** True while the point at y crosses one of the ink-printed parts of the page. */
function overInk(y: number): boolean {
  return [document.getElementById('approach'), document.querySelector('footer')].some((el) => {
    if (!el) return false;
    const box = el.getBoundingClientRect();
    return box.top <= y && box.bottom >= y;
  });
}

/**
 * A fixed "back to top" square in the same idiom as the WhatsApp bar: ink, sharp, a cobalt curtain and
 * a gliding arrow on hover or keyboard focus. It appears after the first screen, and over the ink
 * chapters it inverts to paper (written from the scroll callback, like the navbar) so it never disappears.
 */
export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = ref.current;
    if (!button) return;
    const sync = () => {
      const visible = window.scrollY > window.innerHeight * 0.9;
      button.dataset.visible = String(visible);
      button.tabIndex = visible ? 0 : -1;
      button.setAttribute('aria-hidden', String(!visible));
      const box = button.getBoundingClientRect();
      button.dataset.navTheme = overInk(box.top + box.height / 2) ? 'ink' : 'paper';
    };
    sync();
    const off = onScrollFrame(sync);
    window.addEventListener('resize', sync);
    return () => {
      off();
      window.removeEventListener('resize', sync);
    };
  }, []);

  const toTop = () => {
    scrollToTarget(0);
    // Keyboard and screen-reader users continue from the top of the page too.
    document.getElementById('main-content')?.focus({ preventScroll: true });
  };

  return (
    <button
      ref={ref}
      type="button"
      onClick={toTop}
      aria-label="Back to top"
      className="group fixed right-4 bottom-4 z-30 flex size-12 translate-y-3 items-center justify-center overflow-hidden rounded-none border border-surface/20 bg-ink text-surface opacity-0 transition-[opacity,translate,scale] duration-200 ease-(--ease-out) pointer-events-none active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent data-[visible=true]:pointer-events-auto data-[visible=true]:translate-y-0 data-[visible=true]:opacity-100 motion-reduce:transition-none sm:right-6 sm:bottom-6 sm:size-14"
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 origin-bottom scale-y-0 bg-accent transition-transform duration-[320ms] ease-(--ease-out) group-hover:scale-y-100 group-focus-visible:scale-y-100 motion-reduce:transition-none"
      />
      <GlideArrow direction="up" className="relative text-lg" />
    </button>
  );
}

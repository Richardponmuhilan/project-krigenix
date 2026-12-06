import { useEffect, useState } from 'react';

/** Within this many pixels of either end of the document, the first or last section is active. */
const EDGE = 40;
/** The reading line, as a fraction of the viewport height. */
const FOCUS_LINE = 0.45;

/**
 * Returns the id of the section under the viewport's reading line.
 *
 * Position-based rather than observer-based, so instant jumps (End/Home, scrollbar drags, deep hash
 * loads) settle on the right section even when no section ever crossed a threshold on the way.
 * Near the top it is always the first id; at the bottom of the document, footer included, the last.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');
  const key = ids.join('|');

  useEffect(() => {
    const list = key.split('|');
    let frame = 0;

    const measure = () => {
      frame = 0;
      const { scrollY, innerHeight } = window;
      const { scrollHeight } = document.documentElement;
      if (scrollY <= EDGE) return setActive(list[0]);
      if (scrollY + innerHeight >= scrollHeight - EDGE) return setActive(list[list.length - 1]);

      // The last section whose top has passed the reading line.
      const line = innerHeight * FOCUS_LINE;
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('scrollend', schedule);
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('scrollend', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [key]);

  return active;
}

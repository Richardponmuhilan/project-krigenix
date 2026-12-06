import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { onScrollFrame } from '../utils/smoothScroll';

/** Within this many pixels of either end of the document, the first or last section is active. */
const EDGE = 40;
/** The reading line, as a fraction of the viewport height. */
const FOCUS_LINE = 0.45;

function sectionAt(list: string[]): string {
  const { scrollY, innerHeight } = window;
  const { scrollHeight } = document.documentElement;
  if (scrollY <= EDGE) return list[0];
  if (scrollY + innerHeight >= scrollHeight - EDGE) return list[list.length - 1];

  // The last section whose top has passed the reading line.
  const line = innerHeight * FOCUS_LINE;
  let current = list[0];
  for (const id of list) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top <= line) current = id;
  }
  return current;
}

/**
 * Returns the id of the section under the viewport's reading line.
 *
 * Position-based rather than observer-based, so instant jumps (End/Home, scrollbar drags, deep hash
 * loads, the long-jump cut) settle on the right section even when no section crossed a threshold on the
 * way. Near the top it is always the first id; at the bottom of the document, footer included, the last.
 * Measured in the synchronous scroll callback and committed at once, but only when the section changes.
 */
export function useActiveSection(ids: readonly string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');
  const last = useRef(active);
  const key = ids.join('|');

  useEffect(() => {
    const list = key.split('|');
    const update = (sync: boolean) => {
      const next = sectionAt(list);
      if (next === last.current) return;
      last.current = next;
      if (sync) flushSync(() => setActive(next));
      else setActive(next);
    };

    update(false);
    const onEvent = () => update(true);
    const off = onScrollFrame(onEvent);
    window.addEventListener('scrollend', onEvent);
    window.addEventListener('resize', onEvent);
    window.addEventListener('hashchange', onEvent);
    return () => {
      off();
      window.removeEventListener('scrollend', onEvent);
      window.removeEventListener('resize', onEvent);
      window.removeEventListener('hashchange', onEvent);
    };
  }, [key]);

  return active;
}

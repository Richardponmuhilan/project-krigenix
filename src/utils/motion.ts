import type { Variants } from 'framer-motion';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/**
 * Spread on a parent: its variant children play once, as soon as a sliver of it enters the viewport.
 * The early trigger and short timings mean fast scrolling never catches text half-faded.
 */
export const inView = {
  initial: 'hidden',
  whileInView: 'shown',
  viewport: { once: true, amount: 0.06 },
} as const;

/** Parent variants: children enter in turn. */
export const stagger = (gap = 0.05, delay = 0): Variants => ({
  hidden: {},
  shown: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** A part of a section settling into place. Under reduced motion only the fade remains. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE_OUT } },
};

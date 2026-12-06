import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import type { Run } from '../../data/content';
import { Runs } from './Runs';

interface Word {
  text: string;
  italic: boolean;
}

function InkedWord({ word, index, count, progress }: { word: Word; index: number; count: number; progress: MotionValue<number> }) {
  const start = index / count;
  const opacity = useTransform(progress, [start, Math.min(1, start + 2 / count)], [0.24, 1]);
  const Tag = word.italic ? motion.em : motion.span;
  return <Tag style={{ opacity }}>{word.text} </Tag>;
}

interface ScrollEssayTextProps {
  runs: readonly Run[];
  className?: string;
}

/**
 * A statement whose words ink in as it is scrolled toward the middle of the screen; fully printed by then.
 * Screen readers get the sentence whole, and under reduced motion it is simply printed.
 */
export function ScrollEssayText({ runs, className = '' }: ScrollEssayTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'end 0.55'] });
  const words: Word[] = runs.flatMap((run) =>
    run.text
      .split(' ')
      .filter(Boolean)
      .map((text) => ({ text, italic: Boolean(run.italic) })),
  );
  const plain = runs.map((run) => run.text).join('');

  if (reduce) {
    return (
      <p className={className}>
        <Runs runs={runs} />
      </p>
    );
  }

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{plain}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <InkedWord key={i} word={word} index={i} count={words.length} progress={scrollYProgress} />
        ))}
      </span>
    </p>
  );
}

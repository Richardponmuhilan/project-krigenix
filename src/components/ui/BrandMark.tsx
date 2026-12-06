import { motion, type MotionValue } from 'framer-motion';

interface LogoXProps {
  className?: string;
  /** Scroll-linked draw of the rising stroke, 0 to 1. Static when omitted. */
  stroke?: MotionValue<number>;
}

/**
 * The x of the KriGenix logo: its rising stroke (bottom-left to top-right) is cobalt, the rest takes
 * the current ink, so the mark reads on paper and on ink alike.
 */
export function LogoX({ className = '', stroke }: LogoXProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={`inline-block h-[0.54em] w-[0.56em] align-baseline ${className}`}
    >
      <motion.path
        d="M50 50 92 0"
        stroke="var(--accent)"
        strokeWidth="20"
        style={stroke ? { pathLength: stroke } : undefined}
      />
      <path d="M8 100 50 50" stroke="currentColor" strokeWidth="20" />
      <path d="M8 0 92 100" stroke="currentColor" strokeWidth="20" />
    </svg>
  );
}

/** The logo wordmark, "KriGenix", set in live type so it stays sharp at any size. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span className={`font-sans font-semibold tracking-[-0.035em] whitespace-nowrap text-ink ${className}`}>
      <span aria-hidden="true">
        KriGeni
        <LogoX />
      </span>
      <span className="sr-only">KriGenix</span>
    </span>
  );
}

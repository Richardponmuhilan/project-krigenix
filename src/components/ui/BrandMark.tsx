import { motion, type MotionValue } from 'framer-motion';

interface LogoXProps {
  className?: string;
  /** Scroll-linked growth of the cobalt stroke out of the crossing, 0 to 1. Static when omitted. */
  stroke?: MotionValue<number>;
}

/**
 * The x of the KriGenix logo, drawn as in the original mark: the rising stroke continues past the
 * crossing and up to cap height, so the cobalt flourish stands above the lowercase letters, level with
 * the K and G. The rest takes the current ink, so the mark reads on paper and on ink alike.
 *
 * Units are thousandths of an em, measured from Plus Jakarta Sans 600: cap height 750 (y = 0), x-height
 * 547 (y = 203), baseline at y = 750. The svg is cap-height tall and sits on the baseline, so it scales
 * with the surrounding type.
 */
export function LogoX({ className = '', stroke }: LogoXProps) {
  return (
    <svg
      viewBox="0 0 700 750"
      aria-hidden="true"
      focusable="false"
      className={`inline-block h-[0.75em] w-[0.7em] align-baseline ${className}`}
    >
      {/* Cobalt: from the crossing to cap height. Under the navy stroke, which crosses over it. */}
      <motion.polygon
        points="220,476.5 340,476.5 688,0 568,0"
        fill="var(--accent)"
        style={stroke ? { scale: stroke, originX: 0, originY: 1 } : undefined}
      />
      {/* Navy: the full top-left to bottom-right stroke, and the short arm from bottom-left to the crossing. */}
      <polygon points="20,203 140,203 540,750 420,750" fill="currentColor" />
      <polygon points="20,750 140,750 340,476.5 220,476.5" fill="currentColor" />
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

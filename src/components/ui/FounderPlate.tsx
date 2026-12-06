import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { siteConfig } from '../../config/site';

/**
 * The founder's photograph as a printed plate. Until `founder.portraitSrc` is set it shows an honest,
 * labelled blank plate rather than a drawn stand-in. Either way the contents drift gently as it scrolls by.
 */
export function FounderPlate() {
  const { portraitSrc, portraitAlt } = siteConfig.founder;
  const frameRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'end start'] });
  const photoDrift = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);
  const plateDrift = useTransform(scrollYProgress, [0, 1], [-10, 10]);

  return (
    <div
      ref={frameRef}
      data-theme="dark"
      className="relative aspect-[3/4] w-full max-w-[440px] overflow-hidden bg-surface-2"
    >
      {portraitSrc ? (
        <motion.img
          src={portraitSrc}
          alt={portraitAlt}
          loading="lazy"
          className="absolute inset-x-0 -top-[8%] h-[116%] w-full max-w-none object-cover brightness-[0.98] contrast-[1.06] grayscale"
          style={reduce ? undefined : { y: photoDrift }}
        />
      ) : (
        <motion.div
          role="img"
          aria-label="Founder portrait placeholder"
          className="absolute inset-5 flex flex-col items-center justify-center border border-rule text-center"
          style={reduce ? undefined : { y: plateDrift }}
        >
          <span aria-hidden="true" className="h-6 w-[1.5px] bg-accent" />
          <span aria-hidden="true" className="mt-6 font-serif text-[1.125rem] text-muted italic">
            Plate I
          </span>
          <span aria-hidden="true" className="mt-1 font-serif text-2xl text-ink/85 italic">
            Founder Portrait
          </span>
          <span aria-hidden="true" className="absolute inset-x-4 bottom-5 text-[11px] tracking-[0.12em] text-muted uppercase">
            Photograph pending · configure in src/config/site.ts
          </span>
        </motion.div>
      )}
    </div>
  );
}

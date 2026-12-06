import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef, type MouseEvent } from 'react';
import { siteConfig } from '../../config/site';
import { hero } from '../../data/content';
import { EASE_OUT } from '../../utils/motion';
import { Button } from '../ui/Button';
import { Arrow, NewTab } from '../ui/LinkMarks';

interface HeroSectionProps {
  onBuildBrand: () => void;
}

/** A line already on the page that slides up the last stretch of its baseline: legible from the first paint. */
const settle = (delay: number) => ({
  initial: { y: '28%' },
  animate: { y: '0%' },
  transition: { duration: 0.45, ease: EASE_OUT, delay },
});

export function HeroSection({ onBuildBrand }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  // Leaving the cover, the two lines part: the first drifts left, the second right.
  const leftDrift = useTransform(scrollYProgress, [0, 1], [0, -36]);
  const rightDrift = useTransform(scrollYProgress, [0, 1], [0, 36]);

  const go = (event: MouseEvent<HTMLAnchorElement>, action: () => void) => {
    event.preventDefault();
    action();
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      // overflow-x-clip: the drifting lines may pass the screen edge, never widen the page.
      className="flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-20 pb-8 sm:pt-24 sm:pb-12"
    >
      <div className="container-page">
        <div className="folio flex items-center justify-between gap-6 border-b border-rule pb-3.5">
          <span>Personal Branding Agency</span>
          <span className="hidden md:block">{siteConfig.disciplines.join(' · ')}</span>
          <a
            href={siteConfig.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ink-link -my-4 inline-flex min-h-11 items-center"
          >
            {siteConfig.instagramHandle}
            <NewTab />
          </a>
        </div>
      </div>

      <div className="container-page my-auto py-10 sm:py-8">
        <h1
          id="hero-title"
          className="text-[clamp(3.3rem,8.8vw,8.2rem)] leading-[0.94] tracking-[-0.025em] text-ink"
        >
          <motion.span className="block" style={reduce ? undefined : { x: leftDrift }}>
            <span className="block overflow-hidden pb-[0.06em]">
              <motion.span className="block" {...settle(0)}>
                {hero.lineOne}
              </motion.span>
            </span>
          </motion.span>
          <motion.span className="block md:pl-[8%] lg:pl-[9%]" style={reduce ? undefined : { x: rightDrift }}>
            <span className="-mb-[0.2em] block overflow-hidden pb-[0.32em]">
              <motion.span className="block" {...settle(0.06)}>
                {hero.lineTwo.lead}
                <em className="relative inline-block">
                  {hero.lineTwo.emphasis}
                  {/* A cobalt rule drawn under the emphasis once the cover has set, low enough to clear the y. */}
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[0.14em] h-[2px] origin-left bg-accent"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.35 }}
                  />
                </em>
              </motion.span>
            </span>
          </motion.span>
        </h1>
      </div>

      <div className="container-page">
        <div className="grid grid-cols-1 items-end gap-6 border-t border-rule pt-6 lg:grid-cols-12">
          <p className="max-w-[44ch] text-[15px] leading-[1.6] text-body sm:text-base lg:col-span-5">{hero.lead}</p>
          <div className="flex flex-wrap items-center gap-6 lg:col-span-5">
            <Button href="#contact" onClick={(event) => go(event, onBuildBrand)}>
              Build your brand
            </Button>
            <a href="#approach" className="ink-link inline-flex min-h-11 items-center gap-[0.3em] text-sm font-medium text-ink">
              Explore our approach <Arrow glyph="↓" />
            </a>
          </div>
          <p className="folio hidden justify-end lg:col-span-2 lg:flex">Scroll to read</p>
        </div>
      </div>
    </section>
  );
}

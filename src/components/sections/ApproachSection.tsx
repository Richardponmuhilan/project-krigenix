import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { approach, type ApproachStage } from '../../data/content';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import { inView, rise, stagger } from '../../utils/motion';
import { onScrollFrame, scrollToTarget } from '../../utils/smoothScroll';
import { Folio } from '../ui/Folio';
import { Runs } from '../ui/Runs';
import { Arrow } from '../ui/LinkMarks';

const count = approach.stages.length;

export function ApproachSection() {
  const wide = useMediaQuery('(min-width: 64rem)');
  const reduce = useReducedMotion();
  // The horizontal lookbook needs room and motion; phones and reduced motion read the plates top to bottom.
  return wide && !reduce ? <Lookbook /> : <PlateStack />;
}

function Plate({ stage, index, active }: { stage: ApproachStage; index: number; active: boolean }) {
  return (
    <article
      aria-labelledby={`stage-${index}-title`}
      className={`relative grid shrink-0 grid-cols-[auto_1fr] gap-x-10 border-y border-rule py-10 transition-opacity duration-500 sm:py-12 ${
        active ? 'opacity-100' : 'opacity-60'
      }`}
      style={{ width: 'min(76vw, 820px)' }}
    >
      <p
        aria-hidden="true"
        className={`relative font-serif text-[clamp(6.5rem,15vw,13rem)] leading-[0.82] tracking-[-0.03em] transition-colors duration-500 ${
          active ? 'text-ink/30' : 'text-ink/[0.14]'
        }`}
      >
        {stage.numeral}
        <span
          className={`absolute -bottom-4 left-1 h-px w-12 origin-left bg-accent transition-transform duration-500 ease-(--ease-out) ${
            active ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </p>
      <div className="flex min-h-full flex-col justify-between gap-8 pr-4">
        <div>
          <p className="folio">
            Stage {stage.numeral} of {String(count).padStart(2, '0')}
          </p>
          <h3
            id={`stage-${index}-title`}
            className="mt-4 text-[clamp(2.2rem,4vw,3.5rem)] leading-[1] tracking-[-0.02em]"
          >
            {stage.title}
          </h3>
          <p className="prose-body mt-5 max-w-[46ch]">{stage.body}</p>
        </div>
        <p className="border-t border-rule pt-4 text-sm text-body">
          <em className="font-serif text-[1.0625rem] text-ink">Aim:</em> {stage.aim}
        </p>
      </div>
    </article>
  );
}

function Header({ children }: { children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <Folio chapter={approach.chapter} label={approach.folio} />
        <h2 id="approach-title" className="mt-4 text-[clamp(2.4rem,4.6vw,4rem)] leading-[1] tracking-[-0.025em]">
          <Runs runs={approach.title} />
        </h2>
      </div>
      {children}
    </div>
  );
}

function Lookbook() {
  const trackRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const distanceRef = useRef(0);
  const currentRef = useRef(0);
  const [current, setCurrent] = useState(0);

  // Locked 1:1 to the scroll position. Lenis already eases the scroll, so there is no spring here, and the
  // transforms are written straight to the DOM from the synchronous scroll callback: same frame, no React.
  useEffect(() => {
    const track = trackRef.current;
    const strip = stripRef.current;
    const bar = barRef.current;
    const frame = frameRef.current;
    if (!track || !strip || !bar || !frame) return;

    // From scroll events the plate index commits at once (only when it changes); on mount it renders normally.
    const sync = (fromEvent = true) => {
      const span = track.offsetHeight - window.innerHeight;
      const progress = span > 0 ? Math.min(1, Math.max(0, -track.getBoundingClientRect().top / span)) : 0;
      // Plate 1 starts on the left gutter; plate 4 ends flush with the right one.
      strip.style.transform = `translate3d(${(-progress * distanceRef.current).toFixed(2)}px, 0, 0)`;
      bar.style.transform = `scaleX(${progress.toFixed(4)})`;
      const index = Math.round(progress * (count - 1));
      if (index !== currentRef.current) {
        currentRef.current = index;
        if (fromEvent) flushSync(() => setCurrent(index));
        else setCurrent(index);
      }
    };
    const measure = (fromEvent = true) => {
      distanceRef.current = Math.max(0, strip.scrollWidth - frame.clientWidth);
      sync(fromEvent);
    };

    measure(false);
    const off = onScrollFrame(() => sync());
    const onResize = () => measure();
    const observer = new ResizeObserver(onResize);
    observer.observe(strip);
    observer.observe(frame);
    window.addEventListener('resize', onResize);
    return () => {
      off();
      observer.disconnect();
      window.removeEventListener('resize', onResize);
    };
  }, []);

  /** Scrolls the window to the point in the track where plate `i` is in front. */
  const goTo = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    scrollToTarget(start + (track.offsetHeight - window.innerHeight) * (i / (count - 1)));
  };

  return (
    <section id="approach" aria-labelledby="approach-title" data-theme="dark" className="scroll-mt-0 bg-surface text-body">
      <div ref={trackRef} className="relative h-[340vh]">
        <div className="sticky top-0 flex h-[100svh] flex-col justify-between overflow-hidden pt-24 pb-10 [contain:layout_style_paint]">
          <div className="container-page">
            <Header>
              <nav aria-label="Stages" className="flex items-center gap-1">
                {approach.stages.map((stage, i) => (
                  <button
                    key={stage.numeral}
                    type="button"
                    onClick={() => goTo(i)}
                    aria-label={`Stage ${stage.numeral}: ${stage.title}`}
                    aria-current={i === current ? 'step' : undefined}
                    className={`relative min-h-11 min-w-11 px-2 font-serif text-[1.25rem] transition-colors duration-300 ${
                      i === current ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {stage.numeral}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2 bottom-1.5 h-px origin-left bg-accent transition-transform duration-300 ${
                        i === current ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </button>
                ))}
              </nav>
            </Header>
          </div>

          <div className="container-page">
            <div ref={frameRef}>
              <div ref={stripRef} className="flex gap-10 will-change-transform sm:gap-16">
                {approach.stages.map((stage, i) => (
                  <Plate key={stage.numeral} stage={stage} index={i} active={i === current} />
                ))}
              </div>
            </div>
          </div>

          <div className="container-page">
            <div aria-hidden="true" className="h-px bg-rule">
              <div ref={barRef} className="h-px origin-left bg-accent [transform:scaleX(0)]" />
            </div>
            <p className="folio mt-3">
              Scroll vertically to read across <Arrow glyph="→" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function PlateStack() {
  return (
    <section id="approach" aria-labelledby="approach-title" data-theme="dark" className="bg-surface py-24 text-body sm:py-32">
      <div className="container-page">
        <Header />
        <ol className="mt-14 flex flex-col">
          {approach.stages.map((stage) => (
            <motion.li
              key={stage.numeral}
              className="border-t border-rule py-10 last:border-b"
              {...inView}
              variants={stagger(0.05)}
            >
              <motion.p
                aria-hidden="true"
                className="font-serif text-[clamp(5.5rem,24vw,9rem)] leading-[0.82] tracking-[-0.03em] text-ink/[0.18]"
                variants={rise}
              >
                {stage.numeral}
              </motion.p>
              <motion.p className="folio mt-6" variants={rise}>
                Stage {stage.numeral} of {String(count).padStart(2, '0')}
              </motion.p>
              <motion.h3 className="mt-3 text-[clamp(2rem,8vw,2.75rem)] leading-[1.02] tracking-[-0.02em]" variants={rise}>
                {stage.title}
              </motion.h3>
              <motion.p className="prose-body mt-4 max-w-[46ch]" variants={rise}>
                {stage.body}
              </motion.p>
              <motion.p className="mt-6 border-t border-rule pt-4 text-sm text-body" variants={rise}>
                <em className="font-serif text-[1.0625rem] text-ink">Aim:</em> {stage.aim}
              </motion.p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

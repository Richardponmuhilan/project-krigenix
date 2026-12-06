import { motion } from 'framer-motion';
import { about } from '../../data/content';
import { inView, rise, stagger } from '../../utils/motion';
import { Folio } from '../ui/Folio';
import { ScrollEssayText } from '../ui/ScrollEssayText';

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-rule py-24 sm:py-32 lg:py-40">
      <div className="container-page">
        <h2 id="about-title" className="sr-only">
          About KriGenix
        </h2>
        <motion.div {...inView} variants={stagger()}>
          <Folio chapter={about.chapter} label={about.folio} variants={rise} />
        </motion.div>

        <ScrollEssayText
          runs={about.statement}
          className="mt-10 max-w-[26ch] font-serif text-[clamp(2rem,4.4vw,3.85rem)] leading-[1.12] tracking-[-0.02em] text-ink sm:mt-14"
        />

        <motion.div className="mt-14 grid grid-cols-1 sm:mt-20 lg:grid-cols-12" {...inView} variants={stagger(0.08)}>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12 lg:col-span-8 lg:col-start-5">
            {about.columns.map((text, i) => (
              <motion.p key={i} className="prose-body max-w-[58ch]" variants={rise}>
                {text}
              </motion.p>
            ))}
          </div>
        </motion.div>

        {/* Subgrid rows keep numeral, name and line on shared baselines across the three columns. */}
        <motion.ul
          className="mt-16 grid grid-cols-1 gap-8 sm:mt-24 md:grid-cols-3 md:grid-rows-[auto_auto] md:gap-y-0 lg:gap-x-12"
          {...inView}
          variants={stagger(0.06)}
        >
          {about.disciplines.map((item) => (
            <motion.li
              key={item.title}
              variants={rise}
              className="border-t border-rule-strong/50 pt-5 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-3"
            >
              <h3 className="flex items-baseline gap-3 text-[1.75rem] leading-[1.1] tracking-[-0.015em] whitespace-nowrap">
                <span aria-hidden="true" className="text-muted italic">
                  {item.numeral}
                </span>
                {item.title}
              </h3>
              <p className="prose-body mt-3 max-w-[34ch] md:mt-0">{item.line}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}

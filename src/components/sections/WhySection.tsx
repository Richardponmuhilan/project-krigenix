import { motion } from 'framer-motion';
import { why } from '../../data/content';
import { inView, rise, stagger } from '../../utils/motion';
import { Folio } from '../ui/Folio';
import { Runs } from '../ui/Runs';

export function WhySection() {
  return (
    <section id="why" aria-labelledby="why-title" className="py-24 sm:py-32 lg:py-40">
      <div className="container-page">
        <motion.div {...inView} variants={stagger(0.06)}>
          <Folio chapter={why.chapter} label={why.folio} variants={rise} />
          <motion.h2
            id="why-title"
            className="mt-10 max-w-[28ch] text-[clamp(2.1rem,4.6vw,4rem)] leading-[1.1] tracking-[-0.02em] sm:mt-14 lg:ml-[8.33%]"
            variants={rise}
          >
            <Runs runs={why.quote} />
          </motion.h2>
        </motion.div>

        <ol className="mt-20 grid grid-cols-1 gap-x-16 gap-y-14 sm:mt-28 md:grid-cols-2 lg:gap-x-24">
          {why.values.map((value, i) => (
            // The right-hand column sits lower, so the list reads in the uneven rhythm of a magazine page.
            <motion.li
              key={value.title}
              className={`border-t border-rule-strong/50 pt-6 ${i % 2 === 1 ? 'md:mt-16' : ''}`}
              {...inView}
              variants={stagger(0.05)}
            >
              <motion.h3 className="flex items-baseline gap-4 text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.1]" variants={rise}>
                <span aria-hidden="true" className="text-[1.125rem] text-muted italic">
                  {value.numeral}
                </span>
                {value.title}
              </motion.h3>
              <motion.p className="prose-body mt-4 max-w-[46ch]" variants={rise}>
                {value.body}
              </motion.p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}

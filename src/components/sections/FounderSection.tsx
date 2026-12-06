import { motion } from 'framer-motion';
import { siteConfig } from '../../config/site';
import { founder } from '../../data/content';
import { inView, rise, stagger } from '../../utils/motion';
import { FounderPlate } from '../ui/FounderPlate';
import { Folio } from '../ui/Folio';
import { Runs } from '../ui/Runs';
import { Arrow, NewTab } from '../ui/LinkMarks';

export function FounderSection() {
  const { namePlaceholder, role, bioPlaceholder } = siteConfig.founder;
  const [beforeHandle, afterHandle] = founder.intro.split(siteConfig.instagramHandle);

  return (
    <section
      id="founder"
      aria-labelledby="founder-title"
      className="border-y border-rule bg-surface-2 py-24 sm:py-32 lg:py-40"
    >
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <motion.div className="lg:col-span-5" {...inView} variants={rise}>
          <FounderPlate />
        </motion.div>

        <motion.div className="lg:col-span-7" {...inView} variants={stagger()}>
          <Folio chapter={founder.chapter} label={founder.folio} variants={rise} />
          <motion.h2
            id="founder-title"
            className="mt-6 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1] tracking-[-0.025em]"
            variants={rise}
          >
            <Runs runs={founder.title} />
          </motion.h2>

          <motion.p
            className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-1 border-b border-rule pb-6"
            variants={rise}
          >
            <span className="text-lg font-medium text-ink">{namePlaceholder}</span>
            <span className="text-sm text-muted">{role}</span>
            <span className="text-xs text-muted italic">(name to be confirmed)</span>
          </motion.p>

          <motion.p className="prose-body mt-6 max-w-[58ch]" variants={rise}>
            {beforeHandle}
            <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="ink-link text-ink">
              {siteConfig.instagramHandle}
              <NewTab />
            </a>
            {afterHandle}
          </motion.p>

          <motion.p
            className="mt-6 max-w-[58ch] border-l-2 border-accent/50 py-1 pl-5 text-[15px] text-body italic"
            variants={rise}
          >
            {bioPlaceholder}
          </motion.p>

          <motion.div variants={rise}>
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-11 items-end gap-2 border-b border-ink pb-1 text-sm font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Watch founder insights on {siteConfig.instagramHandle} <Arrow glyph="↗" />
              <NewTab />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

import { AnimatePresence, motion } from 'framer-motion';
import { useState, type MouseEvent } from 'react';
import { services, servicesIntro } from '../../data/content';
import { EASE_OUT, inView, rise, stagger } from '../../utils/motion';
import { Folio } from '../ui/Folio';
import { Runs } from '../ui/Runs';
import { Arrow } from '../ui/LinkMarks';

interface ServicesSectionProps {
  onEnquire: (service: string) => void;
}

export function ServicesSection({ onEnquire }: ServicesSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  const enquire = (event: MouseEvent<HTMLAnchorElement>, service: string) => {
    event.preventDefault();
    onEnquire(service);
  };

  return (
    <section id="services" aria-labelledby="services-title" className="border-t border-rule pt-24 pb-16 sm:pt-32 sm:pb-20 lg:pt-40 lg:pb-24">
      <div className="container-page">
        <motion.div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12" {...inView} variants={stagger()}>
          <div className="lg:col-span-7">
            <Folio chapter={servicesIntro.chapter} label={servicesIntro.folio} variants={rise} />
            <motion.h2
              id="services-title"
              className="mt-6 text-[clamp(2.4rem,5vw,4.4rem)] leading-[1] tracking-[-0.025em]"
              variants={rise}
            >
              <Runs runs={servicesIntro.title} />
            </motion.h2>
          </div>
          <motion.p className="prose-body max-w-[46ch] self-end lg:col-span-5" variants={rise}>
            {servicesIntro.note}
          </motion.p>
        </motion.div>

        <motion.ul className="mt-14 border-t border-rule-strong/50" {...inView} variants={stagger(0.05)}>
          {services.map((service, i) => {
            const isOpen = open === i;
            const triggerId = `service-trigger-${service.id}`;
            const panelId = `service-panel-${service.id}`;
            return (
              <motion.li key={service.id} variants={rise} className="group/row border-b border-rule-strong/50">
                {/* The button stretches over the whole row, so the summary is clickable but stays out of the heading. */}
                <div className="relative grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-3 py-7 sm:py-9 md:grid-cols-12 md:gap-x-6 has-[button:focus-visible]:outline-2 has-[button:focus-visible]:outline-offset-4 has-[button:focus-visible]:outline-accent">
                  <span
                    aria-hidden="true"
                    className={`font-serif text-[1.375rem] italic transition-colors duration-200 md:col-span-1 ${
                      isOpen ? 'text-accent' : 'text-muted group-hover/row:text-accent'
                    }`}
                  >
                    {service.numeral}
                  </span>
                  <h3
                    className={`text-[clamp(1.75rem,3.4vw,3rem)] leading-[1.05] tracking-[-0.02em] transition-transform duration-300 ease-(--ease-out) md:col-span-6 lg:group-hover/row:translate-x-2 ${
                      isOpen ? 'lg:translate-x-2' : ''
                    }`}
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      aria-describedby={`${triggerId}-summary`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="text-left after:absolute after:inset-0 focus-visible:outline-none"
                    >
                      {service.title}
                    </button>
                  </h3>
                  <p id={`${triggerId}-summary`} className="hidden text-sm text-muted md:col-span-4 md:block">
                    {service.summary}
                  </p>
                  <span
                    aria-hidden="true"
                    className="justify-self-end font-serif text-[2rem] leading-none text-ink md:col-span-1"
                  >
                    <span
                      className={`inline-block transition-transform duration-300 ease-(--ease-out) ${isOpen ? 'rotate-45' : ''}`}
                    >
                      +
                    </span>
                  </span>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      key="panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.38, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <div className="grid grid-cols-1 gap-8 pb-9 md:grid-cols-12 md:gap-x-6">
                        <p className="prose-body max-w-[52ch] md:col-span-5 md:col-start-2">{service.body}</p>
                        <div className="md:col-span-4 md:col-start-8">
                          <p className="folio">Typically touches on:</p>
                          <ul className="mt-3 border-t border-rule">
                            {service.topics.map((topic) => (
                              <li key={topic} className="border-b border-rule py-2.5 text-sm text-body">
                                {topic}
                              </li>
                            ))}
                          </ul>
                          <a
                            href="#contact"
                            onClick={(event) => enquire(event, service.title)}
                            className="ink-link mt-6 inline-flex min-h-11 items-center gap-[0.3em] text-sm font-medium text-ink"
                          >
                            Discuss this area <Arrow glyph="→" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </motion.ul>

        <p className="mt-6 max-w-[68ch] text-xs leading-[1.6] text-muted italic sm:text-[13px]">{servicesIntro.scope}</p>
      </div>
    </section>
  );
}

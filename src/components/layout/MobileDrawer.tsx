import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { siteConfig } from '../../config/site';
import { primaryNav } from '../../data/content';
import { EASE_OUT } from '../../utils/motion';
import { setSmoothScrollPaused } from '../../utils/smoothScroll';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { Button } from '../ui/Button';
import { Arrow, NewTab } from '../ui/LinkMarks';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  onBookCall: () => void;
}

/** A paper index page under the masthead, with the sections set large. */
export function MobileDrawer({ open, onClose, onBookCall }: MobileDrawerProps) {
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Lock the page behind the drawer, make it unreachable by keyboard, and close on Escape.
  useEffect(() => {
    if (!open) return;
    const page = [document.getElementById('main-content'), document.querySelector('footer')];
    document.body.style.overflow = 'hidden';
    setSmoothScrollPaused(true);
    page.forEach((el) => el?.setAttribute('inert', ''));
    firstLinkRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      setSmoothScrollPaused(false);
      page.forEach((el) => el?.removeAttribute('inert'));
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-drawer"
          key="drawer"
          data-theme="light"
          data-lenis-prevent
          className="fixed inset-x-0 top-16 bottom-0 overflow-y-auto border-t border-rule bg-surface sm:top-20 lg:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          transition={{ duration: 0.25, ease: EASE_OUT }}
        >
          <div className="container-page flex min-h-full flex-col justify-between gap-12 pt-6 pb-10">
            <nav aria-label="Mobile">
              <p className="folio">Index</p>
              <ul className="mt-4 flex flex-col">
                {primaryNav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    className="border-b border-rule"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE_OUT, delay: 0.04 * i }}
                  >
                    <a
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={item.href}
                      onClick={onClose}
                      className="block py-2.5 font-serif text-[clamp(2.625rem,11vw,3.25rem)] leading-[1.05] tracking-[-0.02em] text-ink active:text-accent"
                    >
                      {item.label}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </nav>

            <div className="flex flex-col gap-4">
              <Button onClick={onBookCall} className="w-full">
                Book a call
              </Button>
              <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
                <a
                  href={buildWhatsAppUrl(siteConfig.whatsapp.phoneNumber, siteConfig.whatsapp.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-link inline-flex min-h-11 items-center gap-[0.3em] text-ink"
                >
                  Message on WhatsApp <Arrow glyph="↗" />
                  <NewTab />
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ink-link inline-flex min-h-11 items-center gap-[0.3em] text-ink"
                >
                  {siteConfig.instagramHandle} <Arrow glyph="↗" />
                  <NewTab />
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

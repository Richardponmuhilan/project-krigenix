import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { siteConfig } from '../../config/site';
import { footerNav } from '../../data/content';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { LogoX } from '../ui/BrandMark';
import { Arrow, NewTab } from '../ui/LinkMarks';

const YEAR = new Date().getFullYear();

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(siteConfig.whatsapp.phoneNumber, siteConfig.whatsapp.defaultMessage);
  const footerRef = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  // As the footer arrives the name rises into place, and the x's cobalt stroke draws in on the last stretch.
  const { scrollYProgress } = useScroll({ target: footerRef, offset: ['start end', 'end end'] });
  const wordY = useTransform(scrollYProgress, [0, 1], [40, 0]);
  const wordOpacity = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  const stroke = useTransform(scrollYProgress, [0.55, 1], [0, 1]);

  return (
    <footer ref={footerRef} data-theme="dark" className="bg-surface text-body">
      {/* Compact on wide screens: at the very bottom of a 720px-tall window the whole masthead clears the navbar. */}
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 border-b border-rule pt-20 pb-12 sm:grid-cols-2 sm:pt-24 lg:grid-cols-12 lg:gap-x-12 lg:pt-14 lg:pb-10">
          <div className="sm:col-span-2 lg:col-span-4">
            <p className="font-serif text-[clamp(1.75rem,2.6vw,2.25rem)] leading-[1.1] tracking-[-0.015em] text-ink">
              {siteConfig.tagline}
            </p>
            <p className="folio mt-4">{siteConfig.disciplines.join(' · ')}</p>
            <p className="mt-3 text-sm text-body italic">{siteConfig.subTagline}</p>
          </div>

          <nav aria-labelledby="footer-nav-title" className="lg:col-span-3">
            <h2 id="footer-nav-title" className="folio font-sans">
              Index
            </h2>
            <ul className="mt-3 lg:grid lg:grid-cols-2 lg:gap-x-6">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="ink-link inline-flex min-h-11 items-center text-sm text-ink lg:min-h-8">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-5">
            <h2 className="folio font-sans">Correspondence</h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 text-sm lg:grid-cols-2 lg:gap-x-8">
              <div>
                <dt className="text-muted">Instagram</dt>
                <dd>
                  <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer" className="ink-link text-ink">
                    {siteConfig.instagramHandle} <Arrow glyph="↗" />
                    <NewTab />
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">WhatsApp</dt>
                <dd>
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="ink-link text-ink">
                    {siteConfig.whatsapp.displayNumber}
                    <NewTab />
                  </a>
                </dd>
              </div>
              {/* The address is one long word: it gets the full width rather than breaking mid-word. */}
              <div className="lg:col-span-2">
                <dt className="text-muted">Email</dt>
                <dd>
                  <a href={`mailto:${siteConfig.email}`} className="ink-link break-all text-ink">
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-muted">Location</dt>
                <dd className="text-ink">{siteConfig.locationPlaceholder}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="container-page overflow-hidden pt-8 lg:pt-6" aria-hidden="true">
        {/* The name returns edge to edge, rising out of the page's last margin. */}
        <motion.p
          className="footer-word font-sans leading-[0.82] font-semibold tracking-[-0.05em] whitespace-nowrap text-ink select-none"
          style={reduce ? undefined : { y: wordY, opacity: wordOpacity }}
        >
          KriGeni
          <LogoX stroke={reduce ? undefined : stroke} />
        </motion.p>
      </div>

      <div className="container-page">
        <div className="flex flex-col justify-between gap-3 border-t border-rule py-5 text-xs text-muted sm:flex-row">
          <p>
            © {YEAR} {siteConfig.brandName}. All rights reserved.
          </p>
          {siteConfig.isConceptPreview && (
            <p className="italic sm:text-right">
              Editorial concept prepared for KriGenix. Placeholder contact and founder details pending confirmation.
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}

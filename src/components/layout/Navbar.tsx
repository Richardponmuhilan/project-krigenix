import { motion, useScroll, useSpring } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { primaryNav, sectionIds } from '../../data/content';
import { useActiveSection } from '../../hooks/useActiveSection';
import { Wordmark } from '../ui/BrandMark';
import { Button } from '../ui/Button';
import { MobileDrawer } from './MobileDrawer';

interface NavbarProps {
  onBookCall: () => void;
}

/** True while the line at y = probe (the masthead's bottom edge) crosses one of the ink-printed parts of the page. */
function overInk(probe: number): boolean {
  return [document.getElementById('approach'), document.querySelector('footer')].some((el) => {
    if (!el) return false;
    const box = el.getBoundingClientRect();
    return box.top <= probe && box.bottom >= probe;
  });
}

export function Navbar({ onBookCall }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [inked, setInked] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const active = useActiveSection(sectionIds);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      setScrolled(window.scrollY > 24);
      setInked(overInk((headerRef.current?.offsetHeight ?? 80) - 1));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const closeDrawer = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus({ preventScroll: true });
  }, []);

  const bookCall = () => {
    setOpen(false);
    onBookCall();
  };

  // The open drawer is paper, so the masthead above it is too.
  const theme = open ? 'light' : inked ? 'dark' : undefined;

  return (
    <header
      ref={headerRef}
      data-theme={theme}
      // Opaque once scrolled, and no colour transition: the paper/ink swap is a clean cut with no grey in between.
      className={`masthead fixed inset-x-0 top-0 z-40 border-b ${
        scrolled || open ? 'border-rule bg-surface' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-6 sm:h-20">
        <a href="#home" aria-label="KriGenix, back to top" className="-m-2 p-2">
          <Wordmark className="text-[1.375rem] leading-none" />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {primaryNav.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    aria-current={isActive ? 'true' : undefined}
                    className={`group relative inline-flex min-h-11 items-center text-sm transition-colors duration-200 ${
                      isActive ? 'text-ink' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-0 bottom-2.5 h-px origin-left bg-ink transition-transform duration-300 ease-(--ease-out) ${
                        isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden sm:block">
            <Button variant="outline" size="md" onClick={bookCall}>
              Book a call
            </Button>
          </span>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => (open ? closeDrawer() : setOpen(true))}
            className="-mr-2 inline-flex min-h-11 items-center px-2 text-sm font-medium text-ink lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Reading progress through the whole page. */}
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-[1.5px] origin-left bg-accent"
        style={{ scaleX: progress }}
      />

      <MobileDrawer open={open} onClose={closeDrawer} onBookCall={bookCall} />
    </header>
  );
}

import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { BackToTop } from './components/layout/BackToTop';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutSection } from './components/sections/AboutSection';
import { ApproachSection } from './components/sections/ApproachSection';
import { ContactSection } from './components/sections/ContactSection';
import { FounderSection } from './components/sections/FounderSection';
import { HeroSection } from './components/sections/HeroSection';
import { ServicesSection } from './components/sections/ServicesSection';
import { WhySection } from './components/sections/WhySection';
import { scrollToHashOnLoad, scrollToTarget, startSmoothScroll } from './utils/smoothScroll';
import { GENERAL_ENQUIRY, type EnquiryMode } from './utils/whatsapp';

export interface EnquiryOptions {
  mode?: EnquiryMode;
  service?: string;
}

export default function App() {
  const [selectedService, setSelectedService] = useState<string>(GENERAL_ENQUIRY);
  const [enquiryMode, setEnquiryMode] = useState<EnquiryMode>('whatsapp');
  const [scrollRequest, setScrollRequest] = useState(0);
  const builderRef = useRef<HTMLHeadingElement>(null);
  const builderAnchorRef = useRef<HTMLDivElement>(null);

  const onSelectEnquiry = useCallback((options: EnquiryOptions = {}) => {
    if (options.mode) setEnquiryMode(options.mode);
    if (options.service) setSelectedService(options.service);
    setScrollRequest((n) => n + 1);
  }, []);

  useEffect(() => {
    const stop = startSmoothScroll();
    // After fonts settle, so the target's position is final.
    void document.fonts.ready.then(scrollToHashOnLoad);
    return stop;
  }, []);

  // Runs after the commit, so the mobile drawer has already released its scroll lock.
  useEffect(() => {
    if (scrollRequest === 0) return;
    const wide = window.matchMedia('(min-width: 64rem)').matches;
    const target = wide ? document.getElementById('contact') : builderAnchorRef.current;
    if (target) scrollToTarget(target);
    builderRef.current?.focus({ preventScroll: true });
  }, [scrollRequest]);

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:text-surface"
      >
        Skip to main content
      </a>

      <Navbar onBookCall={() => onSelectEnquiry({ mode: 'discovery' })} />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <HeroSection onBuildBrand={() => onSelectEnquiry({ mode: 'whatsapp' })} />
        <AboutSection />
        <ServicesSection onEnquire={(service) => onSelectEnquiry({ service })} />
        <ApproachSection />
        <WhySection />
        <FounderSection />
        <ContactSection
          mode={enquiryMode}
          onModeChange={setEnquiryMode}
          focus={selectedService}
          onFocusChange={setSelectedService}
          builderRef={builderRef}
          builderAnchorRef={builderAnchorRef}
        />
      </main>

      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}

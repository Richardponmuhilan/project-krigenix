import { useEffect } from 'react';

/**
 * Turns the whole page to ink while the given section holds the middle of the viewport, and back to paper
 * after, by switching `data-chapter-theme` on <html>. The colours themselves animate in CSS.
 */
export function useChapterTheme(darkSectionId: string) {
  useEffect(() => {
    const root = document.documentElement;
    const section = document.getElementById(darkSectionId);
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => root.setAttribute('data-chapter-theme', entry.isIntersecting ? 'dark' : 'light'),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    observer.observe(section);
    return () => {
      observer.disconnect();
      root.setAttribute('data-chapter-theme', 'light');
    };
  }, [darkSectionId]);
}

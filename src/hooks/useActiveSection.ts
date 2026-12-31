import { useEffect } from 'react';
import { NAV_SECTIONS, type SectionId } from '../config/motion';
import { useApp } from '../context/AppContext';

export function useActiveSection() {
  const { setActiveSection } = useApp();

  useEffect(() => {
    const sections = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id as SectionId);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.05, 0.2, 0.45, 0.7],
      }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [setActiveSection]);
}

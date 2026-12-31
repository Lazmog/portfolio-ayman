import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useApp } from '../context/AppContext';

gsap.registerPlugin(ScrollTrigger);

export function useSmoothScroll() {
  const { reducedMotion, commandPaletteOpen, terminalOpen, selectedProjectId, sceneStateRef } =
    useApp();

  useEffect(() => {
    const progressEl = document.getElementById('scroll-progress-bar');

    if (reducedMotion) {
      const onScroll = () => {
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        sceneStateRef.current.scrollProgress = p;
        sceneStateRef.current.scrollVelocity = 0;
        if (progressEl) progressEl.style.transform = `scaleX(${p})`;
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
      return () => window.removeEventListener('scroll', onScroll);
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    lenis.on('scroll', (e: { progress: number; velocity: number }) => {
      ScrollTrigger.update();
      sceneStateRef.current.scrollProgress = e.progress || 0;
      sceneStateRef.current.scrollVelocity = e.velocity || 0;
      if (progressEl) {
        progressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, e.progress || 0))})`;
      }
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, [reducedMotion, sceneStateRef]);

  // Pause Lenis scroll when overlays are open
  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    const locked = commandPaletteOpen || terminalOpen || selectedProjectId !== null;
    if (lenis) {
      if (locked) lenis.stop();
      else lenis.start();
    }
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [commandPaletteOpen, terminalOpen, selectedProjectId]);
}

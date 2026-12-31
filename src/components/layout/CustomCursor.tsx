import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../../context/AppContext';

export const CustomCursor: React.FC = () => {
  const { cursor, reducedMotion } = useApp();
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!canHover || reducedMotion) {
      document.body.classList.remove('has-custom-cursor');
      setEnabled(false);
      return;
    }

    setEnabled(true);
    document.body.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        ringX = mouseX;
        ringY = mouseY;
        visible = true;
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = '1';
        dotRef.current.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    const onLeave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = '0';
      if (ringRef.current) ringRef.current.style.opacity = '0';
    };

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!visible) return;
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.opacity = '1';
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    loop();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('has-custom-cursor');
    };
  }, [reducedMotion]);

  if (!enabled || cursor.variant === 'hidden') return null;

  const hasLabel = Boolean(cursor.label);

  return (
    <div className="custom-cursor-layer" aria-hidden="true">
      <div
        ref={dotRef}
        className={`cursor-dot cursor-dot--${cursor.variant}`}
      />
      <div
        ref={ringRef}
        className={`cursor-ring cursor-ring--${cursor.variant} ${hasLabel ? 'cursor-ring--labeled' : ''}`}
      >
        {hasLabel && <span className="cursor-label">{cursor.label}</span>}
      </div>
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const ArchitectOverlay: React.FC = () => {
  const { architectMode, toggleArchitectMode, activeSection, theme, sceneStateRef } = useApp();
  const [dims, setDims] = useState({ w: 0, h: 0, scrollPct: 0 });

  useEffect(() => {
    if (!architectMode) return;

    const update = () => {
      setDims({
        w: window.innerWidth,
        h: window.innerHeight,
        scrollPct: Math.round((sceneStateRef.current.scrollProgress || 0) * 100),
      });
    };

    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      window.removeEventListener('resize', update);
      window.removeEventListener('scroll', update);
    };
  }, [architectMode, sceneStateRef]);

  return (
    <AnimatePresence>
      {architectMode && (
        <motion.div
          className="architect-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          aria-live="polite"
        >
          {/* 12-column architectural construction grid */}
          <div className="architect-grid-columns" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="architect-grid-col" />
            ))}
          </div>

          {/* Center composition crosshair */}
          <div className="architect-crosshair-h" aria-hidden="true" />
          <div className="architect-crosshair-v" aria-hidden="true" />

          {/* Live Engineering Telemetry HUD */}
          <div className="architect-hud">
            <span className="architect-badge">MODE ARCHITECTE · WIREFRAME ACTIF</span>
            <span>
              VIEWPORT {dims.w}×{dims.h}
            </span>
            <span>SECTION #{activeSection.toUpperCase()}</span>
            <span>THÈME {theme.toUpperCase()}</span>
            <span>SCROLL {dims.scrollPct}%</span>
            <button
              type="button"
              className="architect-exit-btn"
              onClick={toggleArchitectMode}
              aria-label="Quitter le mode Architecte"
            >
              <X size={13} /> Quitter
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

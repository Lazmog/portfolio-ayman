import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { INTRO_TIMING, MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';

export const IntroOverlay: React.FC = () => {
  const { introDone, finishIntro, reducedMotion, sceneStateRef } = useApp();
  const [phase, setPhase] = useState<'lines' | 'assemble' | 'reveal'>('lines');

  useEffect(() => {
    if (introDone) return;
    if (reducedMotion) {
      finishIntro();
      return;
    }

    sceneStateRef.current.introProgress = 0;

    // Drive the live 3D AH Monogram assembly inside the hero canvas while the curtain parts!
    const tl = gsap.timeline({
      onComplete: () => {
        finishIntro();
      },
    });

    tl.to(sceneStateRef.current, {
      introProgress: 0.45,
      duration: 0.65,
      ease: 'power2.out',
      onStart: () => setPhase('lines'),
    })
      .to(sceneStateRef.current, {
        introProgress: 1,
        duration: 1.05,
        ease: 'expo.out',
        onStart: () => setPhase('assemble'),
      })
      .add(() => setPhase('reveal'), '-=0.25')
      .to({}, { duration: 0.35 });

    const safety = window.setTimeout(() => {
      finishIntro();
    }, INTRO_TIMING.totalMs + 600);

    return () => {
      tl.kill();
      window.clearTimeout(safety);
    };
  }, [introDone, finishIntro, reducedMotion, sceneStateRef]);

  return (
    <AnimatePresence>
      {!introDone && (
        <motion.div
          className={`intro-overlay intro-overlay--${phase}`}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.65, ease: MOTION_EASE.expoOut },
          }}
          aria-label="Introduction du portfolio d'Ayman HMIMDI"
        >
          {/* Architectural technical hairlines drawing across the stage */}
          <svg
            className="intro-blueprint-svg"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.line
              x1="0"
              y1="450"
              x2="1440"
              y2="450"
              stroke="rgba(114,155,255,0.22)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, ease: MOTION_EASE.expoOut }}
            />
            <motion.line
              x1="720"
              y1="0"
              x2="720"
              y2="900"
              stroke="rgba(114,155,255,0.16)"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9, delay: 0.08, ease: MOTION_EASE.expoOut }}
            />
            <motion.circle
              cx="720"
              cy="450"
              r="210"
              fill="none"
              stroke="rgba(114,155,255,0.22)"
              strokeWidth="1"
              strokeDasharray="4 6"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: 0.15, ease: MOTION_EASE.expoOut }}
            />
          </svg>

          <div className="intro-hud-top">
            <span className="mono-label">SYS // AYMAN HMIMDI</span>
            <span className="mono-label">LYON · 45.7640° N</span>
          </div>

          <div className="intro-center-tag">
            <motion.div
              className="intro-monogram-badge"
              initial={{ scale: 0.84, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65, ease: MOTION_EASE.expoOut }}
            >
              <span className="intro-letter">A</span>
              <span className="intro-divider" />
              <span className="intro-letter intro-letter--accent">H</span>
            </motion.div>
            <motion.p
              className="intro-status mono-label"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ delay: 0.25, duration: 0.45 }}
            >
              {phase === 'lines'
                ? 'CALIBRATION DE LA SCÈNE 3D'
                : phase === 'assemble'
                  ? 'ASSEMBLAGE DU MONOGRAMME AH'
                  : 'PRÊT'}
            </motion.p>
          </div>

          <button
            type="button"
            className="intro-skip-btn mono-label"
            onClick={finishIntro}
          >
            Passer l&apos;intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

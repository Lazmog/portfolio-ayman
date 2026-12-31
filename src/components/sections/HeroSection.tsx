import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowUpRight, Download, Mail, Terminal } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';
import { MonogramStage } from '../../three/MonogramStage';
import { Magnetic } from '../ui/Magnetic';
import { SplitReveal } from '../ui/TextReveal';

gsap.registerPlugin(ScrollTrigger);

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { introDone, reducedMotion, sceneStateRef, scrollToSection, setTerminalOpen } = useApp();

  // Synchronize Hero -> About continuous 3D disassembly & camera fly-through with scroll
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    if (reducedMotion) {
      sceneStateRef.current.heroExitProgress = 0;
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          sceneStateRef.current.heroExitProgress = self.progress;
        },
      });

      gsap.to('.hero-parallax-title', {
        yPercent: -18,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.hero-connector-path', {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: '35% top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion, sceneStateRef]);

  return (
    <section
      id="accueil"
      ref={sectionRef}
      className="hero-section"
      data-arch-label="section#accueil · HeroStage"
    >
      {/* Subtle architectural radial glow */}
      <div className="hero-ambient-light" aria-hidden="true" />

      <div className="container hero-layout">
        {/* Left / Asymmetric Editorial Column */}
        <div className="hero-editorial">
          <motion.div
            className="hero-meta-bar"
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.08, ease: MOTION_EASE.expoOut }}
          >
            <span className="status-beacon" aria-hidden="true" />
            <span className="mono-label">CPE LYON · IRC · ALTERNANCE {PROFILE.company.toUpperCase()}</span>
          </motion.div>

          <div className="hero-parallax-title">
            <h1 className="hero-display-name" aria-label="Ayman HMIMDI">
              <span className="hero-name-line">
                <SplitReveal
                  text="AYMAN"
                  mode="chars"
                  stagger={0.038}
                  delay={0.08}
                  trigger="mount"
                  active={introDone}
                />
              </span>
              <span className="hero-name-line">
                <SplitReveal
                  text="HMIMDI"
                  mode="chars"
                  stagger={0.038}
                  delay={0.22}
                  trigger="mount"
                  active={introDone}
                  gradient
                />
              </span>
            </h1>
          </div>

          <motion.div
            className="hero-role-grid"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.75, delay: 0.36, ease: MOTION_EASE.expoOut }}
          >
            <p className="hero-lead">{PROFILE.roleHeadline}.</p>
            <div className="hero-discipline-pair">
              {PROFILE.roleSublines.map((line) => (
                <span key={line} className="hero-discipline-pill">
                  {line}
                </span>
              ))}
            </div>
            <p className="hero-location mono-label">
              Basé à {PROFILE.location} — {PROFILE.coordinates}
            </p>
          </motion.div>

          {/* Interactive Magnetic CTAs */}
          <motion.div
            className="hero-cta-row"
            initial={reducedMotion ? false : { opacity: 0, y: 20 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.75, delay: 0.48, ease: MOTION_EASE.expoOut }}
          >
            <Magnetic cursorVariant="pointer" cursorLabel="Voir">
              <button
                type="button"
                className="btn-primary-architect"
                onClick={() => scrollToSection('projets')}
              >
                <span className="btn-fill" aria-hidden="true" />
                <span className="btn-label">Découvrir mes projets</span>
                <ArrowUpRight size={17} className="btn-arrow" />
              </button>
            </Magnetic>

            <Magnetic cursorVariant="pointer" cursorLabel="PDF">
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="btn-secondary-architect"
              >
                <Download size={16} />
                <span>Télécharger mon CV</span>
              </a>
            </Magnetic>

            <Magnetic cursorVariant="pointer" cursorLabel="Écrire">
              <button
                type="button"
                className="btn-ghost-architect"
                onClick={() => scrollToSection('contact')}
              >
                <Mail size={16} />
                <span>Me contacter</span>
              </button>
            </Magnetic>
          </motion.div>
        </div>

        {/* Right / Monumental 3D Interactive Monogram Stage */}
        <div
          className="hero-stage-column"
          data-arch-label="<Monogram3D · WebGL · 7 Extruded Meshes />"
        >
          <div className="hero-stage-frame">
            <div className="hero-stage-reticle hero-stage-reticle--tl" aria-hidden="true" />
            <div className="hero-stage-reticle hero-stage-reticle--br" aria-hidden="true" />
            <MonogramStage mode="hero" className="hero-monogram-canvas" />
            <div className="hero-stage-caption">
              <span className="mono-label">AH // MONOLITHE 3D INTERACTIF</span>
              <span className="mono-label">GLISSER POUR INSPECTER</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Technical Bar & Animated Scroll Indicator */}
      <motion.div
        className="container hero-bottom-bar"
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.7, delay: 0.65 }}
      >
        <div className="hero-quick-links">
          <a href={PROFILE.github} target="_blank" rel="noreferrer" className="editorial-link">
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="editorial-link">
            LinkedIn <ArrowUpRight size={13} />
          </a>
          <button
            type="button"
            className="editorial-link"
            onClick={() => setTerminalOpen(true)}
          >
            <Terminal size={13} /> Terminal
          </button>
        </div>

        <button
          type="button"
          className="scroll-cue"
          onClick={() => scrollToSection('apropos')}
          aria-label="Défiler vers la section À propos"
        >
          <span className="mono-label">Défiler pour traverser</span>
          <span className="scroll-cue-track" aria-hidden="true">
            <span className="scroll-cue-dot" />
          </span>
          <ArrowDown size={14} />
        </button>
      </motion.div>

      {/* Architectural SVG Spine connecting Hero -> About */}
      <svg
        className="hero-section-connector"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="hero-connector-path"
          d="M 600 0 L 600 58 L 280 58 L 280 120"
          fill="none"
          stroke="var(--accent-luminous)"
          strokeOpacity="0.45"
          strokeWidth="1.2"
          strokeDasharray="600"
          strokeDashoffset="600"
        />
      </svg>
    </section>
  );
};

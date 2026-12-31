import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import portraitImg from '../../assets/moi.png';
import { PROFILE } from '../../data/profile';
import { useApp } from '../../context/AppContext';
import { SplitReveal } from '../ui/TextReveal';
import { Magnetic } from '../ui/Magnetic';

gsap.registerPlugin(ScrollTrigger);

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { reducedMotion, scrollToSection, setCursor, resetCursor } = useApp();

  // Circular color-reveal spotlight position on the cutout portrait
  const [revealPos, setRevealPos] = useState({ x: 50, y: 42, active: false });
  const [touchColorMode, setTouchColorMode] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      // Parallax between background giant typography, portrait silhouette and architectural grid
      gsap.to('.about-bg-word--top', {
        xPercent: -9,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.about-bg-word--bottom', {
        xPercent: 9,
        ease: 'none',
        scrollTrigger: {
          trigger: el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        '.about-portrait-frame',
        { clipPath: 'inset(14% 0% 100% 0%)', y: 36 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          duration: 1.15,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '.about-portrait-stage',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.to('.about-portrait-cutout', {
        yPercent: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-portrait-stage',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.fromTo(
        '.about-statement-item',
        { y: 34, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-statements',
            start: 'top 80%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
    const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
    setRevealPos({ x, y, active: true });
  };

  const handlePointerLeave = () => {
    setRevealPos((prev) => ({ ...prev, active: false }));
    resetCursor();
  };

  const maskRadius = touchColorMode ? '140%' : revealPos.active ? '145px' : '0px';

  return (
    <section
      id="apropos"
      ref={sectionRef}
      className="about-section"
      data-arch-label="section#apropos · EditorialPortrait"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">01 · À propos</span>
          <h2 className="section-display">
            <SplitReveal text="Du code applicatif aux" />{' '}
            <SplitReveal text="infrastructures sécurisées." delay={0.14} gradient />
          </h2>
        </div>

        <div className="about-editorial-grid">
          {/* Left: Architectural Cutout Portrait Composition */}
          <div
            ref={stageRef}
            className="about-portrait-stage"
            onPointerMove={handlePointerMove}
            onPointerEnter={() => setCursor({ variant: 'pointer', label: 'Couleur' })}
            onPointerLeave={handlePointerLeave}
            onClick={() => setTouchColorMode((prev) => !prev)}
            role="button"
            tabIndex={0}
            aria-label="Portrait d'Ayman HMIMDI — survoler ou cliquer pour révéler la couleur"
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setTouchColorMode((prev) => !prev);
              }
            }}
            data-arch-label="<PortraitStage · DualMaskReveal />"
          >
            <div className="about-portrait-frame">
              {/* Architectural studio background grid & volumetric light */}
              <div className="about-studio-backdrop" aria-hidden="true" />
              <div className="about-studio-glow" aria-hidden="true" />

              {/* Monumental typography layered BEHIND the cutout portrait */}
              <div className="about-bg-typography" aria-hidden="true">
                <span className="about-bg-word about-bg-word--top">INGÉNIEUR</span>
                <span className="about-bg-word about-bg-word--bottom">CYBER·SYS</span>
              </div>

              {/* Base editorial monochrome portrait */}
              <div className="about-portrait-cutout">
                <img
                  src={portraitImg}
                  alt="Portrait d'Ayman HMIMDI"
                  className="about-portrait-img about-portrait-img--mono"
                  loading="lazy"
                />
                {/* Interactive full-color circular reveal layer */}
                <img
                  src={portraitImg}
                  alt=""
                  aria-hidden="true"
                  className="about-portrait-img about-portrait-img--color"
                  style={{
                    clipPath: `circle(${maskRadius} at ${revealPos.x}% ${revealPos.y}%)`,
                    WebkitClipPath: `circle(${maskRadius} at ${revealPos.x}% ${revealPos.y}%)`,
                  }}
                />
              </div>

              {/* Technical Frame Overlays */}
              <div className="about-portrait-hud">
                <span className="mono-label">AYMAN HMIMDI // PORTRAIT</span>
                <span className="mono-label">
                  {touchColorMode ? 'COULEUR ACTIVE' : 'SURVOLER POUR RÉVÉLER'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Manifest Statements + Pillars */}
          <div className="about-narrative-col">
            <div className="about-statements">
              {PROFILE.aboutStatements.map((item) => (
                <article key={item.index} className="about-statement-item">
                  <div className="about-statement-meta">
                    <span className="mono-label about-statement-idx">{item.index}</span>
                    <span className="mono-label">{item.label}</span>
                  </div>
                  <p className="about-statement-text">{item.text}</p>
                </article>
              ))}
            </div>

            <div className="about-pillars">
              {PROFILE.pillars.map((pillar) => (
                <div key={pillar.code} className="about-pillar-row">
                  <span className="mono-label about-pillar-code">{pillar.code}</span>
                  <div>
                    <h3 className="about-pillar-title">{pillar.title}</h3>
                    <p className="about-pillar-summary">{pillar.summary}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-cta-line">
              <Magnetic cursorVariant="pointer" cursorLabel="Parler">
                <button
                  type="button"
                  className="btn-primary-architect"
                  onClick={() => scrollToSection('contact')}
                >
                  <span className="btn-fill" aria-hidden="true" />
                  <span className="btn-label">Échanger sur un projet ou une opportunité</span>
                  <ArrowUpRight size={17} className="btn-arrow" />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

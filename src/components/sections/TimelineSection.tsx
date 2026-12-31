import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, MapPin } from 'lucide-react';
import { PROGRESSION_MILESTONES, TIMELINE_STEPS } from '../../data/timeline';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';
import { SplitReveal } from '../ui/TextReveal';

gsap.registerPlugin(ScrollTrigger);

export const TimelineSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { reducedMotion } = useApp();
  const [activeIndex, setActiveIndex] = useState(0);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'stage-sra': true,
    'alternance-sra': true,
    'cpe-lyon': true,
  });

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (!reducedMotion) {
        gsap.fromTo(
          '.timeline-spine-fill',
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-entries-col',
              start: 'top 65%',
              end: 'bottom 75%',
              scrub: true,
            },
          }
        );
      }

      const cards = gsap.utils.toArray<HTMLElement>('.timeline-step-card');
      cards.forEach((card, idx) => {
        ScrollTrigger.create({
          trigger: card,
          start: 'top 58%',
          end: 'bottom 45%',
          onEnter: () => setActiveIndex(idx),
          onEnterBack: () => setActiveIndex(idx),
        });

        if (!reducedMotion) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 38 },
            {
              opacity: 1,
              y: 0,
              duration: 0.78,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 82%',
                once: true,
              },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  }, [reducedMotion]);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const activeStep = TIMELINE_STEPS[activeIndex] ?? TIMELINE_STEPS[0];

  return (
    <section
      id="parcours"
      ref={sectionRef}
      className="timeline-section"
      data-arch-label="section#parcours · StickyTimeline"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-kicker">04 · Parcours &amp; Expériences</span>
          <h2 className="section-display">
            <SplitReveal text="Progression" />{' '}
            <SplitReveal text="& montée en autonomie." delay={0.12} gradient />
          </h2>
        </div>

        {/* Trajectory Synthesis Banner (Stage -> Alternance -> Engineering) */}
        <div className="progression-strip">
          {PROGRESSION_MILESTONES.map((item, idx) => (
            <div key={item.phase} className="progression-strip-item">
              <span className="mono-label progression-step-num">
                PHASE 0{idx + 1} · {item.phase}
              </span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        {/* Main Split Layout: Sticky Monumental Date Left / Drawing Spine & Entries Right */}
        <div className="timeline-split-grid">
          <aside className="timeline-sticky-col" aria-live="polite">
            <div className="timeline-sticky-inner">
              <span className="mono-label">
                ÉTAPE {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(TIMELINE_STEPS.length).padStart(2, '0')}
              </span>

              <div className="sticky-year-window">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={activeStep.year}
                    className="sticky-monumental-year"
                    initial={{ y: '70%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={{ y: '-70%', opacity: 0 }}
                    transition={{ duration: 0.45, ease: MOTION_EASE.expoOut }}
                  >
                    {activeStep.year}
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="sticky-step-meta">
                <span className="category-chip">{activeStep.kind}</span>
                <p className="sticky-org">{activeStep.organization}</p>
                <p className="sticky-loc mono-label">
                  <MapPin size={12} /> {activeStep.location}
                </p>
              </div>

              <div className="sticky-step-rail" aria-hidden="true">
                {TIMELINE_STEPS.map((s, i) => (
                  <span
                    key={s.id}
                    className={`sticky-rail-seg ${i <= activeIndex ? 'is-lit' : ''}`}
                  />
                ))}
              </div>
            </div>
          </aside>

          <div className="timeline-entries-col">
            <div className="timeline-spine-track" aria-hidden="true">
              <div className="timeline-spine-fill" />
            </div>

            {TIMELINE_STEPS.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              const isExpanded = Boolean(expandedIds[step.id]);

              return (
                <article
                  key={step.id}
                  className={`timeline-step-card ${isCurrent ? 'is-current' : ''} ${
                    step.highlight ? 'is-highlight' : ''
                  }`}
                >
                  <span
                    className={`timeline-node-dot ${isCurrent ? 'is-active' : ''}`}
                    aria-hidden="true"
                  />

                  <div className="timeline-card-top">
                    <div className="timeline-card-badges">
                      <span className="mono-label timeline-period-badge">{step.period}</span>
                      <span className="category-chip">{step.kind}</span>
                    </div>
                    <span className="mono-label timeline-org-inline">{step.organization}</span>
                  </div>

                  <h3 className="timeline-card-title">{step.title}</h3>
                  <p className="timeline-card-headline">{step.headline}</p>

                  {step.progressionPhases && (
                    <div className="timeline-phases-row" aria-label="Étapes de progression">
                      {step.progressionPhases.map((phase, pIdx) => (
                        <span key={phase} className="phase-chip">
                          <small>{pIdx + 1}</small>
                          {phase}
                        </span>
                      ))}
                    </div>
                  )}

                  <button
                    type="button"
                    className="timeline-expand-btn"
                    onClick={() => toggleExpand(step.id)}
                    aria-expanded={isExpanded}
                  >
                    <span>
                      {isExpanded ? 'Masquer les missions & détails' : 'Afficher les missions & détails'}
                    </span>
                    <ChevronDown
                      size={16}
                      style={{
                        transform: isExpanded ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                      }}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.38, ease: MOTION_EASE.expoOut }}
                        style={{ overflow: 'hidden' }}
                      >
                        <ul className="timeline-details-list">
                          {step.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="timeline-tech-row">
                    {step.technologies.map((tech) => (
                      <span key={tech.name} className="tech-pill">
                        {tech.icon && <img src={tech.icon} alt="" aria-hidden="true" />}
                        <span>{tech.name}</span>
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

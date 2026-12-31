import React, { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Globe, LayoutGrid, RotateCcw } from 'lucide-react';
import {
  SKILL_CATEGORIES,
  SKILLS,
  type SkillCategoryId,
  type SkillItem,
} from '../../data/skills';
import { PROJECTS } from '../../data/projects';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';
import { SplitReveal } from '../ui/TextReveal';

const LazySkillsUniverse = lazy(() =>
  import('../../three/SkillsUniverse').then((mod) => ({ default: mod.SkillsUniverse }))
);

export const SkillsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { openProjectById } = useApp();

  const [mode, setMode] = useState<'universe' | 'structured'>('universe');
  const [selectedCategory, setSelectedCategory] = useState<SkillCategoryId | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<SkillCategoryId | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [shouldMount3D, setShouldMount3D] = useState(false);

  // Lazy-mount the secondary 3D Skills scene when the user scrolls near it
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldMount3D(true);
          io.disconnect();
        }
      },
      { rootMargin: '320px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const activeCategoryId = selectedCategory ?? hoveredCategory;
  const activeCategory = useMemo(
    () => SKILL_CATEGORIES.find((c) => c.id === activeCategoryId) ?? null,
    [activeCategoryId]
  );

  const visibleSkills = useMemo(() => {
    if (!activeCategoryId) return SKILLS.slice(0, 8);
    return SKILLS.filter((s) => s.category === activeCategoryId);
  }, [activeCategoryId]);

  const relatedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    return PROJECTS.filter((p) => selectedSkill.relatedProjectIds.includes(p.id));
  }, [selectedSkill]);

  const handleCategoryPick = (id: SkillCategoryId | null) => {
    setSelectedCategory(id);
    setSelectedSkill(null);
  };

  return (
    <section
      id="competences"
      ref={sectionRef}
      className="skills-section"
      data-arch-label="section#competences · SkillsUniverse3D"
    >
      <div className="container">
        <div className="skills-top-bar">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">03 · Architecture technique</span>
            <h2 className="section-display">
              <SplitReveal text="Écosystème" />{' '}
              <SplitReveal text="& compétences." delay={0.12} gradient />
            </h2>
          </div>

          <div className="view-mode-switch" role="group" aria-label="Mode d'affichage des compétences">
            <button
              type="button"
              className={`mode-btn ${mode === 'universe' ? 'is-active' : ''}`}
              onClick={() => setMode('universe')}
              aria-pressed={mode === 'universe'}
            >
              <Globe size={15} />
              <span>Univers 3D</span>
            </button>
            <button
              type="button"
              className={`mode-btn ${mode === 'structured' ? 'is-active' : ''}`}
              onClick={() => setMode('structured')}
              aria-pressed={mode === 'structured'}
            >
              <LayoutGrid size={15} />
              <span>Vue structurée</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {mode === 'universe' ? (
            <motion.div
              key="skills-3d"
              className="skills-universe-layout"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.expoOut }}
            >
              {/* Left / 3D Interactive Orbital Canvas */}
              <div
                className="skills-canvas-card"
                data-arch-label="<SkillsUniverse · 8 Orbital Domains />"
              >
                <div className="skills-canvas-hud-top">
                  <span className="mono-label">
                    NOYAU ARCHITECTURAL // {SKILL_CATEGORIES.length} DOMAINES · {SKILLS.length} COMPÉTENCES
                  </span>
                  {selectedCategory && (
                    <button
                      type="button"
                      className="skills-reset-btn"
                      onClick={() => handleCategoryPick(null)}
                    >
                      <RotateCcw size={13} />
                      <span>Vue globale</span>
                    </button>
                  )}
                </div>

                <div className="skills-canvas-stage">
                  {shouldMount3D ? (
                    <Suspense
                      fallback={
                        <div className="skills-loading-state mono-label">
                          Initialisation de l&apos;univers 3D...
                        </div>
                      }
                    >
                      <LazySkillsUniverse
                        selectedCategory={selectedCategory}
                        onSelectCategory={handleCategoryPick}
                        onHoverCategory={setHoveredCategory}
                      />
                    </Suspense>
                  ) : (
                    <div className="skills-loading-state mono-label">
                      Préparation de la scène 3D...
                    </div>
                  )}
                </div>

                {/* Bottom Orbital Category Dock */}
                <div className="skills-category-dock" role="tablist" aria-label="Domaines de compétences">
                  {SKILL_CATEGORIES.map((cat) => {
                    const active = selectedCategory === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`dock-cat-btn ${active ? 'is-active' : ''}`}
                        onClick={() => handleCategoryPick(active ? null : cat.id)}
                        onMouseEnter={() => setHoveredCategory(cat.id)}
                        onMouseLeave={() => setHoveredCategory(null)}
                      >
                        <span
                          className="dock-cat-dot"
                          style={{ backgroundColor: cat.color }}
                          aria-hidden="true"
                        />
                        <span>{cat.shortLabel}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right / Live Technical Inspector */}
              <aside className="skills-inspector" aria-live="polite">
                <div className="inspector-head">
                  <span className="mono-label">
                    {activeCategory ? activeCategory.code : '00 · VUE GLOBALE'}
                  </span>
                  <h3 className="inspector-title">
                    {activeCategory ? activeCategory.label : 'Sélectionnez un domaine'}
                  </h3>
                  <p className="inspector-desc">
                    {activeCategory
                      ? activeCategory.description
                      : "Faites pivoter l'architecture 3D ou choisissez un pôle ci-contre pour inspecter mes technologies et les projets associés."}
                  </p>
                </div>

                <div className="inspector-chips-grid">
                  {visibleSkills.map((skill) => {
                    const isPicked = selectedSkill?.id === skill.id;
                    return (
                      <button
                        key={skill.id}
                        type="button"
                        className={`inspector-skill-card ${isPicked ? 'is-selected' : ''}`}
                        onClick={() => setSelectedSkill(isPicked ? null : skill)}
                      >
                        <div className="inspector-skill-top">
                          {skill.icon ? (
                            <img src={skill.icon} alt="" aria-hidden="true" />
                          ) : (
                            <span className="skill-monogram-dot" aria-hidden="true">
                              {skill.name.slice(0, 2).toUpperCase()}
                            </span>
                          )}
                          <div>
                            <strong>{skill.name}</strong>
                            <span className="mono-label">{skill.tag}</span>
                          </div>
                        </div>
                        <p className="inspector-skill-summary">{skill.summary}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Associated Projects Panel when a skill with projects is clicked */}
                <AnimatePresence>
                  {selectedSkill && (
                    <motion.div
                      className="inspector-related-box"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="mono-label">
                        Projets associés à {selectedSkill.name}
                      </span>
                      {relatedProjects.length > 0 ? (
                        <div className="inspector-related-links">
                          {relatedProjects.map((proj) => (
                            <button
                              key={proj.id}
                              type="button"
                              className="related-project-chip"
                              onClick={() => openProjectById(proj.id)}
                            >
                              <span>{proj.shortTitle}</span>
                              <ArrowUpRight size={13} />
                            </button>
                          ))}
                        </div>
                      ) : (
                        <p className="inspector-related-note">
                          Compétence mobilisée en formation (IUT Lyon 1 / CPE Lyon) et dans mon
                          évolution vers l&apos;ingénierie systèmes, réseaux et cybersécurité.
                        </p>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </aside>
            </motion.div>
          ) : (
            /* Recruiter-friendly structured accessible list view */
            <motion.div
              key="skills-list"
              className="skills-structured-grid"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.expoOut }}
            >
              {SKILL_CATEGORIES.map((cat) => {
                const items = SKILLS.filter((s) => s.category === cat.id);
                return (
                  <div key={cat.id} className="structured-domain-card">
                    <div className="structured-domain-head">
                      <span className="mono-label" style={{ color: cat.color }}>
                        {cat.code}
                      </span>
                      <h3>{cat.label}</h3>
                      <p>{cat.description}</p>
                    </div>
                    <ul className="structured-skill-list">
                      {items.map((skill) => (
                        <li key={skill.id} className="structured-skill-item">
                          <div className="structured-skill-title">
                            {skill.icon ? (
                              <img src={skill.icon} alt="" aria-hidden="true" />
                            ) : (
                              <span
                                className="structured-skill-bullet"
                                style={{ backgroundColor: cat.color }}
                                aria-hidden="true"
                              />
                            )}
                            <strong>{skill.name}</strong>
                          </div>
                          <span className="mono-label">{skill.tag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

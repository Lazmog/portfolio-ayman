import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Layers,
  List,
  ExternalLink,
} from 'lucide-react';
import {
  PROJECTS,
  PROJECT_FILTERS,
  type ProjectFilter,
  type ProjectItem,
} from '../../data/projects';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';
import { DisplacementPlane } from '../../three/DisplacementPlane';
import { SplitReveal } from '../ui/TextReveal';
import { Magnetic } from '../ui/Magnetic';

export const ProjectsSection: React.FC = () => {
  const { openProjectById, setCursor, resetCursor, reducedMotion } = useApp();
  const [filter, setFilter] = useState<ProjectFilter>('Tous');
  const [viewMode, setViewMode] = useState<'immersive' | 'list'>('immersive');
  const [activeIndex, setActiveIndex] = useState(0);

  // Floating preview image in List mode
  const [hoveredProject, setHoveredProject] = useState<ProjectItem | null>(null);
  const [previewCoords, setPreviewCoords] = useState({ x: 0, y: 0 });
  const listContainerRef = useRef<HTMLDivElement>(null);

  // 3D interactive tilt on immersive device frame
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  // Touch swipe tracking on mobile
  const touchStartX = useRef<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (filter === 'Tous') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  // Clamp activeIndex whenever filter changes
  useEffect(() => {
    setActiveIndex(0);
  }, [filter]);

  const currentProject = filteredProjects[activeIndex] ?? filteredProjects[0];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleFrameMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    setTilt({ rx: -ny * 7, ry: nx * 9 });
  };

  const handleFrameLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    resetCursor();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const handleListMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!listContainerRef.current) return;
    const rect = listContainerRef.current.getBoundingClientRect();
    setPreviewCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(filteredProjects.length).padStart(2, '0');

  return (
    <section
      id="projets"
      className="projects-section"
      data-arch-label="section#projets · CinematicGallery"
      style={
        {
          '--project-ambient': currentProject?.ambientColor ?? '#395BFF',
        } as React.CSSProperties
      }
    >
      {/* Adaptive ambient color atmosphere */}
      <div className="projects-ambient-wash" aria-hidden="true" />

      <div className="container">
        {/* Header + Controls Row */}
        <div className="projects-top-row">
          <div className="section-header" style={{ marginBottom: 0 }}>
            <span className="section-kicker">02 · Réalisations sélectionnées</span>
            <h2 className="section-display">
              <SplitReveal text="Projets" />{' '}
              <SplitReveal text="& architectures." delay={0.12} gradient />
            </h2>
          </div>

          <div className="projects-controls-bar">
            {/* Category Filters */}
            <div className="projects-filter-group" role="tablist" aria-label="Filtrer les projets">
              {PROJECT_FILTERS.map((cat) => {
                const count =
                  cat === 'Tous'
                    ? PROJECTS.length
                    : PROJECTS.filter((p) => p.category === cat).length;
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`filter-pill ${active ? 'is-active' : ''}`}
                    onClick={() => setFilter(cat)}
                  >
                    {active && (
                      <motion.span
                        layoutId="projects-filter-pill"
                        className="filter-pill-bg"
                        transition={MOTION_EASE.springSnappy}
                      />
                    )}
                    <span className="filter-pill-text">
                      {cat} <small>{count}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Mode Switcher: Immersive vs List */}
            <div className="view-mode-switch" role="group" aria-label="Mode d'affichage des projets">
              <button
                type="button"
                className={`mode-btn ${viewMode === 'immersive' ? 'is-active' : ''}`}
                onClick={() => setViewMode('immersive')}
                aria-pressed={viewMode === 'immersive'}
              >
                <Layers size={15} />
                <span>Immersif</span>
              </button>
              <button
                type="button"
                className={`mode-btn ${viewMode === 'list' ? 'is-active' : ''}`}
                onClick={() => setViewMode('list')}
                aria-pressed={viewMode === 'list'}
              >
                <List size={15} />
                <span>Index</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mode Content Switch */}
        <AnimatePresence mode="wait">
          {viewMode === 'immersive' && currentProject ? (
            <motion.div
              key="immersive-stage"
              className="projects-immersive-stage"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: MOTION_EASE.expoOut }}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {/* Left / Monumental Odometer & Editorial Meta */}
              <div className="immersive-meta-col">
                <div className="immersive-counter-row">
                  <div className="odometer-wrap" aria-live="polite">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={formattedIndex}
                        className="odometer-current"
                        initial={{ y: '85%', opacity: 0 }}
                        animate={{ y: '0%', opacity: 1 }}
                        exit={{ y: '-85%', opacity: 0 }}
                        transition={{ duration: 0.48, ease: MOTION_EASE.expoOut }}
                      >
                        {formattedIndex}
                      </motion.span>
                    </AnimatePresence>
                    <span className="odometer-sep">/</span>
                    <span className="odometer-total">{formattedTotal}</span>
                  </div>

                  <div className="immersive-nav-arrows">
                    <button
                      type="button"
                      className="circle-nav-btn"
                      onClick={handlePrev}
                      aria-label="Projet précédent"
                    >
                      <ArrowLeft size={17} />
                    </button>
                    <button
                      type="button"
                      className="circle-nav-btn"
                      onClick={handleNext}
                      aria-label="Projet suivant"
                    >
                      <ArrowRight size={17} />
                    </button>
                  </div>
                </div>

                <div className="immersive-project-copy">
                  <div className="immersive-badges">
                    <span className="category-chip">{currentProject.category}</span>
                    <span className="mono-label">{currentProject.year}</span>
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProject.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.45, ease: MOTION_EASE.expoOut }}
                    >
                      <h3 className="immersive-project-title">{currentProject.title}</h3>
                      <p className="immersive-project-summary">{currentProject.summary}</p>

                      <div className="immersive-tech-row">
                        {currentProject.technologies.map((tech, idx) => (
                          <motion.span
                            key={tech.name}
                            className="tech-pill"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.06 * idx, duration: 0.35 }}
                          >
                            <img src={tech.icon} alt="" aria-hidden="true" />
                            <span>{tech.name}</span>
                          </motion.span>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="immersive-actions">
                    <Magnetic cursorVariant="project" cursorLabel="Ouvrir">
                      <button
                        type="button"
                        className="btn-primary-architect"
                        onClick={() => openProjectById(currentProject.id)}
                      >
                        <span className="btn-fill" aria-hidden="true" />
                        <span className="btn-label">Explorer la fiche complète</span>
                        <ArrowUpRight size={17} className="btn-arrow" />
                      </button>
                    </Magnetic>

                    {currentProject.site && (
                      <a
                        href={currentProject.site}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary-architect"
                      >
                        <ExternalLink size={15} />
                        <span>Site live</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Quick Scrub Progress Dots */}
                <div className="immersive-rail" aria-label="Sélection directe du projet">
                  {filteredProjects.map((proj, idx) => (
                    <button
                      key={proj.id}
                      type="button"
                      className={`rail-tick ${idx === activeIndex ? 'is-active' : ''}`}
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Afficher ${proj.title}`}
                      title={proj.shortTitle}
                    />
                  ))}
                </div>
              </div>

              {/* Right / 3D Tilted Studio Screen with Custom WebGL GLSL Displacement Shader */}
              <div
                className="immersive-visual-col"
                data-arch-label="<DisplacementPlane · GLSL Shader />"
              >
                <div
                  className="device-mockup-stage"
                  onMouseMove={handleFrameMove}
                  onMouseEnter={() => setCursor({ variant: 'project', label: 'Ouvrir' })}
                  onMouseLeave={handleFrameLeave}
                  onClick={() => openProjectById(currentProject.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Ouvrir la fiche détaillée de ${currentProject.title}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      openProjectById(currentProject.id);
                    }
                  }}
                  style={{
                    transform: `perspective(1200px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  <div className="device-bezel-top">
                    <div className="bezel-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="bezel-url mono-label">
                      {currentProject.deviceStyle === 'enterprise'
                        ? 'ERP // SAGE X3 PRODUCTION'
                        : currentProject.site
                          ? currentProject.site.replace(/^https?:\/\//, '').replace(/\/$/, '')
                          : `portfolio.ayman/${currentProject.slug}`}
                    </span>
                    <span className="bezel-count mono-label">
                      {currentProject.images.length} CAPTURE{currentProject.images.length > 1 ? 'S' : ''}
                    </span>
                  </div>

                  <div className="device-viewport">
                    <DisplacementPlane
                      imageSrc={currentProject.coverImage}
                      alt={currentProject.title}
                      className="device-shader-canvas"
                    />
                    <div className="device-glass-sheen" aria-hidden="true" />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="list-stage"
              ref={listContainerRef}
              className="projects-list-stage"
              onMouseMove={handleListMouseMove}
              onMouseLeave={() => {
                setHoveredProject(null);
                resetCursor();
              }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease: MOTION_EASE.expoOut }}
            >
              {/* Floating inertial preview following cursor on desktop */}
              <AnimatePresence>
                {hoveredProject && (
                  <motion.div
                    className="list-floating-preview"
                    initial={{ opacity: 0, scale: 0.88 }}
                    animate={{
                      opacity: 1,
                      scale: 1,
                      x: previewCoords.x + 28,
                      y: previewCoords.y - 105,
                    }}
                    exit={{ opacity: 0, scale: 0.88 }}
                    transition={{
                      x: { type: 'spring', stiffness: 260, damping: 28 },
                      y: { type: 'spring', stiffness: 260, damping: 28 },
                      opacity: { duration: 0.2 },
                    }}
                    aria-hidden="true"
                  >
                    <img src={hoveredProject.coverImage} alt="" />
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="projects-index-header mono-label">
                <span>N°</span>
                <span>Projet</span>
                <span>Catégorie</span>
                <span>Stack</span>
                <span style={{ textAlign: 'right' }}>Année</span>
              </div>

              <div className="projects-index-rows">
                {filteredProjects.map((project, idx) => (
                  <motion.button
                    key={project.id}
                    layout
                    type="button"
                    className="project-index-row"
                    onMouseEnter={() => {
                      setHoveredProject(project);
                      setCursor({ variant: 'project', label: 'Ouvrir' });
                    }}
                    onClick={() => openProjectById(project.id)}
                  >
                    <span className="row-num mono-label">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="row-title">{project.title}</span>
                    <span className="row-cat">
                      <span className="category-chip">{project.category}</span>
                    </span>
                    <span className="row-stack mono-label">
                      {project.technologies.map((t) => t.name).join(' · ')}
                    </span>
                    <span className="row-year mono-label">
                      {project.year} <ArrowUpRight size={15} className="row-arrow" />
                    </span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

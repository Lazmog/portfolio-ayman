import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Globe,
  X,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { PROJECTS } from '../../data/projects';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';

export const ProjectDetailModal: React.FC = () => {
  const { selectedProjectId, setSelectedProjectId } = useApp();
  const [galleryIndex, setGalleryIndex] = useState(0);

  const projectIndex = PROJECTS.findIndex((p) => p.id === selectedProjectId);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
  const nextProject =
    projectIndex >= 0 ? PROJECTS[(projectIndex + 1) % PROJECTS.length] : null;

  useEffect(() => {
    setGalleryIndex(0);
  }, [selectedProjectId]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProjectId(null);
      else if (e.key === 'ArrowRight') {
        setGalleryIndex((prev) => (prev + 1) % project.images.length);
      } else if (e.key === 'ArrowLeft') {
        setGalleryIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, setSelectedProjectId]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="project-detail-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={() => setSelectedProjectId(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-detail-title"
        >
          <motion.article
            className="project-detail-sheet"
            initial={{ opacity: 0, y: 50, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 36, scale: 0.97 }}
            transition={{ duration: 0.52, ease: MOTION_EASE.expoOut }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            {/* Top Sticky Sheet Bar */}
            <div className="sheet-topbar">
              <div className="sheet-topbar-meta">
                <span className="category-chip">{project.category}</span>
                <span className="mono-label">{project.year}</span>
              </div>
              <button
                type="button"
                className="sheet-close-btn"
                onClick={() => setSelectedProjectId(null)}
                aria-label="Fermer la fiche projet"
              >
                <span>Fermer</span>
                <X size={18} />
              </button>
            </div>

            {/* Expanding Cover Header */}
            <div className="sheet-hero">
              <motion.div
                className="sheet-cover-wrap"
                initial={{ clipPath: 'inset(10% 4% 10% 4% round 18px)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0% round 16px)' }}
                transition={{ duration: 0.65, ease: MOTION_EASE.expoOut }}
              >
                <img
                  src={project.images[galleryIndex] ?? project.coverImage}
                  alt={`${project.title} — vue ${galleryIndex + 1}`}
                  className="sheet-cover-img"
                />

                {project.images.length > 1 && (
                  <div className="sheet-gallery-controls">
                    <button
                      type="button"
                      className="sheet-gal-btn"
                      onClick={() =>
                        setGalleryIndex(
                          (prev) => (prev - 1 + project.images.length) % project.images.length
                        )
                      }
                      aria-label="Image précédente"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <span className="mono-label sheet-gal-counter">
                      {String(galleryIndex + 1).padStart(2, '0')} /{' '}
                      {String(project.images.length).padStart(2, '0')}
                    </span>
                    <button
                      type="button"
                      className="sheet-gal-btn"
                      onClick={() =>
                        setGalleryIndex((prev) => (prev + 1) % project.images.length)
                      }
                      aria-label="Image suivante"
                    >
                      <ChevronRight size={18} />
                    </button>
                  </div>
                )}
              </motion.div>

              {project.images.length > 1 && (
                <div className="sheet-thumbnails" role="list" aria-label="Miniatures de la galerie">
                  {project.images.map((img, i) => (
                    <button
                      key={`${project.id}-thumb-${i}`}
                      type="button"
                      className={`sheet-thumb ${i === galleryIndex ? 'is-active' : ''}`}
                      onClick={() => setGalleryIndex(i)}
                      aria-label={`Afficher capture ${i + 1}`}
                    >
                      <img src={img} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              )}

              <div className="sheet-title-row">
                <div>
                  <h2 id="project-detail-title" className="sheet-title">
                    {project.title}
                  </h2>
                  <p className="sheet-lead">{project.description}</p>
                </div>

                <div className="sheet-external-actions">
                  {project.site && (
                    <a
                      href={project.site}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary-architect"
                    >
                      <span className="btn-fill" aria-hidden="true" />
                      <Globe size={16} className="btn-arrow" />
                      <span className="btn-label">Voir le site</span>
                    </a>
                  )}
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary-architect"
                    >
                      <FaGithub size={16} />
                      <span>Code source GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Structured Case Study Grid */}
            <div className="sheet-case-grid">
              <div className="sheet-case-block">
                <span className="mono-label">01 · Contexte</span>
                <p>{project.context}</p>
              </div>
              <div className="sheet-case-block">
                <span className="mono-label">02 · Problématique</span>
                <p>{project.challenge}</p>
              </div>
              <div className="sheet-case-block">
                <span className="mono-label">03 · Mon rôle</span>
                <p>{project.role}</p>
              </div>
              <div className="sheet-case-block">
                <span className="mono-label">04 · Technologies</span>
                <div className="sheet-tech-pills">
                  {project.technologies.map((tech) => (
                    <span key={tech.name} className="tech-pill">
                      <img src={tech.icon} alt="" aria-hidden="true" />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="sheet-two-col">
              <div className="sheet-list-card">
                <span className="mono-label">Objectifs &amp; Fonctionnalités</span>
                <ul>
                  {project.objectives.map((o) => (
                    <li key={o}>{o}</li>
                  ))}
                  {project.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <div className="sheet-list-card">
                <span className="mono-label">Défis, Solutions &amp; Résultats</span>
                <div className="sheet-dsr">
                  <div>
                    <strong>Difficultés rencontrées</strong>
                    <p>{project.difficulties}</p>
                  </div>
                  <div>
                    <strong>Solutions apportées</strong>
                    <p>{project.solutions}</p>
                  </div>
                  <div>
                    <strong>Résultats</strong>
                    <p>{project.results}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* BUT Informatique Competencies & AC */}
            {project.competencesAC.length > 0 && (
              <div className="sheet-ac-section">
                <span className="mono-label">Compétences &amp; Apprentissages Critiques (BUT Informatique)</span>
                <div className="sheet-ac-grid">
                  {project.competencesAC.map((item, idx) => (
                    <div key={`${item.ac}-${idx}`} className="sheet-ac-item">
                      <strong>{item.competence}</strong>
                      <span>{item.ac}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Next Project Navigation Footer */}
            {nextProject && (
              <div className="sheet-footer-next">
                <button
                  type="button"
                  className="sheet-back-btn"
                  onClick={() => setSelectedProjectId(null)}
                >
                  <ArrowLeft size={16} />
                  <span>Retour à la galerie</span>
                </button>

                <button
                  type="button"
                  className="sheet-next-btn"
                  onClick={() => setSelectedProjectId(nextProject.id)}
                >
                  <div>
                    <span className="mono-label">Projet suivant</span>
                    <strong>{nextProject.title}</strong>
                  </div>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

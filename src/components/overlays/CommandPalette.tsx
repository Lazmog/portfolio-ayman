import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Compass,
  Copy,
  Download,
  ExternalLink,
  FolderGit2,
  Hash,
  Moon,
  Play,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react';
import { NAV_SECTIONS, MOTION_EASE } from '../../config/motion';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { useApp } from '../../context/AppContext';

interface CommandItem {
  id: string;
  group: 'Navigation' | 'Projets' | 'Actions';
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC = () => {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    scrollToSection,
    openProjectById,
    theme,
    toggleTheme,
    architectMode,
    toggleArchitectMode,
    reducedMotion,
    toggleReducedMotion,
    setTerminalOpen,
    replayIntro,
    showToast,
  } = useApp();

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [commandPaletteOpen]);

  const commands = useMemo<CommandItem[]>(() => {
    const close = () => setCommandPaletteOpen(false);

    const navItems: CommandItem[] = NAV_SECTIONS.map((s) => ({
      id: `nav-${s.id}`,
      group: 'Navigation',
      label: `Aller à ${s.label}`,
      hint: `#${s.id}`,
      icon: <Hash size={15} />,
      run: () => {
        close();
        scrollToSection(s.id);
      },
    }));

    const projectItems: CommandItem[] = PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      group: 'Projets',
      label: p.title,
      hint: p.category,
      icon: <FolderGit2 size={15} />,
      run: () => {
        close();
        openProjectById(p.id);
      },
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'act-terminal',
        group: 'Actions',
        label: 'Ouvrir le terminal interactif',
        hint: 'Shell simulé',
        icon: <Terminal size={15} />,
        run: () => {
          close();
          setTerminalOpen(true);
        },
      },
      {
        id: 'act-architect',
        group: 'Actions',
        label: architectMode ? 'Désactiver le Mode Architecte' : 'Activer le Mode Architecte',
        hint: 'Wireframe & Grille',
        icon: <Compass size={15} />,
        run: () => {
          close();
          toggleArchitectMode();
        },
      },
      {
        id: 'act-theme',
        group: 'Actions',
        label: theme === 'dark' ? 'Passer au thème clair' : 'Passer au thème sombre',
        hint: theme === 'dark' ? 'Light' : 'Dark',
        icon: theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />,
        run: () => {
          close();
          toggleTheme();
        },
      },
      {
        id: 'act-motion',
        group: 'Actions',
        label: reducedMotion ? 'Réactiver toutes les animations' : 'Réduire les animations',
        hint: 'Accessibilité',
        icon: <Sparkles size={15} />,
        run: () => {
          close();
          toggleReducedMotion();
        },
      },
      {
        id: 'act-intro',
        group: 'Actions',
        label: "Rejouer l'assemblage 3D d'introduction",
        hint: 'Monogramme AH',
        icon: <Play size={15} />,
        run: () => {
          close();
          replayIntro();
        },
      },
      {
        id: 'act-email',
        group: 'Actions',
        label: "Copier l'adresse e-mail",
        hint: PROFILE.email,
        icon: <Copy size={15} />,
        run: async () => {
          close();
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            showToast('Adresse e-mail copiée');
          } catch {
            showToast(PROFILE.email);
          }
        },
      },
      {
        id: 'act-cv',
        group: 'Actions',
        label: 'Télécharger mon CV (PDF)',
        hint: 'AymanCV.pdf',
        icon: <Download size={15} />,
        run: () => {
          close();
          const a = document.createElement('a');
          a.href = PROFILE.cvUrl;
          a.download = PROFILE.cvFilename;
          a.click();
        },
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Ouvrir GitHub',
        hint: 'github.com/Lazmog',
        icon: <ExternalLink size={15} />,
        run: () => {
          close();
          window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Ouvrir LinkedIn',
        hint: 'Ayman HMIMDI',
        icon: <ExternalLink size={15} />,
        run: () => {
          close();
          window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...actionItems, ...navItems, ...projectItems];
  }, [
    architectMode,
    openProjectById,
    reducedMotion,
    replayIntro,
    scrollToSection,
    setCommandPaletteOpen,
    setTerminalOpen,
    showToast,
    theme,
    toggleArchitectMode,
    toggleReducedMotion,
    toggleTheme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      e.preventDefault();
      filtered[selectedIdx].run();
    }
  };

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          className="overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={() => setCommandPaletteOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Palette de commandes"
        >
          <motion.div
            className="cmd-palette"
            initial={{ opacity: 0, y: -16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.3, ease: MOTION_EASE.expoOut }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
            data-lenis-prevent
          >
            <div className="cmd-search-bar">
              <Search size={16} className="cmd-search-icon" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher un projet, une section ou une commande..."
                aria-label="Rechercher une commande"
              />
              <button
                type="button"
                className="cmd-close"
                onClick={() => setCommandPaletteOpen(false)}
                aria-label="Fermer la palette"
              >
                <X size={16} />
              </button>
            </div>

            <div className="cmd-results">
              {filtered.length === 0 ? (
                <p className="cmd-empty mono-label">Aucun résultat pour « {query} »</p>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`cmd-row ${idx === selectedIdx ? 'is-selected' : ''}`}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={item.run}
                  >
                    <span className="cmd-row-left">
                      <span className="cmd-row-icon">{item.icon}</span>
                      <span className="cmd-row-label">{item.label}</span>
                    </span>
                    <span className="cmd-row-right mono-label">
                      <span className="cmd-group-tag">{item.group}</span>
                      <span>{item.hint}</span>
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="cmd-footer mono-label">
              <span>↑↓ Naviguer</span>
              <span>↵ Exécuter</span>
              <span>ESC Fermer</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

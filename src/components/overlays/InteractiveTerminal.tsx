import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { SKILL_CATEGORIES, SKILLS } from '../../data/skills';
import { TIMELINE_STEPS } from '../../data/timeline';
import { MOTION_EASE } from '../../config/motion';
import { useApp } from '../../context/AppContext';

interface TermLine {
  id: number;
  kind: 'input' | 'output' | 'accent' | 'error';
  text: string;
}

const SUGGESTIONS = ['help', 'whoami', 'skills', 'projects', 'experience', 'education', 'contact', 'theme'];

export const InteractiveTerminal: React.FC = () => {
  const {
    terminalOpen,
    setTerminalOpen,
    theme,
    toggleTheme,
    toggleArchitectMode,
  } = useApp();

  const [lines, setLines] = useState<TermLine[]>([
    { id: 1, kind: 'accent', text: 'AH-SHELL v3.0 — Console simulée (données publiques uniquement)' },
    { id: 2, kind: 'output', text: "Tapez 'help' pour afficher les commandes disponibles." },
  ]);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const idCounter = useRef(10);

  useEffect(() => {
    if (terminalOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [terminalOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  const pushLines = (entries: Array<{ kind: TermLine['kind']; text: string }>) => {
    setLines((prev) => [
      ...prev,
      ...entries.map((e) => ({ id: ++idCounter.current, ...e })),
    ]);
  };

  const execute = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    setHistory((prev) => [cmd, ...prev]);
    setHistoryIdx(-1);
    pushLines([{ kind: 'input', text: `ayman@lyon:~$ ${raw.trim()}` }]);

    switch (cmd) {
      case 'help':
        pushLines([
          { kind: 'accent', text: 'Commandes disponibles :' },
          { kind: 'output', text: '  whoami      — Identité et positionnement actuel' },
          { kind: 'output', text: '  skills      — Domaines techniques & technologies' },
          { kind: 'output', text: '  projects    — Liste des 9 projets du portfolio' },
          { kind: 'output', text: '  experience  — Stage & alternance chez SRA Informatique' },
          { kind: 'output', text: '  education   — Parcours académique (STI2D, BUT, CPE Lyon)' },
          { kind: 'output', text: '  contact     — Coordonnées publiques & CV' },
          { kind: 'output', text: '  github      — Ouvrir github.com/Lazmog' },
          { kind: 'output', text: '  linkedin    — Ouvrir LinkedIn' },
          { kind: 'output', text: '  theme       — Basculer entre thème sombre et clair' },
          { kind: 'output', text: '  architect   — Activer/désactiver le Mode Architecte' },
          { kind: 'output', text: '  clear       — Effacer l’écran' },
          { kind: 'output', text: '  exit        — Fermer le terminal' },
        ]);
        break;

      case 'whoami':
        pushLines([
          { kind: 'accent', text: `${PROFILE.fullName} — ${PROFILE.location}` },
          { kind: 'output', text: `${PROFILE.roleHeadline} (${PROFILE.schoolCurrent})` },
          { kind: 'output', text: `Entreprise : ${PROFILE.company}` },
          { kind: 'output', text: `Domaines : ${PROFILE.domains.join(' · ')}` },
        ]);
        break;

      case 'skills':
        pushLines(
          SKILL_CATEGORIES.map((cat) => ({
            kind: 'output' as const,
            text: `[${cat.label}] ${SKILLS.filter((s) => s.category === cat.id)
              .map((s) => s.name)
              .join(', ')}`,
          }))
        );
        break;

      case 'projects':
        pushLines(
          PROJECTS.map((p, idx) => ({
            kind: 'output' as const,
            text: `${String(idx + 1).padStart(2, '0')}. ${p.title} [${p.category} · ${p.year}]`,
          }))
        );
        break;

      case 'experience':
        pushLines(
          TIMELINE_STEPS.filter((s) => s.kind === 'Stage' || s.kind === 'Alternance').flatMap(
            (s) => [
              { kind: 'accent' as const, text: `${s.period} — ${s.title} (${s.organization})` },
              { kind: 'output' as const, text: `  ${s.headline}` },
            ]
          )
        );
        break;

      case 'education':
        pushLines(
          TIMELINE_STEPS.filter((s) => s.kind === 'Formation').map((s) => ({
            kind: 'output' as const,
            text: `${s.period} — ${s.title} · ${s.organization}`,
          }))
        );
        break;

      case 'contact':
        pushLines([
          { kind: 'accent', text: 'Canaux directs :' },
          { kind: 'output', text: `  Email    : ${PROFILE.email}` },
          { kind: 'output', text: `  GitHub   : ${PROFILE.github}` },
          { kind: 'output', text: `  LinkedIn : ${PROFILE.linkedin}` },
          { kind: 'output', text: `  CV       : ${PROFILE.cvUrl}` },
        ]);
        break;

      case 'github':
        window.open(PROFILE.github, '_blank', 'noopener,noreferrer');
        pushLines([{ kind: 'output', text: `Ouverture de ${PROFILE.github}...` }]);
        break;

      case 'linkedin':
        window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer');
        pushLines([{ kind: 'output', text: `Ouverture de ${PROFILE.linkedin}...` }]);
        break;

      case 'theme':
        toggleTheme();
        pushLines([
          {
            kind: 'output',
            text: `Thème basculé vers : ${theme === 'dark' ? 'clair' : 'sombre'}.`,
          },
        ]);
        break;

      case 'architect':
        toggleArchitectMode();
        pushLines([{ kind: 'output', text: 'Bascule du Mode Architecte effectuée.' }]);
        break;

      case 'clear':
        setLines([]);
        break;

      case 'exit':
        setTerminalOpen(false);
        break;

      default:
        pushLines([
          {
            kind: 'error',
            text: `Commande inconnue : '${cmd}'. Tapez 'help' pour voir les commandes supportées.`,
          },
        ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    execute(input);
    setInput('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && history.length > 0) {
      e.preventDefault();
      const next = Math.min(history.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInput(history[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInput(history[next]);
      }
    }
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <motion.div
          className="overlay-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setTerminalOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Terminal interactif du portfolio"
        >
          <motion.div
            className="terminal-window"
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.34, ease: MOTION_EASE.expoOut }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
          >
            <div className="terminal-header">
              <div className="terminal-title">
                <TerminalIcon size={14} />
                <span>ayman@lyon: ~/portfolio — shell simulé</span>
              </div>
              <button
                type="button"
                className="cmd-close"
                onClick={() => setTerminalOpen(false)}
                aria-label="Fermer le terminal"
              >
                <X size={16} />
              </button>
            </div>

            <div ref={bodyRef} className="terminal-body">
              {lines.map((line) => (
                <div key={line.id} className={`term-line term-line--${line.kind}`}>
                  {line.text}
                </div>
              ))}
            </div>

            <div className="terminal-quick-cmds">
              {SUGGESTIONS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="term-chip"
                  onClick={() => execute(cmd)}
                >
                  {cmd}
                </button>
              ))}
            </div>

            <form className="terminal-input-bar" onSubmit={handleSubmit}>
              <span className="term-prompt">ayman@lyon:~$</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Saisissez une commande (ex: whoami, skills, projects)..."
                aria-label="Entrée de commande terminal"
                autoComplete="off"
                spellCheck={false}
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { INTRO_TIMING, type SectionId } from '../config/motion';

export type ThemeMode = 'dark' | 'light';

export interface CursorState {
  variant: 'default' | 'pointer' | 'project' | 'drag' | 'hidden';
  label: string;
}

export interface SharedSceneState {
  /** 0..1 intro assembly progress */
  introProgress: number;
  /** 0..1 hero-to-about scroll disassembly progress */
  heroExitProgress: number;
  /** 0..1 contact footer reassembly progress */
  contactEnterProgress: number;
  /** normalized scroll progress 0..1 */
  scrollProgress: number;
  /** scroll velocity px/frame */
  scrollVelocity: number;
}

interface AppContextValue {
  theme: ThemeMode;
  toggleTheme: (origin?: { x: number; y: number }) => void;
  setTheme: (next: ThemeMode, origin?: { x: number; y: number }) => void;
  architectMode: boolean;
  toggleArchitectMode: () => void;
  reducedMotion: boolean;
  toggleReducedMotion: () => void;
  introDone: boolean;
  finishIntro: () => void;
  replayIntro: () => void;
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: React.Dispatch<React.SetStateAction<boolean>>;
  terminalOpen: boolean;
  setTerminalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeSection: SectionId;
  setActiveSection: (id: SectionId) => void;
  cursor: CursorState;
  setCursor: (next: Partial<CursorState>) => void;
  resetCursor: () => void;
  sceneStateRef: React.MutableRefObject<SharedSceneState>;
  scrollToSection: (id: string) => void;
  openProjectById: (id: number) => void;
  selectedProjectId: number | null;
  setSelectedProjectId: (id: number | null) => void;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const THEME_KEY = 'ah_theme_v3';
const REDUCED_MOTION_KEY = 'ah_reduced_motion_v3';

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(REDUCED_MOTION_KEY);
      if (saved === 'true') return true;
      if (saved === 'false') return false;
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  const [architectMode, setArchitectMode] = useState(false);

  const [introDone, setIntroDone] = useState<boolean>(() => {
    try {
      if (sessionStorage.getItem(INTRO_TIMING.storageKey) === '1') return true;
    } catch {
      // ignore
    }
    if (typeof window !== 'undefined' && window.matchMedia) {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
    }
    return false;
  });

  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>('accueil');
  const [selectedProjectId, setSelectedProjectId] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [cursor, setCursorState] = useState<CursorState>({
    variant: 'default',
    label: '',
  });

  const sceneStateRef = useRef<SharedSceneState>({
    introProgress: introDone ? 1 : 0,
    heroExitProgress: 0,
    contactEnterProgress: 0,
    scrollProgress: 0,
    scrollVelocity: 0,
  });

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  // Apply theme attribute & meta theme-color
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', theme === 'dark' ? '#08090C' : '#F5F5F3');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  // Apply reduced motion attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-reduced-motion', String(reducedMotion));
    try {
      localStorage.setItem(REDUCED_MOTION_KEY, String(reducedMotion));
    } catch {
      // ignore
    }
  }, [reducedMotion]);

  // Apply architect mode attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-architect', String(architectMode));
  }, [architectMode]);

  const applyThemeWithCircularReveal = useCallback(
    (next: ThemeMode, origin?: { x: number; y: number }) => {
      if (next === theme) return;
      const x = origin?.x ?? window.innerWidth / 2;
      const y = origin?.y ?? window.innerHeight / 2;
      const maxRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };

      if (!reducedMotion && typeof doc.startViewTransition === 'function') {
        const transition = doc.startViewTransition(() => {
          document.documentElement.setAttribute('data-theme', next);
          setThemeState(next);
        });
        transition.ready
          .then(() => {
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${x}px ${y}px)`,
                  `circle(${maxRadius}px at ${x}px ${y}px)`,
                ],
              },
              {
                duration: 620,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)',
              }
            );
          })
          .catch(() => {
            // fallback already applied
          });
        return;
      }

      // Fallback circular wave overlay when View Transitions API is unavailable
      if (!reducedMotion) {
        const wave = document.createElement('div');
        wave.style.cssText = `
          position: fixed;
          inset: 0;
          z-index: 9999;
          pointer-events: none;
          background: ${next === 'dark' ? '#08090C' : '#F5F5F3'};
          clip-path: circle(0px at ${x}px ${y}px);
          transition: clip-path 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease;
        `;
        document.body.appendChild(wave);
        requestAnimationFrame(() => {
          wave.style.clipPath = `circle(${maxRadius}px at ${x}px ${y}px)`;
        });
        window.setTimeout(() => {
          setThemeState(next);
          wave.style.opacity = '0';
          window.setTimeout(() => wave.remove(), 260);
        }, 320);
      } else {
        setThemeState(next);
      }
    },
    [theme, reducedMotion]
  );

  const toggleTheme = useCallback(
    (origin?: { x: number; y: number }) => {
      applyThemeWithCircularReveal(theme === 'dark' ? 'light' : 'dark', origin);
    },
    [theme, applyThemeWithCircularReveal]
  );

  const setTheme = useCallback(
    (next: ThemeMode, origin?: { x: number; y: number }) => {
      applyThemeWithCircularReveal(next, origin);
    },
    [applyThemeWithCircularReveal]
  );

  const toggleArchitectMode = useCallback(() => {
    setArchitectMode((prev) => {
      const next = !prev;
      showToast(next ? 'Mode Architecte activé — Wireframe & Grille' : 'Mode Architecte désactivé');
      return next;
    });
  }, [showToast]);

  const toggleReducedMotion = useCallback(() => {
    setReducedMotion((prev) => {
      const next = !prev;
      showToast(next ? 'Animations réduites activées' : 'Animations complètes réactivées');
      return next;
    });
  }, [showToast]);

  const finishIntro = useCallback(() => {
    sceneStateRef.current.introProgress = 1;
    setIntroDone(true);
    try {
      sessionStorage.setItem(INTRO_TIMING.storageKey, '1');
    } catch {
      // ignore
    }
  }, []);

  const replayIntro = useCallback(() => {
    if (reducedMotion) {
      showToast('Désactivez la réduction des animations pour rejouer l’introduction');
      return;
    }
    sceneStateRef.current.introProgress = 0;
    window.scrollTo({ top: 0 });
    setIntroDone(false);
  }, [reducedMotion, showToast]);

  const setCursor = useCallback((next: Partial<CursorState>) => {
    setCursorState((prev) => ({ ...prev, ...next }));
  }, []);

  const resetCursor = useCallback(() => {
    setCursorState({ variant: 'default', label: '' });
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } })
      .__lenis;
    if (lenis) {
      lenis.scrollTo(el, { offset: 0, duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const openProjectById = useCallback(
    (id: number) => {
      setSelectedProjectId(id);
    },
    []
  );

  // Global keyboard shortcuts: Ctrl/Cmd + K for Command Palette, Shift+A for Architect Mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen(false);
        setCommandPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandPaletteOpen(false);
        setTerminalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      theme,
      toggleTheme,
      setTheme,
      architectMode,
      toggleArchitectMode,
      reducedMotion,
      toggleReducedMotion,
      introDone,
      finishIntro,
      replayIntro,
      commandPaletteOpen,
      setCommandPaletteOpen,
      terminalOpen,
      setTerminalOpen,
      activeSection,
      setActiveSection,
      cursor,
      setCursor,
      resetCursor,
      sceneStateRef,
      scrollToSection,
      openProjectById,
      selectedProjectId,
      setSelectedProjectId,
      toast,
      showToast,
    }),
    [
      theme,
      toggleTheme,
      setTheme,
      architectMode,
      toggleArchitectMode,
      reducedMotion,
      toggleReducedMotion,
      introDone,
      finishIntro,
      replayIntro,
      commandPaletteOpen,
      terminalOpen,
      activeSection,
      cursor,
      setCursor,
      resetCursor,
      scrollToSection,
      openProjectById,
      selectedProjectId,
      toast,
      showToast,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}

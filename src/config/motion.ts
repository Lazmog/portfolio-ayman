export const MOTION_EASE = {
  expoOut: [0.16, 1, 0.3, 1] as const,
  architect: [0.22, 1, 0.36, 1] as const,
  cinematic: [0.65, 0, 0.35, 1] as const,
  springGentle: { type: 'spring' as const, stiffness: 180, damping: 24, mass: 0.8 },
  springSnappy: { type: 'spring' as const, stiffness: 320, damping: 28, mass: 0.6 },
};

export const INTRO_TIMING = {
  totalMs: 2150,
  revealUiAtMs: 1650,
  storageKey: 'ah_portfolio_intro_seen_v3',
};

export const NAV_SECTIONS = [
  { id: 'accueil', label: 'Accueil', index: '00' },
  { id: 'apropos', label: 'À propos', index: '01' },
  { id: 'projets', label: 'Projets', index: '02' },
  { id: 'competences', label: 'Compétences', index: '03' },
  { id: 'parcours', label: 'Parcours', index: '04' },
  { id: 'contact', label: 'Contact', index: '05' },
] as const;

export type SectionId = (typeof NAV_SECTIONS)[number]['id'];

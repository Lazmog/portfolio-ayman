import sagex3 from '../assets/technos/sagex3.png';
import l4g from '../assets/technos/l4g.png';

export interface TimelineStep {
  id: string;
  year: string;
  period: string;
  kind: 'Formation' | 'Stage' | 'Alternance' | 'Évolution';
  title: string;
  organization: string;
  location: string;
  headline: string;
  progressionPhases?: string[];
  details: string[];
  technologies: { name: string; icon?: string }[];
  highlight?: boolean;
}

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    id: 'bac-sti2d',
    year: '2023',
    period: '2023',
    kind: 'Formation',
    title: 'Baccalauréat Technologique STI2D — Spécialité SIN',
    organization: 'Lycée Marcel Sembat',
    location: 'Vénissieux / Lyon',
    headline:
      "Premières fondations en Systèmes d'Information et Numérique, électronique logique et architecture matérielle.",
    details: [
      'Spécialité Systèmes d’Information et Numérique (SIN)',
      'Premiers projets mêlant programmation, logique numérique et réseaux',
      'Obtention du baccalauréat avec mention Assez Bien',
    ],
    technologies: [{ name: 'SIN' }, { name: 'Réseaux' }, { name: 'Algorithmique' }],
  },
  {
    id: 'but-informatique',
    year: '2023–26',
    period: '2023 – 2026',
    kind: 'Formation',
    title: "BUT Informatique — Parcours Réalisation d'Applications",
    organization: 'IUT Lyon 1 · Université Claude Bernard',
    location: 'Villeurbanne / Lyon',
    headline:
      'Formation professionnalisante complète couvrant le développement Full Stack, les bases de données, les systèmes et la conduite de projets.',
    details: [
      "Conception, développement et validation d'applications web et logicielles",
      'Modélisation relationnelle et graphe (MySQL, PostgreSQL, Neo4J, SQL / PL-SQL)',
      'Bases systèmes & réseaux : Linux, Windows, TCP/IP, routage, VLAN, services réseau et sécurité',
      'Projets universitaires en équipe (Déplacement Doux, Tenshi Scrolls, Quiz Grinding)',
    ],
    technologies: [
      { name: 'React' },
      { name: 'Java / SpringBoot' },
      { name: 'PHP / Symfony' },
      { name: 'Python / C' },
      { name: 'SQL' },
    ],
  },
  {
    id: 'stage-sra',
    year: '2025',
    period: '2025 · 12 semaines',
    kind: 'Stage',
    title: 'Stage BUT2 — Développeur ERP Sage X3',
    organization: 'SRA Informatique',
    location: 'Lyon',
    headline:
      "Première immersion en entreprise dans l'écosystème Sage X3 : découverte de l'architecture ERP, apprentissage du L4G et premiers livrables clients.",
    progressionPhases: ['Découverte', 'Formation', 'Premiers tickets', 'Premiers développements'],
    details: [
      'Découverte et formation à Sage X3 et au langage L4G',
      "Compréhension de l'architecture et du fonctionnement interne de Sage X3",
      'Traitement de premiers tickets clients en maintenance corrective et évolutive',
      'Participation au projet « Vertical Location » et développements spécifiques Sage X3',
      'Projet API / BI pour Indra Automobile Recycling avec génération et export automatisé de données',
    ],
    technologies: [
      { name: 'Sage X3', icon: sagex3 },
      { name: 'L4G', icon: l4g },
      { name: 'Flux BI' },
    ],
  },
  {
    id: 'alternance-sra',
    year: '2025–26',
    period: '2025 – 2026',
    kind: 'Alternance',
    title: 'Alternance BUT3 — Développeur ERP Sage X3',
    organization: 'SRA Informatique',
    location: 'Lyon',
    headline:
      "Montée en compétences rapide et prise d'autonomie sur l'analyse fonctionnelle, la réalisation de spécifiques complexes et la prise en charge de modules complets.",
    progressionPhases: [
      'Analyse du besoin',
      'Développement',
      'Tests',
      'Corrections',
      'Autonomie complète',
    ],
    details: [
      'Traitement autonome de demandes et tickets clients sur un large portefeuille',
      'Maintenance corrective et évolutive avancée sur Sage X3',
      'Analyse fonctionnelle des besoins utilisateurs et conception de solutions spécifiques',
      'Tests unitaires, corrections et validation rigoureuse avant mise en production',
      'Évolutions majeures sur la refonte du projet « Vertical Location » (adopté par Airstar)',
      "Projet Halbron : prise en charge complète du module SAV (gestion des Demandes de Service) de l'ERP",
    ],
    technologies: [
      { name: 'Sage X3', icon: sagex3 },
      { name: 'L4G', icon: l4g },
      { name: 'Analyse fonctionnelle' },
    ],
    highlight: true,
  },
  {
    id: 'cpe-lyon',
    year: '2026+',
    period: 'Depuis 2026',
    kind: 'Formation',
    title: 'Cycle Ingénieur IRC en alternance',
    organization: 'CPE Lyon · Informatique & Réseaux de Communication',
    location: 'Villeurbanne / Lyon',
    headline:
      "Poursuite en école d'ingénieurs en alternance avec une orientation marquée vers les infrastructures, les systèmes, les réseaux et la cybersécurité.",
    details: [
      'Approfondissement en architecture des systèmes, réseaux et infrastructures',
      'Montée en puissance en cybersécurité, sécurité des réseaux et automatisation',
      'Double culture : compréhension fine du code applicatif et maîtrise des socles systèmes',
      'Poursuite de l’apprentissage terrain en alternance',
    ],
    technologies: [
      { name: 'Systèmes & Réseaux' },
      { name: 'Cybersécurité' },
      { name: 'Infrastructure' },
      { name: 'Virtualisation' },
    ],
    highlight: true,
  },
];

export const PROGRESSION_MILESTONES = [
  {
    phase: 'Stage BUT2 · 2025',
    title: 'Immersion & Apprentissage',
    description:
      "Accompagnement initial pour apprivoiser l'environnement Sage X3, le langage L4G et identifier les traitements à adapter.",
  },
  {
    phase: 'Alternance BUT3 · 2025–2026',
    title: 'Autonomie & Modules Critiques',
    description:
      'Analyse fonctionnelle directe, développements spécifiques autonomes, refonte Vertical Location et prise en charge complète du module SAV Halbron.',
  },
  {
    phase: 'Cycle Ingénieur IRC · Depuis 2026',
    title: 'Convergence Systèmes & Cybersécurité',
    description:
      "Élargissement de mon expertise logicielle vers l'ingénierie d'infrastructures, les réseaux, la virtualisation et la sécurité.",
  },
] as const;

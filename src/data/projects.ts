import QG_1 from '../assets/imgProjets/QG_1.png';
import QG_2 from '../assets/imgProjets/QG_2.jpg';
import QG_3 from '../assets/imgProjets/QG_3.jpg';
import QG_4 from '../assets/imgProjets/QG_4.jpg';
import QG_5 from '../assets/imgProjets/QG_5.jpg';
import QG_6 from '../assets/imgProjets/QG_6.jpg';
import QG_7 from '../assets/imgProjets/QG_7.jpg';
import QG_8 from '../assets/imgProjets/QG_8.jpg';
import QG_9 from '../assets/imgProjets/QG_9.jpg';

import ts_1 from '../assets/imgProjets/ts_1.png';
import ts_2 from '../assets/imgProjets/ts_2.png';
import ts_3 from '../assets/imgProjets/ts_3.png';
import ts_4 from '../assets/imgProjets/ts_4.png';
import ts_5 from '../assets/imgProjets/ts_5.png';
import ts_6 from '../assets/imgProjets/ts_6.png';
import ts_7 from '../assets/imgProjets/ts_7.png';

import douxIUT_1 from '../assets/imgProjets/douxIUT_1.png';
import douxIUT_2 from '../assets/imgProjets/douxIUT_2.png';
import douxIUT_3 from '../assets/imgProjets/douxIUT_3.png';
import douxIUT_4 from '../assets/imgProjets/douxIUT_4.png';
import douxIUT_5 from '../assets/imgProjets/douxIUT_5.png';
import douxIUT_6 from '../assets/imgProjets/douxIUT_6.png';
import douxIUT_7 from '../assets/imgProjets/douxIUT_7.png';
import douxIUT_8 from '../assets/imgProjets/douxIUT_8.png';
import douxIUT_9 from '../assets/imgProjets/douxIUT_9.png';
import douxIUT_10 from '../assets/imgProjets/douxIUT_10.png';

import candb_1 from '../assets/imgProjets/candb_1.png';
import candb_2 from '../assets/imgProjets/candb_2.png';
import candb_3 from '../assets/imgProjets/candb_3.png';
import candb_4 from '../assets/imgProjets/candb_4.png';

import sage_1 from '../assets/imgProjets/sage_1.png';

import ptf_v1_1 from '../assets/imgProjets/ptf_v1_1.jpg';
import ptf_v1_2 from '../assets/imgProjets/ptf_v1_2.jpg';
import ptf_v1_3 from '../assets/imgProjets/ptf_v1_3.jpg';
import ptf_v1_4 from '../assets/imgProjets/ptf_v1_4.jpg';
import ptf_v1_5 from '../assets/imgProjets/ptf_v1_5.jpg';
import ptf_v1_6 from '../assets/imgProjets/ptf_v1_6.jpg';
import ptf_v1_7 from '../assets/imgProjets/ptf_v1_7.jpg';

import ptf_v2_1 from '../assets/imgProjets/ptf_v2_1.jpg';
import ptf_v2_2 from '../assets/imgProjets/ptf_v2_2.jpg';
import ptf_v2_3 from '../assets/imgProjets/ptf_v2_3.jpg';
import ptf_v2_4 from '../assets/imgProjets/ptf_v2_4.jpg';
import ptf_v2_5 from '../assets/imgProjets/ptf_v2_5.jpg';
import ptf_v2_6 from '../assets/imgProjets/ptf_v2_6.jpg';

import wstf69_1 from '../assets/imgProjets/wstf69_1.png';
import wstf69_2 from '../assets/imgProjets/wstf69_2.png';
import wstf69_3 from '../assets/imgProjets/wstf69_3.png';
import wstf69_4 from '../assets/imgProjets/wstf69_4.png';
import wstf69_5 from '../assets/imgProjets/wstf69_5.png';

import htmlIcon from '../assets/technos/html.png';
import cssIcon from '../assets/technos/css.png';
import jsIcon from '../assets/technos/javascript.png';
import reactIcon from '../assets/technos/react.png';
import phpIcon from '../assets/technos/php.png';
import mysqlIcon from '../assets/technos/mysql.png';
import sagex3Icon from '../assets/technos/sagex3.png';
import l4gIcon from '../assets/technos/l4g.png';

export type ProjectCategory = 'Professionnel' | 'Académique' | 'Personnel';

export interface ProjectTech {
  name: string;
  icon: string;
}

export interface ProjectCompetenceAC {
  competence: string;
  ac: string;
}

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  year: string;
  coverImage: string;
  badgeImage: string;
  images: string[];
  ambientColor: string;
  deviceStyle: 'desktop' | 'enterprise';
  summary: string;
  description: string;
  context: string;
  challenge: string;
  objectives: string[];
  role: string;
  features: string[];
  difficulties: string;
  solutions: string;
  results: string;
  technologies: ProjectTech[];
  github: string;
  site: string;
  competencesAC: ProjectCompetenceAC[];
}

export const PROJECT_FILTERS = ['Tous', 'Professionnel', 'Académique', 'Personnel'] as const;
export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const PROJECTS: ProjectItem[] = [
  {
    id: 9,
    slug: 'sage-x3-vertical-location',
    title: 'Projet ERP Sage X3 — Vertical Location',
    shortTitle: 'Sage X3 Vertical Location',
    category: 'Professionnel',
    year: '2025 – 2026',
    coverImage: sage_1,
    badgeImage: sage_1,
    images: [sage_1],
    ambientColor: '#16A34A',
    deviceStyle: 'enterprise',
    summary:
      "Refonte complète d'un vertical de gestion de location sur l'ERP Sage X3 chez SRA Informatique, pensé comme socle générique et déployé chez Airstar.",
    description:
      "Dans le cadre de mon alternance chez SRA Informatique, j'ai participé à la refonte complète d'un vertical dédié à la gestion de location dans l'ERP Sage X3. L'objectif était de remplacer un ancien vertical mal conçu, contenant de nombreux bugs et difficile à maintenir. Nous avons développé une nouvelle version plus propre, stable et générique, afin qu'elle puisse être utilisée par différentes entreprises spécialisées dans la location. Ce vertical constitue désormais une base commune, qui peut ensuite être adaptée avec des développements spécifiques selon les besoins de certains clients. Ce nouveau vertical a déjà été adopté par l'entreprise Airstar, leader mondial dans la conception et la fabrication de ballons éclairants.",
    context:
      "Alternance chez SRA Informatique autour de l'ERP Sage X3 et du langage L4G, sur un produit métier stratégique dédié aux entreprises de location.",
    challenge:
      "Remplacer un ancien module vertical accumulant dette technique, anomalies et couplage fort, tout en garantissant une base réutilisable pour plusieurs clients.",
    objectives: [
      'Assainir et refondre la logique métier de gestion de location dans Sage X3',
      'Concevoir un socle générique, stable et maintenable',
      'Permettre la surcharge par développements spécifiques selon chaque client',
    ],
    role: 'Développeur ERP Sage X3 / L4G en alternance — conception de traitements spécifiques, maintenance évolutive, tests unitaires et validation fonctionnelle.',
    features: [
      'Socle commun de gestion de location intégré à Sage X3',
      'Architecture modulaire adaptée aux personnalisations clients',
      'Traitements métier développés et maintenus en L4G',
    ],
    difficulties:
      "Appréhender la richesse fonctionnelle de Sage X3 et garantir la non-régression lors de la reconstruction d'un module utilisé en contexte industriel.",
    solutions:
      'Structuration propre des développements L4G, validation rigoureuse par tests unitaires et travail itératif avec les équipes fonctionnelles.',
    results:
      "Adoption du nouveau vertical en production par Airstar, avec une base technique désormais pérenne pour d'autres clients de location.",
    technologies: [
      { name: 'Sage X3', icon: sagex3Icon },
      { name: 'L4G', icon: l4gIcon },
    ],
    github: '',
    site: '',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.03 – Faire des essais et évaluer leurs résultats' },
      { competence: 'Optimiser', ac: 'AC21.03 – Appliquer les bonnes pratiques de programmation' },
      { competence: 'Optimiser', ac: 'AC21.04 – Vérifier et valider par les tests' },
      { competence: 'Administrer', ac: 'AC31.01 – Choisir et implémenter une architecture adaptée' },
      { competence: 'Administrer', ac: 'AC31.03 – Intégrer des solutions en production' },
      { competence: 'Gérer', ac: 'AC14.01 – Mettre à jour et interroger une base relationnelle' },
      { competence: 'Gérer', ac: 'AC24.03 – Restituer les données par programmation' },
      { competence: 'Collaborer', ac: 'AC41.01 – Adapter sa communication aux différents interlocuteurs' },
      { competence: 'Conduire', ac: 'AC51.02 – Proposer une solution adaptée aux besoins' },
    ],
  },
  {
    id: 5,
    slug: 'sage-x3-bi-indra',
    title: 'Projet ERP Sage X3 — Flux BI',
    shortTitle: 'ERP Sage X3 · Flux BI',
    category: 'Professionnel',
    year: '2025',
    coverImage: sage_1,
    badgeImage: sage_1,
    images: [sage_1],
    ambientColor: '#10B981',
    deviceStyle: 'enterprise',
    summary:
      "Automatisation de l'extraction et de la connexion des données métiers Sage X3 vers un outil de Business Intelligence pour Indra Automobile Recycling.",
    description:
      "Ce projet a été réalisé pour l'entreprise Indra Automobile Recycling, spécialiste du recyclage automobile et acteur majeur dans la gestion des véhicules hors d'usage. L'objectif principal était de permettre à Indra de centraliser et d'analyser facilement toutes ses données métiers dans un seul outil de Business Intelligence (BI), en connectant automatiquement Sage X3 à leurs autres systèmes internes.",
    context:
      "Réalisé chez SRA Informatique lors de mon stage BUT2 pour Indra Automobile Recycling, acteur majeur du recyclage automobile.",
    challenge:
      "Connecter de façon fiable et automatisée les données ERP issues de Sage X3 aux autres systèmes internes afin d'alimenter une plateforme BI unifiée.",
    objectives: [
      "Automatiser la génération et l'export de données métiers depuis Sage X3",
      'Fiabiliser la structuration des flux destinés à la Business Intelligence',
      'Assurer la cohérence et la traçabilité des traitements en production',
    ],
    role: 'Stagiaire développeur ERP Sage X3 — implémentation de traitements L4G, génération et export automatisé de données.',
    features: [
      'Extraction automatisée de données métiers Sage X3',
      "Passerelle d'export vers l'écosystème BI du client",
      'Validation de cohérence des données restituées',
    ],
    difficulties:
      "Comprendre rapidement le schéma de données interne de Sage X3 et respecter les contraintes d'intégration d'un environnement en production.",
    solutions:
      'Conception de scripts L4G ciblés, tests systématiques sur jeux de données et échanges réguliers avec les interlocuteurs techniques.',
    results:
      'Centralisation fluide des données métiers dans la solution BI, réduisant les manipulations manuelles.',
    technologies: [
      { name: 'Sage X3', icon: sagex3Icon },
      { name: 'L4G', icon: l4gIcon },
    ],
    github: '',
    site: '',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.03 – Faire des essais et évaluer leurs résultats' },
      { competence: 'Optimiser', ac: 'AC21.03 – Appliquer les bonnes pratiques de programmation' },
      { competence: 'Optimiser', ac: 'AC21.04 – Vérifier et valider par les tests' },
      { competence: 'Administrer', ac: 'AC31.01 – Choisir et implémenter une architecture adaptée' },
      { competence: 'Administrer', ac: 'AC31.03 – Intégrer des solutions en production' },
      { competence: 'Gérer', ac: 'AC14.01 – Mettre à jour et interroger une base relationnelle' },
      { competence: 'Gérer', ac: 'AC24.03 – Restituer les données par programmation' },
      { competence: 'Collaborer', ac: 'AC41.01 – Adapter sa communication aux différents interlocuteurs' },
      { competence: 'Conduire', ac: 'AC51.02 – Proposer une solution adaptée aux besoins' },
    ],
  },
  {
    id: 3,
    slug: 'quiz-grinding',
    title: 'Quiz Grinding',
    shortTitle: 'Quiz Grinding',
    category: 'Académique',
    year: '2024 – 2025',
    coverImage: QG_2,
    badgeImage: QG_1,
    images: [QG_2, QG_3, QG_4, QG_5, QG_6, QG_7, QG_8, QG_9, QG_1],
    ambientColor: '#6366F1',
    deviceStyle: 'desktop',
    summary:
      "Plateforme web interactive de quiz gamifiés avec création de questionnaires, monnaie virtuelle, boutique d'avatars et messagerie privée.",
    description:
      "Quiz Grinding, la plateforme dédiée aux passionnés de quiz et d'apprentissage ludique ! Ici, vous pouvez jouer à des quiz variés, créer vos propres quiz pour défier vos amis, et explorer un univers riche en interactions. Gagnez de la monnaie virtuelle en répondant à des quiz, personnalisez votre expérience avec des avatars uniques disponibles dans notre boutique, et profitez de notre système de messagerie privée pour discuter avec vos amis.",
    context:
      "Projet académique Full Stack mené en équipe à l'IUT Lyon 1, déployé en ligne sur quiz-grinding.fr.",
    challenge:
      "Combiner une interface React dynamique et engageante avec un backend PHP/MySQL gérant utilisateurs, quiz personnalisés, économie virtuelle et messagerie.",
    objectives: [
      'Concevoir une expérience ludique complète autour de quiz communautaires',
      'Implémenter un système de progression (monnaie virtuelle et avatars)',
      'Intégrer une messagerie privée et des défis entre amis',
    ],
    role: 'Développeur Full Stack au sein de l’équipe — développement d’interfaces React, intégration backend PHP et gestion de base MySQL.',
    features: [
      'Participation et création de quiz personnalisés',
      'Système de récompenses en monnaie virtuelle et boutique d’avatars',
      'Authentification, gestion de profil et messagerie privée entre joueurs',
    ],
    difficulties:
      'Orchestrer le travail collaboratif entre frontend React et API PHP tout en préservant la cohérence des données utilisateurs.',
    solutions:
      'Structuration claire des schémas MySQL, découpage modulaire des composants React et revues régulières en équipe.',
    results:
      'Plateforme fonctionnelle mise en production sur quiz-grinding.fr, couvrant l’ensemble du parcours utilisateur.',
    technologies: [
      { name: 'React', icon: reactIcon },
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
      { name: 'PHP', icon: phpIcon },
      { name: 'MySQL', icon: mysqlIcon },
    ],
    github: 'https://github.com/Lazmog/quiz-grinding',
    site: 'https://quiz-grinding.fr/',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.04 – Développer des interfaces utilisateurs' },
      { competence: 'Optimiser', ac: "AC21.02 – Prendre en compte l'accessibilité et l'ergonomie" },
      { competence: 'Gérer', ac: 'AC14.01 – Mettre à jour et interroger une base relationnelle' },
      { competence: 'Conduire', ac: 'AC51.02 – Proposer une solution adaptée aux besoins' },
      { competence: 'Collaborer', ac: 'AC41.01 – Adapter sa communication aux différents interlocuteurs' },
      { competence: 'Collaborer', ac: "AC41.02 – S'intégrer dans une équipe informatique" },
    ],
  },
  {
    id: 6,
    slug: 'westfood69',
    title: 'WestFood69 — Site vitrine',
    shortTitle: 'WestFood69',
    category: 'Personnel',
    year: '2025',
    coverImage: wstf69_2,
    badgeImage: wstf69_1,
    images: [wstf69_2, wstf69_3, wstf69_4, wstf69_5, wstf69_1],
    ambientColor: '#EA580C',
    deviceStyle: 'desktop',
    summary:
      "Site vitrine moderne développé en React pour une cuisinière indépendante proposant des plats faits maison d'Afrique de l'Ouest à Lyon.",
    description:
      "WestaFood69 est un site vitrine présentant une cuisinière indépendante qui propose des plats faits maison d'Afrique de l'Ouest à Lyon. Le site permet de découvrir la carte et de la contacter facilement pour commander.",
    context:
      "Réalisation personnelle menée en autonomie pour accompagner une activité culinaire indépendante basée à Lyon.",
    challenge:
      "Mettre en valeur l'authenticité des plats faits maison tout en rendant la consultation de la carte et la prise de commande immédiates sur mobile comme sur ordinateur.",
    objectives: [
      'Créer une identité digitale chaleureuse, claire et appétissante',
      'Présenter la carte de manière lisible et responsive',
      'Faciliter la prise de contact directe pour commander',
    ],
    role: 'Conception, développement React complet et mise en ligne sur Vercel.',
    features: [
      'Présentation éditoriale de la cuisine et des spécialités',
      'Consultation fluide de la carte des plats',
      'Accès rapide aux coordonnées et prise de contact directe',
    ],
    difficulties:
      'Trouver le bon équilibre entre richesse visuelle culinaire et rapidité de chargement sur smartphone.',
    solutions:
      'Architecture React légère, mise en page épurée et hiérarchie claire des appels à l’action.',
    results:
      'Vitrine en ligne accessible sur westa-food69.vercel.app, prête à recevoir les demandes clients.',
    technologies: [{ name: 'React', icon: reactIcon }],
    github: 'https://github.com/Lazmog/WestaFood69',
    site: 'https://westa-food69.vercel.app/',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.04 – Développer des interfaces utilisateurs' },
      { competence: 'Optimiser', ac: "AC21.02 – Prendre en compte l'accessibilité et l'ergonomie" },
      { competence: 'Conduire', ac: 'AC51.01 – Identifier les besoins métier' },
      { competence: 'Conduire', ac: 'AC51.02 – Proposer une solution adaptée aux besoins' },
    ],
  },
  {
    id: 4,
    slug: 'cb-clean',
    title: 'C&B Clean — Site vitrine',
    shortTitle: 'C&B Clean',
    category: 'Personnel',
    year: '2024',
    coverImage: candb_2,
    badgeImage: candb_1,
    images: [candb_2, candb_3, candb_4, candb_1],
    ambientColor: '#0EA5E9',
    deviceStyle: 'desktop',
    summary:
      'Site vitrine conçu from scratch en HTML, CSS et JavaScript pur pour une société de nettoyage, avec présentation des services et demandes de devis.',
    description:
      "Site vitrine réalisé en HTML, CSS et JavaScript pur pour deux amis qui lançaient leur société de nettoyage C&B Clean. Objectifs : présenter clairement leurs services, inspirer confiance et offrir un formulaire de contact simple pour les demandes de devis. Développé et déployé en autonomie sur un hébergement mutualisé, ce projet m'a permis de démontrer ma maîtrise du front-end « from scratch » et de fournir à mes amis une vitrine professionnelle parfaitement adaptée à leurs besoins.",
    context:
      "Projet personnel pour le lancement de l'entreprise C&B Clean, réalisé intégralement sans framework.",
    challenge:
      'Inspirer confiance dès le premier regard tout en proposant un site rapide, clair et autonome en HTML/CSS/JS pur.',
    objectives: [
      'Structurer clairement les prestations de nettoyage automobile et mobilier',
      'Fournir un parcours simple de demande de devis',
      'Déployer le site en autonomie complète',
    ],
    role: 'Recueil des besoins, design, intégration front-end from scratch et déploiement.',
    features: [
      'Présentation structurée des prestations et engagements',
      'Formulaire de contact pour demandes de devis',
      'Interface légère sans dépendances externes lourdes',
    ],
    difficulties:
      'Concevoir un rendu propre et réactif sur différents écrans uniquement avec CSS et JavaScript natif.',
    solutions:
      'Mise en page sémantique, feuilles de style modulaires et tests multi-écrans avant déploiement.',
    results:
      'Vitrine professionnelle déployée et accessible en ligne pour accompagner le démarrage de la société.',
    technologies: [
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
      { name: 'JavaScript', icon: jsIcon },
    ],
    github: 'https://github.com/Lazmog/C-B-Clean',
    site: 'https://candb-clean.onrender.com/',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.04 – Développer des interfaces utilisateurs' },
      { competence: 'Optimiser', ac: "AC21.02 – Prendre en compte l'accessibilité et l'ergonomie" },
      { competence: 'Conduire', ac: 'AC51.01 – Identifier les besoins métier' },
      { competence: 'Conduire', ac: 'AC51.02 – Proposer une solution adaptée aux besoins' },
    ],
  },
  {
    id: 2,
    slug: 'blog-tenshi-scrolls',
    title: 'Blog Tenshi Scrolls',
    shortTitle: 'Tenshi Scrolls',
    category: 'Académique',
    year: '2024',
    coverImage: ts_3,
    badgeImage: ts_1,
    images: [ts_3, ts_2, ts_4, ts_5, ts_6, ts_7, ts_1],
    ambientColor: '#2563EB',
    deviceStyle: 'desktop',
    summary:
      "Blog communautaire développé en équipe en PHP et MySQL avec publication d'articles, filtrage multicatégories et interactions utilisateurs.",
    description:
      "TenshiScrolls est un blog que j'ai développé en équipe dans le cadre d'un projet académique. Réalisé en PHP avec une base de données MySQL, il permet la publication d'articles, la gestion de catégories multiples et l'interaction avec le contenu. Ce projet nous a permis de mettre en pratique nos compétences en développement web full stack, en gestion de projet en groupe, et en conception d'une interface claire et responsive.",
    context:
      "Projet académique en équipe à l'IUT Lyon 1 visant la conception d'une application web dynamique complète.",
    challenge:
      'Concevoir le modèle relationnel MySQL et les fonctionnalités PHP de publication, recherche et filtrage dans un cadre collaboratif.',
    objectives: [
      'Permettre la rédaction et la consultation d’articles thématiques',
      'Implémenter un filtrage par catégories et une recherche fluide',
      'Assurer l’authentification et les interactions utilisateurs',
    ],
    role: 'Développeur Full Stack — modélisation SQL, développement PHP côté serveur et intégration des vues.',
    features: [
      'Création, consultation et gestion d’articles',
      'Filtrage multicatégories et moteur de recherche',
      'Comptes utilisateurs et interactions sur les contenus',
    ],
    difficulties:
      'Synchroniser les évolutions de la base de données et des pages PHP au sein de l’équipe.',
    solutions:
      'Conception préalable du schéma relationnel, séparation claire des responsabilités et bonnes pratiques de programmation.',
    results:
      'Application web complète et responsive validée dans le cadre du BUT Informatique.',
    technologies: [
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
      { name: 'PHP', icon: phpIcon },
      { name: 'MySQL', icon: mysqlIcon },
    ],
    github: 'https://github.com/Lazmog/blog-tenshi-scrolls',
    site: '',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.04 – Développer des interfaces utilisateurs' },
      { competence: 'Gérer', ac: 'AC14.01 – Mettre à jour et interroger une base relationnelle' },
      { competence: 'Gérer', ac: 'AC14.03 – Concevoir une base de données' },
      { competence: 'Optimiser', ac: 'AC21.03 – Appliquer les bonnes pratiques de programmation' },
      { competence: 'Collaborer', ac: "AC41.02 – S'intégrer dans une équipe informatique" },
    ],
  },
  {
    id: 1,
    slug: 'deplacement-doux-iut-lyon-1',
    title: 'Déplacement Doux IUT Lyon 1',
    shortTitle: 'Déplacement Doux IUT',
    category: 'Académique',
    year: '2023 – 2024',
    coverImage: douxIUT_2,
    badgeImage: douxIUT_1,
    images: [
      douxIUT_2,
      douxIUT_1,
      douxIUT_3,
      douxIUT_4,
      douxIUT_5,
      douxIUT_6,
      douxIUT_7,
      douxIUT_8,
      douxIUT_9,
      douxIUT_10,
    ],
    ambientColor: '#15803D',
    deviceStyle: 'desktop',
    summary:
      "Site web informatif dédié à la mobilité durable sur le campus de l'IUT Lyon 1 : vélo, marche, transports TCL, Vélo'v et plan interactif.",
    description:
      "Ce projet universitaire avait pour objectif de sensibiliser à la mobilité durable sur le campus de l'IUT Lyon 1, en mettant en avant les alternatives écologiques à la voiture individuelle (vélo, marche, transports en commun, etc.). J'ai participé à la conception d'un site web informatif permettant de : présenter les différents moyens de déplacement doux accessibles depuis l'IUT, visualiser des itinéraires et des points d'intérêt sur une carte et fournir des ressources pratiques (liens vers TCL, Vélo'v, etc.). Le projet a été réalisé en groupe dans le cadre d'un travail académique, avec une attention particulière portée sur l'accessibilité, l'expérience utilisateur et le respect des valeurs environnementales.",
    context:
      "Premier projet web en équipe en première année de BUT Informatique à l'IUT Lyon 1.",
    challenge:
      "Rendre immédiatement compréhensibles toutes les alternatives de mobilité douce autour du campus pour les étudiants et le personnel.",
    objectives: [
      'Recenser les moyens de déplacement doux accessibles depuis le campus',
      'Présenter les itinéraires et points d’intérêt clés',
      'Soigner l’accessibilité et la clarté de navigation',
    ],
    role: 'Contribution à la conception de l’architecture d’information et à l’intégration HTML/CSS.',
    features: [
      'Guides dédiés vélo, marche et transports en commun (TCL, Vélo’v)',
      'Visualisation de plans et points d’intérêt du campus',
      'Pages informatives structurées et accessibles',
    ],
    difficulties:
      'Harmoniser le design et la structure entre plusieurs pages réalisées en parallèle par différents membres du groupe.',
    solutions:
      'Définition d’une charte graphique partagée et validation collective de chaque page.',
    results:
      'Site informatif cohérent répondant au cahier des charges pédagogique et environnemental.',
    technologies: [
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
    ],
    github: 'https://github.com/Lazmog/deplacement-doux-iut-lyon-1',
    site: '',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.03 – Faire des essais et évaluer leurs résultats' },
      { competence: 'Collaborer', ac: "AC41.02 – S'intégrer dans une équipe informatique" },
      { competence: 'Conduire', ac: 'AC51.01 – Identifier les besoins métier' },
      { competence: 'Conduire', ac: 'AC51.02 – Proposer une solution adaptée aux besoins' },
    ],
  },
  {
    id: 8,
    slug: 'portfolio-v2',
    title: 'Portfolio V2',
    shortTitle: 'Portfolio V2',
    category: 'Académique',
    year: '2025',
    coverImage: ptf_v2_1,
    badgeImage: ptf_v2_1,
    images: [ptf_v2_1, ptf_v2_2, ptf_v2_3, ptf_v2_4, ptf_v2_5, ptf_v2_6],
    ambientColor: '#395BFF',
    deviceStyle: 'desktop',
    summary:
      'Deuxième itération de mon portfolio personnel en React, intégrant thème clair/sombre, modales projets, section expériences et formulaire EmailJS.',
    description:
      "Ce portfolio est un site web que j'ai entièrement développé en React pour présenter mes projets, mes compétences, mon parcours et me permettre d'être contacté facilement. Il reflète mon univers, mon identité visuelle et mon évolution dans le développement web. L'objectif de ce projet était de créer une vitrine professionnelle moderne, responsive, fluide et agréable à parcourir, tout en mettant en valeur mes réalisations et mon profil de développeur.",
    context:
      'Évolution de ma présence en ligne durant mon BUT Informatique, déployée sur Render.',
    challenge:
      'Structurer un portfolio complet regroupant projets, compétences BUT, expériences en entreprise et prise de contact directe.',
    objectives: [
      'Moderniser la présentation par rapport à la V1',
      'Ajouter une section dédiée aux expériences et à la progression',
      'Intégrer un formulaire de contact opérationnel via EmailJS',
    ],
    role: 'Conception UI, développement React, animations Framer Motion et déploiement continu sur Render.',
    features: [
      'Filtrage des projets et compétences',
      'Modales détaillées avec carrousel d’images',
      'Thème clair/sombre et formulaire de contact EmailJS',
    ],
    difficulties:
      'Maintenir une interface lisible sur mobile comme sur ordinateur avec un volume croissant de contenus.',
    solutions:
      'Découpage par sections modulaires et gestion responsive dédiée.',
    results:
      'Base solide qui a précédé cette refonte architecturale et 3D complète.',
    technologies: [
      { name: 'React', icon: reactIcon },
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
    ],
    github: 'https://github.com/Lazmog/portfolio-ayman',
    site: 'https://portfolio-ayman-0qyd.onrender.com/',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.04 – Développer des interfaces utilisateurs' },
      { competence: 'Optimiser', ac: "AC21.02 – Prendre en compte l'accessibilité et l'ergonomie" },
    ],
  },
  {
    id: 7,
    slug: 'portfolio-v1',
    title: 'Portfolio V1',
    shortTitle: 'Portfolio V1',
    category: 'Académique',
    year: '2024',
    coverImage: ptf_v1_1,
    badgeImage: ptf_v1_1,
    images: [ptf_v1_1, ptf_v1_2, ptf_v1_3, ptf_v1_4, ptf_v1_5, ptf_v1_6, ptf_v1_7],
    ambientColor: '#60A5FA',
    deviceStyle: 'desktop',
    summary:
      'Première version de mon portfolio personnel en React, conçue pour présenter mon identité de développeur et mes premiers projets universitaires.',
    description:
      "Ce portfolio est un site web que j'ai entièrement développé en React pour présenter mes projets, mes compétences, mon parcours et me permettre d'être contacté facilement. Il reflète mon univers, mon identité visuelle et mon évolution dans le développement web. L'objectif de ce projet était de créer une vitrine professionnelle moderne, responsive, fluide et agréable à parcourir, tout en mettant en valeur mes réalisations et mon profil de développeur.",
    context:
      'Première vitrine personnelle développée en React durant le BUT Informatique.',
    challenge:
      'Construire une première identité web cohérente et mettre en ligne mes réalisations académiques.',
    objectives: [
      'Présenter mon profil, mon CV et mes liens professionnels',
      'Mettre en valeur mes premiers projets React et PHP',
      'Acquérir une première expérience de déploiement web complet',
    ],
    role: 'Conception et développement intégral en React.',
    features: [
      'Présentation personnelle et téléchargement de CV',
      'Galerie de projets avec aperçus',
      'Navigation fluide et section contact',
    ],
    difficulties:
      'Mettre en place ma première architecture React propre et responsive.',
    solutions:
      'Structuration progressive des composants et itérations successives ayant mené aux versions suivantes.',
    results:
      'Première pierre de mon portfolio personnel, témoignant de mon évolution technique.',
    technologies: [
      { name: 'React', icon: reactIcon },
      { name: 'HTML', icon: htmlIcon },
      { name: 'CSS', icon: cssIcon },
    ],
    github: 'https://github.com/Lazmog/portfolio-ayman',
    site: 'https://portfolio-ayman-0qyd.onrender.com/',
    competencesAC: [
      { competence: 'Réaliser', ac: 'AC11.01 – Implémenter des conceptions simples' },
      { competence: 'Réaliser', ac: 'AC11.04 – Développer des interfaces utilisateurs' },
      { competence: 'Optimiser', ac: "AC21.02 – Prendre en compte l'accessibilité et l'ergonomie" },
    ],
  },
];

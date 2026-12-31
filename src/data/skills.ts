import html from '../assets/technos/html.png';
import css from '../assets/technos/css.png';
import javascript from '../assets/technos/javascript.png';
import react from '../assets/technos/react.png';
import vue from '../assets/technos/vue.png';
import angular from '../assets/technos/angular.png';
import php from '../assets/technos/php.png';
import symfony from '../assets/technos/symfony.png';
import java from '../assets/technos/java.png';
import springBoot from '../assets/technos/spring_boot.png';
import python from '../assets/technos/python.png';
import cLang from '../assets/technos/c.png';
import mysql from '../assets/technos/mysql.png';
import postgresql from '../assets/technos/postgresql.png';
import neo4j from '../assets/technos/neo4j.png';
import sagex3 from '../assets/technos/sagex3.png';
import l4g from '../assets/technos/l4g.png';

export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'databases'
  | 'erp'
  | 'infrastructure'
  | 'systems-networks'
  | 'cybersecurity'
  | 'devtools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryId;
  icon?: string;
  tag: string;
  summary: string;
  relatedProjectIds: number[];
}

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  shortLabel: string;
  code: string;
  color: string;
  description: string;
  orbitRadius: number;
  orbitAngle: number;
  orbitElevation: number;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    shortLabel: 'Frontend',
    code: '01 · UI',
    color: '#729BFF',
    description: 'Interfaces web modernes, architecture composants, accessibilité et animations interactives.',
    orbitRadius: 3.1,
    orbitAngle: 0.15,
    orbitElevation: 0.85,
  },
  {
    id: 'backend',
    label: 'Backend',
    shortLabel: 'Backend',
    code: '02 · API',
    color: '#395BFF',
    description: 'Logique serveur, API métier, programmation orientée objet et bas niveau.',
    orbitRadius: 3.3,
    orbitAngle: 0.95,
    orbitElevation: -0.45,
  },
  {
    id: 'databases',
    label: 'Bases de données',
    shortLabel: 'Data',
    code: '03 · DB',
    color: '#38BDF8',
    description: 'Conception relationnelle, requêtage SQL / PL-SQL et modélisation orientée graphe.',
    orbitRadius: 3.0,
    orbitAngle: 1.75,
    orbitElevation: 0.65,
  },
  {
    id: 'erp',
    label: 'ERP',
    shortLabel: 'ERP',
    code: '04 · ERP',
    color: '#34D399',
    description: 'Développements spécifiques, maintenance évolutive et intégrations métier sur Sage X3.',
    orbitRadius: 3.25,
    orbitAngle: 2.55,
    orbitElevation: -0.65,
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure',
    shortLabel: 'Infra',
    code: '05 · INF',
    color: '#A5B4FC',
    description: 'Environnements systèmes, virtualisation, services d’annuaire et mise en production.',
    orbitRadius: 3.4,
    orbitAngle: 3.35,
    orbitElevation: 0.9,
  },
  {
    id: 'systems-networks',
    label: 'Systèmes & Réseaux',
    shortLabel: 'Réseaux',
    code: '06 · NET',
    color: '#60A5FA',
    description: 'Administration Linux/Windows, adressage IP, routage, VLAN, services réseau et scripting.',
    orbitRadius: 3.15,
    orbitAngle: 4.15,
    orbitElevation: -0.5,
  },
  {
    id: 'cybersecurity',
    label: 'Cybersécurité',
    shortLabel: 'Cyber',
    code: '07 · SEC',
    color: '#F472B6',
    description: 'Sécurité réseau, chiffrement, PKI, certificats et rigueur de conception sécurisée.',
    orbitRadius: 3.2,
    orbitAngle: 4.95,
    orbitElevation: 0.75,
  },
  {
    id: 'devtools',
    label: 'Outils de développement',
    shortLabel: 'Outils',
    code: '08 · DEV',
    color: '#CBD5E1',
    description: 'Gestion de version, environnements de développement et outillage bases de données.',
    orbitRadius: 2.95,
    orbitAngle: 5.65,
    orbitElevation: -0.75,
  },
];

export const SKILLS: SkillItem[] = [
  // Frontend
  {
    id: 'html',
    name: 'HTML',
    category: 'frontend',
    icon: html,
    tag: 'Sémantique & Accessibilité',
    summary: 'Structuration sémantique et accessible de pages et applications web.',
    relatedProjectIds: [1, 2, 3, 4, 7, 8],
  },
  {
    id: 'css',
    name: 'CSS',
    category: 'frontend',
    icon: css,
    tag: 'Layout & Motion',
    summary: 'Grilles modernes, design responsive, animations fluides et systèmes de thèmes.',
    relatedProjectIds: [1, 2, 3, 4, 7, 8],
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    icon: javascript,
    tag: 'Langage Web / Full Stack',
    summary: 'Interactions front-end natives, logique applicative asynchrone et écosystème moderne.',
    relatedProjectIds: [4, 3, 6, 8],
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    icon: react,
    tag: 'Framework UI',
    summary: 'Conception d’applications modulaires en composants, gestion d’état et expériences interactives.',
    relatedProjectIds: [3, 6, 7, 8],
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'frontend',
    icon: angular,
    tag: 'Framework Frontend',
    summary: 'Développement structuré TypeScript, modules, services et interfaces applicatives.',
    relatedProjectIds: [],
  },
  {
    id: 'vue',
    name: 'Vue.js',
    category: 'frontend',
    icon: vue,
    tag: 'Framework UI',
    summary: 'Création de composants réactifs et d’interfaces progressives.',
    relatedProjectIds: [],
  },

  // Backend
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    icon: php,
    tag: 'Serveur Web',
    summary: 'Développement côté serveur, authentification et liaison avec bases relationnelles.',
    relatedProjectIds: [2, 3],
  },
  {
    id: 'symfony',
    name: 'Symfony',
    category: 'backend',
    icon: symfony,
    tag: 'Framework Backend',
    summary: 'Architecture MVC, routage, ORM et structuration d’applications web robustes.',
    relatedProjectIds: [],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    icon: java,
    tag: 'Orienté Objet',
    summary: 'Programmation orientée objet, architecture logicielle et conception applicative.',
    relatedProjectIds: [],
  },
  {
    id: 'springboot',
    name: 'SpringBoot',
    category: 'backend',
    icon: springBoot,
    tag: 'API & Services Java',
    summary: 'Conception d’API REST structurées et services backend en environnement Java.',
    relatedProjectIds: [],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
    icon: python,
    tag: 'Scripting & Automatisation',
    summary: 'Développement applicatif, traitement de données et scripts d’automatisation.',
    relatedProjectIds: [],
  },
  {
    id: 'c',
    name: 'C',
    category: 'backend',
    icon: cLang,
    tag: 'Programmation Système',
    summary: 'Gestion mémoire, algorithmique rigoureuse et fondations bas niveau.',
    relatedProjectIds: [],
  },

  // Bases de données
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'databases',
    icon: mysql,
    tag: 'SGBD Relationnel',
    summary: 'Modélisation, requêtage optimisé et administration de bases web en production.',
    relatedProjectIds: [2, 3],
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    category: 'databases',
    icon: postgresql,
    tag: 'SGBD Relationnel',
    summary: 'Conception relationnelle avancée, intégrité des données et requêtes complexes.',
    relatedProjectIds: [],
  },
  {
    id: 'neo4j',
    name: 'Neo4J',
    category: 'databases',
    icon: neo4j,
    tag: 'Base Graphe',
    summary: 'Modélisation de réseaux de relations et requêtage orienté graphe.',
    relatedProjectIds: [],
  },
  {
    id: 'sql-plsql',
    name: 'SQL & PL/SQL',
    category: 'databases',
    tag: 'Requêtage & Procédures',
    summary: 'Requêtes analytiques, procédures stockées et restitution de données métier.',
    relatedProjectIds: [5, 9],
  },

  // ERP
  {
    id: 'sagex3',
    name: 'Sage X3',
    category: 'erp',
    icon: sagex3,
    tag: 'ERP Entreprise',
    summary: 'Architecture fonctionnelle et technique, modules métier, vertical Location et SAV.',
    relatedProjectIds: [5, 9],
  },
  {
    id: 'l4g',
    name: 'L4G',
    category: 'erp',
    icon: l4g,
    tag: 'Langage Sage X3',
    summary: 'Développements spécifiques, maintenance corrective/évolutive et exports BI.',
    relatedProjectIds: [5, 9],
  },

  // Infrastructure
  {
    id: 'linux',
    name: 'Linux',
    category: 'infrastructure',
    tag: 'Système & Services',
    summary: 'Administration système, gestion des services, droits et automatisation.',
    relatedProjectIds: [],
  },
  {
    id: 'windows-ad',
    name: 'Windows & Active Directory',
    category: 'infrastructure',
    tag: 'Annuaire & LDAP',
    summary: 'Fonctionnement Windows, services d’annuaire LDAP/AD et gestion des postes/services.',
    relatedProjectIds: [],
  },
  {
    id: 'vmware',
    name: 'Virtualisation (VMWare)',
    category: 'infrastructure',
    tag: 'Environnements Isolés',
    summary: 'Déploiement de machines virtuelles, disponibilité et maquettage d’infrastructures.',
    relatedProjectIds: [],
  },

  // Systèmes & Réseaux
  {
    id: 'tcp-ip',
    name: 'TCP/IP & Routage',
    category: 'systems-networks',
    tag: 'Réseaux',
    summary: 'Adressage IP, sous-réseaux, protocoles de transport et configuration de routeurs.',
    relatedProjectIds: [],
  },
  {
    id: 'vlan-stp',
    name: 'Ethernet, VLAN & STP',
    category: 'systems-networks',
    tag: 'Commutation',
    summary: 'Segmentation réseau, configuration VLAN et résilience de couche liaison.',
    relatedProjectIds: [],
  },
  {
    id: 'dns-dhcp',
    name: 'DNS, DHCP & Supervision',
    category: 'systems-networks',
    tag: 'Services Réseau',
    summary: 'Services réseau essentiels, supervision d’infrastructure et sauvegardes.',
    relatedProjectIds: [],
  },
  {
    id: 'bash-powershell',
    name: 'Bash & PowerShell',
    category: 'systems-networks',
    tag: 'Automatisation',
    summary: 'Scripting système sous Linux et Windows pour l’automatisation d’opérations.',
    relatedProjectIds: [],
  },

  // Cybersécurité
  {
    id: 'network-security',
    name: 'Sécurité Réseaux',
    category: 'cybersecurity',
    tag: 'Défense & Architecture',
    summary: 'Bonnes pratiques de sécurisation réseau, cloisonnement et durcissement.',
    relatedProjectIds: [],
  },
  {
    id: 'crypto-pki',
    name: 'Chiffrement & PKI',
    category: 'cybersecurity',
    tag: 'Cryptographie',
    summary: 'Notions de chiffrement, gestion des certificats et infrastructures à clés publiques.',
    relatedProjectIds: [],
  },
  {
    id: 'norms-sec',
    name: 'Normes & Bonnes Pratiques',
    category: 'cybersecurity',
    tag: 'Conformité & Hygiène',
    summary: 'Droit du numérique, bonnes pratiques de développement sécurisé et hygiène SI.',
    relatedProjectIds: [],
  },

  // Outils
  {
    id: 'git',
    name: 'Git',
    category: 'devtools',
    tag: 'Versioning',
    summary: 'Gestion de versions, branches collaboratives et suivi de livrables.',
    relatedProjectIds: [1, 2, 3, 4, 6, 7, 8],
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'devtools',
    tag: 'IDE',
    summary: 'Environnement quotidien pour le développement web, TypeScript et scripting.',
    relatedProjectIds: [3, 4, 6, 7, 8],
  },
  {
    id: 'oracle-sqldev',
    name: 'Oracle SQL Developer',
    category: 'devtools',
    tag: 'Outillage BDD',
    summary: 'Exploration, requêtage et mise au point de bases relationnelles.',
    relatedProjectIds: [],
  },
  {
    id: 'netbeans',
    name: 'NetBeans & Code::Blocks',
    category: 'devtools',
    tag: 'IDE Java / C',
    summary: 'Développement et débogage d’applications Java et C.',
    relatedProjectIds: [],
  },
];

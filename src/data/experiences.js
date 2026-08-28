import sagex3 from "../assets/technos/sagex3.png";
import l4g from "../assets/technos/l4g.png";

const experiences = [
    {
        id: 1,
        type: "stage",
        title: "Stage BUT2",
        company: "SRA Informatique",
        period: "2025 (12 semaines)",
        concept: "Première immersion dans Sage X3 : phase d'apprentissage, découverte de l'ERP et réalisation de mes premiers développements professionnels.",
        steps: [
            "Découverte",
            "Formation",
            "Premiers tickets",
            "Premiers développements"
        ],
        details: [
            "Découverte et formation à Sage X3 et au langage L4G",
            "Compréhension de l’architecture et du fonctionnement de Sage X3",
            "Traitement de premiers tickets clients",
            "Maintenance corrective et évolutive",
            "Participation au projet « Vertical Location »",
            "Développements spécifiques Sage X3",
            "Projet API / BI pour INDRA avec génération et export de données"
        ],
        technologies: [
            { name: "Sage X3", image: sagex3 },
            { name: "L4G", image: l4g }
        ]
    },
    {
        id: 2,
        type: "alternance",
        title: "Alternance BUT3",
        company: "SRA Informatique",
        period: "2025 - 2026",
        concept: "Montée en compétences progressive et gain significatif en autonomie dans l'analyse des besoins, la réalisation et la validation de développements complexes.",
        steps: [
            "Analyse du besoin",
            "Développement",
            "Tests",
            "Corrections",
            "Plus grande autonomie"
        ],
        details: [
            "Traitement autonome de demandes et tickets clients",
            "Maintenance corrective et évolutive avancée sur Sage X3",
            "Analyse fonctionnelle des besoins utilisateurs",
            "Développement de solutions et de spécifiques Sage X3",
            "Tests unitaires, corrections et validation des développements",
            "Évolutions majeures sur le projet « Vertical Location »",
            "Développements spécifiques pour un large portefeuille clients",
            "Projet Halbron : prise en charge complète du module SAV (gestion des Demandes de Service) de l'ERP"
        ],
        technologies: [
            { name: "Sage X3", image: sagex3 },
            { name: "L4G", image: l4g }
        ]
    }
];

export default experiences;

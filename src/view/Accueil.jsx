/*Accueil.jsx*/
import Header from "../component/header.jsx";

import moi from "../assets/moi.png"
import Apropos from "../assets/apropos3.jpg"
import { Link } from "react-router-dom";
import Footer from "../component/Footer.jsx";
import { useState } from "react";
import technologies from "../data/technologies.js";
import { motion, AnimatePresence } from "framer-motion";
import emailjs from 'emailjs-com';
import { useRef } from 'react';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import projets from "../data/projets.js";
import experiences from "../data/experiences.js";
import { FaGithub, FaLinkedin } from 'react-icons/fa';



function Presentation() {
    return (
        <motion.div
            id="content"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
        >
            <div className="hero-grid">
                <div className="blocPresentationPersonnel glass">
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Salut, je suis
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        HMIMDI Ayman
                    </motion.h2>
                    <motion.p
                        className="hero-subtitle"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                    >
                        Apprenti Développeur Full Stack
                    </motion.p>
                </div>

                <motion.div
                    className="containerPresentationPersonnel"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                >
                    <div className="image-overflow-container">
                        <img className="hero-image" src={moi} alt="Ayman HMIMDI" />
                    </div>
                </motion.div>
            </div>

            <motion.div
                className="LienGITLINKCV"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <a
                    href="https://fr.linkedin.com/in/ayman-hmimdi-93a712296"
                    target="_blank"
                    rel="noreferrer"
                    className="icon-link linkedin glass"
                >
                    <FaLinkedin />
                </a>

                <a className="monCV-btn" href="/CV/AymanCV.pdf" download>
                    Télécharger mon CV
                </a>

                <a
                    href="https://github.com/Lazmog"
                    target="_blank"
                    rel="noreferrer"
                    className="icon-link github glass"
                >
                    <FaGithub />
                </a>
            </motion.div>
        </motion.div>
    )
}

function AproposDeMoi() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    const cards = [
        {
            title: "Formation",
            icon: "school",
            text: "Étudiant en BUT Informatique à l'IUT Lyon 1, spécialité Réalisation d'Applications."
        },
        {
            title: "Expérience",
            icon: "work",
            text: "Stage de 12 semaines chez SRA Informatique sur l'ERP Sage X3."
        },
        {
            title: "Vision",
            icon: "security",
            text: "Passionné par la cybersécurité et le développement d'applications robustes."
        }
    ];

    return (
        <motion.section
            id="AproposDeMoi"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
            <motion.h2 variants={itemVariants} className="section-title">À propos de moi</motion.h2>

            <div className="apropos-grid">
                <motion.div variants={itemVariants} className="apropos-main-card glass">
                    <div className="apropos-image-wrapper">
                        <img src={Apropos} alt="Ayman" className="apropos-img-new" />
                        <div className="image-glow"></div>
                    </div>
                    <div className="apropos-bio">
                        <h3>Qui suis-je ?</h3>
                        <p>
                            Curieux, autonome et rigoureux, j'aime transformer des idées complexes en solutions numériques élégantes.
                            Mon parcours à l'IUT m'a permis de forger une base solide en développement, tout en nourrissant ma soif de défis techniques.
                        </p>
                        <motion.a
                            href="#containerContact"
                            className="btn-accent"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Discutons ensemble
                        </motion.a>
                    </div>
                </motion.div>

                <div className="apropos-info-cards">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            variants={itemVariants}
                            className="info-card glass"
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                        >
                            <div className="info-card-icon">
                                <span className="material-symbols-outlined">{card.icon}</span>
                            </div>
                            <h4>{card.title}</h4>
                            <p>{card.text}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.section>
    );
}

function MesCompetences() {
    const [filtreActif, setFiltreActif] = useState("Tous");

    const filtres = ["Tous", "Fullstack", "Frontend", "Backend", "ERP"];

    const technologiesFiltrees = technologies.filter(tech => {
        if (filtreActif === "Tous") return true;
        return tech.category.toLowerCase().includes(filtreActif.toLowerCase());
    });

    return (
        <motion.section
            id="MesCompetences"
            className="mesCompetencesContainer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <h2 className="section-title">Mes compétences</h2>

            <div className="filtreTechnos glass">
                {filtres.map((cat) => (
                    <h3 key={cat} onClick={() => setFiltreActif(cat)} className={filtreActif === cat ? "active" : ""}>
                        {cat}
                    </h3>
                ))}
            </div>

            <div className="mesCompetences">
                <AnimatePresence mode="popLayout">
                    {technologiesFiltrees.map((tech) => (
                        <motion.div
                            key={tech.title}
                            className="cardCompetences glass"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            whileHover={{
                                y: -5,
                                transition: { duration: 0.2 }
                            }}
                            transition={{ duration: 0.3 }}
                        >
                            <img src={tech.image} alt={tech.title} />
                            <p>{tech.title}</p>
                            <div className="skill-level-gauge" title={`${tech.level}%`}>
                                <motion.div
                                    className="skill-level-fill"
                                    initial={{ width: 0 }}
                                    whileInView={{ width: `${tech.level}%` }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
        </motion.section>
    );
}

function MesProjets() {
    const [projetActif, setProjetActif] = useState(null);
    const [filtreActif, setFiltreActif] = useState("Tous");

    const filtres = ["Tous", "Personnel", "Académique", "Professionnel"];

    const projetsFiltres = projets.filter((projet) => {
        if (filtreActif === "Tous") return true;
        return projet.category?.toLowerCase() === filtreActif.toLowerCase();
    });

    return (
        <motion.section
            id="MesProjets"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <h2 className="section-title">Mes projets</h2>
            <div className="filtreProjets glass">
                {filtres.map((cat) => (
                    <h3
                        key={cat}
                        onClick={() => setFiltreActif(cat)}
                        className={filtreActif === cat ? "active" : ""}
                    >
                        {cat}
                    </h3>
                ))}
            </div>
            <div className="MesProjetsContainer">
                {projetsFiltres.map((projet) => (
                    <motion.div
                        className="projetCard glass"
                        key={projet.id}
                        onClick={() => setProjetActif(projet)}
                        whileHover={{ y: -10 }}
                    >
                        <div className="project-img-wrapper">
                            <img src={projet.image} alt={projet.title} />
                        </div>
                        <h3>{projet.title}</h3>
                        <p className="project-category-tag">{projet.category}</p>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {projetActif && (
                    <motion.div
                        className="modalBackdrop"
                        onClick={() => setProjetActif(null)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="modalContent glass"
                            onClick={(e) => e.stopPropagation()}
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                        >
                            <button className="close-modal" onClick={() => setProjetActif(null)}>×</button>
                            <h1>{projetActif.title}</h1>

                            <Swiper
                                modules={[Navigation, Pagination]}
                                navigation
                                pagination={{ clickable: true }}
                                className="swiper"
                            >
                                {projetActif.images.map((img, index) => (
                                    <SwiperSlide key={index}>
                                        <img src={img} alt={`${projetActif.title} ${index + 1}`} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>

                            <div className="modal-info-grid">
                                <div className="descriptionProjet">
                                    <h3>Description</h3>
                                    <p>{projetActif.description}</p>
                                </div>

                                <div className="technologiesUtiliser">
                                    <h3>Technologies</h3>
                                    <div className="technos-list">
                                        {projetActif.technologiesUtiliser.map((logo, idx) => (
                                            <img
                                                key={idx}
                                                src={logo}
                                                alt="tech"
                                                className="tech-logo"
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {projetActif?.competencesAC?.length > 0 && (
                                <div className="competencesRA">
                                    <h3>Compétences & AC du BUT</h3>
                                    <div className="competences-list">
                                        {projetActif.competencesAC.map((item, idx) => (
                                            <div key={idx} className="competence-item">
                                                <strong>{item.competence}</strong>
                                                <p>{item.ac}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="modal-actions">
                                {projetActif.github && (
                                    <a href={projetActif.github} target="_blank" rel="noreferrer" className="modal-btn github">
                                        <FaGithub /> GitHub
                                    </a>
                                )}

                                {projetActif.site && (
                                    <a className="modal-btn site" href={projetActif.site} target="_blank" rel="noreferrer">
                                        Voir le site
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.section>
    );
}

function MesExperiences() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15
            }
        }
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <motion.section
            id="MesExperiences"
            className="mesExperiencesContainer"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
        >
            <motion.h2 variants={itemVariants} className="section-title">Expériences</motion.h2>

            {/* Section Ma progression */}
            <motion.div variants={itemVariants} className="progression-summary glass">
                <div className="progression-header">
                    <span className="material-symbols-outlined icon-trending">insights</span>
                    <h3>Ma progression & Montée en compétences</h3>
                </div>
                <p className="progression-text">
                    Lors de mon stage, j'avais encore besoin d'accompagnement pour comprendre l'environnement Sage X3 et identifier les traitements à modifier, alors que pendant mon alternance j'ai progressivement appris à analyser les demandes et à prendre en charge des développements avec davantage d'autonomie.
                </p>
                <div className="progression-indicators">
                    <div className="indicator-item">
                        <div className="indicator-meta">
                            <span className="indicator-label">Stage BUT2</span>
                            <span className="indicator-status">Apprentissage & Découverte</span>
                        </div>
                        <div className="indicator-track">
                            <motion.div 
                                className="indicator-fill stage-fill" 
                                initial={{ width: 0 }}
                                whileInView={{ width: "45%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
                            />
                        </div>
                    </div>
                    <div className="indicator-item">
                        <div className="indicator-meta">
                            <span className="indicator-label">Alternance BUT3</span>
                            <span className="indicator-status">Autonomie & Spécifiques ERP</span>
                        </div>
                        <div className="indicator-track">
                            <motion.div 
                                className="indicator-fill alternance-fill"
                                initial={{ width: 0 }}
                                whileInView={{ width: "95%" }}
                                viewport={{ once: true }}
                                transition={{ duration: 1.2, ease: "easeOut", delay: 0.4 }}
                            />
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Grid des deux expériences */}
            <div className="experiences-grid">
                {experiences.map((exp) => (
                    <motion.div
                        key={exp.id}
                        variants={itemVariants}
                        className="experience-card glass"
                        whileHover={{ y: -8, transition: { duration: 0.2 } }}
                    >
                        <div className="card-header-exp">
                            <span className="badge-period glass">{exp.period}</span>
                            <span className="company-logo-text">{exp.company}</span>
                        </div>
                        
                        <h3 className="exp-title">{exp.title}</h3>
                        <p className="exp-concept">{exp.concept}</p>

                        {/* Timeline / Stepper de progression */}
                        <div className="exp-stepper">
                            <div className="stepper-line">
                                <motion.div 
                                    className="stepper-line-progress"
                                    initial={{ scaleX: 0 }}
                                    whileInView={{ scaleX: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
                                />
                            </div>
                            <div className="steps-container">
                                {exp.steps.map((step, idx) => (
                                    <div key={idx} className="step-item">
                                        <div className="step-circle glass">
                                            <span className="step-number">{idx + 1}</span>
                                        </div>
                                        <span className="step-label">{step}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Liste des détails / missions */}
                        <div className="exp-details">
                            <h4>Missions clés :</h4>
                            <ul>
                                {exp.details.map((detail, idx) => (
                                    <li key={idx}>
                                        <span className="material-symbols-outlined check-icon">check_circle</span>
                                        <p>{detail}</p>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Technologies utilisées */}
                        <div className="exp-tech-footer">
                            <span className="tech-footer-label">Technologies</span>
                            <div className="tech-badge-list">
                                {exp.technologies.map((tech, idx) => (
                                    <div key={idx} className="tech-badge glass" title={tech.name}>
                                        <img src={tech.image} alt={tech.name} />
                                        <span>{tech.name}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </motion.section>
    );
}

function Contact() {
    const form = useRef();
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const USER_ID = import.meta.env.VITE_EMAILJS_USER_ID;

    const [notification, setNotification] = useState({ show: false, message: "", type: "" });

    // Initialisation d'EmailJS avec la clé publique
    emailjs.init(USER_ID);

    const showNotification = (message, type) => {
        setNotification({ show: true, message, type });
        setTimeout(() => {
            setNotification({ show: false, message: "", type: "" });
        }, 5000);
    };

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            SERVICE_ID,
            TEMPLATE_ID,
            form.current,
            USER_ID
        ).then((result) => {
            showNotification("Message envoyé avec succès !", "success");
            e.target.reset();
        }, (error) => {
            showNotification("Erreur lors de l'envoi du message.", "error");
        });
    };

    return (
        <motion.section
            id="containerContact"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
        >
            <AnimatePresence>
                {notification.show && (
                    <motion.div
                        className={`custom-notification ${notification.type}`}
                        initial={{ opacity: 0, x: 50, scale: 0.9 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: 50, scale: 0.9 }}
                        transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    >
                        <span className="material-symbols-outlined notification-icon">
                            {notification.type === "success" ? "check_circle" : "error"}
                        </span>
                        {notification.message}
                    </motion.div>
                )}
            </AnimatePresence>

            <h2 className="section-title">Contactez-moi</h2>
            <div className="contact-wrapper glass">
                <div className="contact-info">
                    <h3>Discutons de votre projet</h3>
                    <p>N'hésitez pas à me contacter directement par e-mail ou via ce formulaire.</p>
                    <div className="email-badge glass">
                        <span className="material-symbols-outlined">mail</span>
                        ayman.hmimdi300@gmail.com
                    </div>
                </div>
                <form className="formContact" ref={form} onSubmit={sendEmail}>
                    <div className="form-group">
                        <input type="text" name="user_name" placeholder="Votre nom" required />
                    </div>
                    <div className="form-group">
                        <input type="email" name="user_email" placeholder="Votre e-mail" required />
                    </div>
                    <div className="form-group">
                        <textarea name="message" placeholder="Votre message" required></textarea>
                    </div>
                    <motion.button
                        type="submit"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        Envoyer le message
                    </motion.button>
                </form>
            </div>
        </motion.section>
    )
}

function Accueil() {

    return (
        <>
            <Header />
            <main>
                <Presentation />
                <AproposDeMoi />
                <MesCompetences />
                <MesProjets />
                <MesExperiences />
                <Contact />
            </main>
            <Footer />
        </>
    )
}

export default Accueil

/*Accueil.jsx*/
import Header from "../component/header.jsx";

import moi from "../assets/moi.png"
import Apropos from "../assets/apropos2.png"
import {Link} from "react-router-dom";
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
import { FaGithub, FaLinkedin } from 'react-icons/fa';



function Presentation(){
    return (
        <>
            <div id="content">
                <div className="blocPresentationPersonnel">
                    <p>Salut, je suis</p>
                    <h2>HMIMDI Ayman</h2>
                    <p>Apprenti Développeur Full Stack</p>
                </div>
                <div className="containerPresentationPersonnel">
                    <img className="" src={moi} alt=""/>
                </div>
                <div className="LienGITLINKCV">
                    {/* LinkedIn */}
                    <a
                        href="https://fr.linkedin.com/in/ayman-hmimdi-93a712296"
                        target="_blank"
                        rel="noreferrer"
                        className="icon linkedin"
                    >
                        <FaLinkedin />
                    </a>

                    {/* CV */}
                    <a className="monCV" href="/CV/AymanCV.pdf" download>
                        Télécharger mon CV
                    </a>

                    {/* GitHub */}
                    <a
                        href="https://github.com/Lazmog"
                        target="_blank"
                        rel="noreferrer"
                        className="icon github"
                    >
                        <FaGithub />
                    </a>
                </div>

            </div>
        </>

    )
}

function AproposDeMoi() {
    return (
        <>
            <div id="AproposDeMoi">
                <h2>A propos de moi</h2>
                <div className="AproposDeMoiDetails">
                    <p>
                        Passionné par la programmation et la sécurité informatique, je suis actuellement étudiant en BUT
                        Informatique à l’IUT Lyon 1, spécialisation Réalisation d’Applications.
                        Curieux, autonome et rigoureux, j’aime relever des défis et approfondir mes
                        connaissances au fil des projets.
                        Lors de mon stage de 12 semaines chez SRA Informatique, j’ai eu l’opportunité de travailler sur
                        le développement d’un ERP sous Sage X3, ce qui m’a permis de renforcer ma logique de
                        programmation et de découvrir un environnement professionnel exigeant.
                        Si mon parcours est aujourd’hui orienté développement, je vise à me spécialiser à terme dans la
                        cybersécurité, un domaine qui me passionne et dans lequel je souhaite m’investir pleinement.
                    </p>
                    <img src={Apropos} alt=""/>
                </div>
                <a href="#containerContact">Contactez moi</a>
            </div>
        </>
    )
}

function MesCompetences() {
    const [filtreActif, setFiltreActif] = useState("Tous");

    const filtres = ["Tous", "Fullstack", "Frontend", "Backend", "ERP"];

    const technologiesFiltrees = technologies.filter(tech => {
        if (filtreActif === "Tous") return true;
        return tech.category.toLowerCase().includes(filtreActif.toLowerCase());
    });

    return (
        <motion.div
            className="mesCompetencesContainer"
            layout // ← ici pour animer les changements de taille du container
        >
            <h2>Mes compétences</h2>

            <div className="filtreTechnos">
                {filtres.map((cat) => (
                    <h3 key={cat} onClick={() => setFiltreActif(cat)} className={filtreActif === cat ? "active" : ""}>
                        {cat}
                    </h3>
                ))}
            </div>

            <motion.div className="mesCompetences" layout>
                <AnimatePresence>
                    {technologiesFiltrees.map((tech) => (
                        <motion.div
                            key={tech.title}
                            className="cardCompetences"
                            layout // ← ici aussi
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -30 }}
                            transition={{ duration: 0.4, ease: "easeOut" }}
                        >
                            <img src={tech.image} alt={tech.title} />
                            <p>{tech.title}</p>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </motion.div>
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
        <div id="MesProjets">
            <h2>Mes projets</h2>
            <div className="filtreProjets">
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
                    <div
                        className="projetCard"
                        key={projet.id}
                        onClick={() => setProjetActif(projet)}
                    >
                        <img src={projet.image} alt={projet.title} />
                        <h3>{projet.title}</h3>
                    </div>
                ))}
            </div>

            {projetActif && (
                <div className="modalBackdrop" onClick={() => setProjetActif(null)}>
                    <div
                        className="modalContent"
                        onClick={(e) => e.stopPropagation()} // Évite la fermeture si on clique dans la modale
                    >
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

                        <div className="descriptionProjet">
                            <h3>Description</h3>
                            <hr/>
                            <p>{projetActif.description}</p>
                        </div>

                        <div className="technologiesUtiliser">
                            <h3>Technologies utilisées</h3>
                            <hr/>
                            <div className="technos-list">
                                {projetActif.technologiesUtiliser.map((logo, idx) => (
                                    <img
                                        key={idx}
                                        src={logo}
                                        alt={`Logo ${idx}`}     // → ou mieux : alt descriptif si tu as le nom
                                        className="tech-logo"
                                    />
                                ))}
                            </div>
                        </div>

                        {projetActif?.competencesAC?.length > 0 && (
                            <div className="competencesRA">
                                <h3>Compétences & AC du BUT</h3>
                                <hr />
                                <ul>
                                    {projetActif.competencesAC.map((item, idx) => (
                                        <li key={idx}>
                                            <strong>{item.competence}</strong> — {item.ac}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {projetActif.github && (
                            <a href={projetActif.github} target="_blank" rel="noreferrer">
                                Voir sur Git
                            </a>
                        )}

                        {projetActif.site && (
                            <a className="lienSite" href={projetActif.site} target="_blank" rel="noreferrer">
                                Lien du site
                            </a>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

function Contact() {
    const form = useRef();
    const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const USER_ID = import.meta.env.VITE_EMAILJS_USER_ID;

    const sendEmail = (e) => {
        e.preventDefault();

        emailjs.sendForm(
            SERVICE_ID,
            TEMPLATE_ID,
            form.current,
            USER_ID
        ).then((result) => {
            console.log(result.text);
            alert("Message envoyé !");
        }, (error) => {
            console.log(error.text);
            alert("Erreur lors de l'envoi du message.");
        });

        e.target.reset();
    };

    return (
        <>
            <div id="containerContact">
                <h2>Contactez moi</h2>
                <div className="infoContact">
                    <p>Contactez-moi ou envoyez-moi un e-mail directement à <span
                        className="infoEmail">ayman.hmimdi300@gmail.com</span></p>
                </div>
                <form className="formContact" ref={form} onSubmit={sendEmail}>
                    <input type="text" name="user_name" placeholder="Votre nom" required />
                    <input type="email" name="user_email" placeholder="Votre e-mail" required />
                    <textarea name="message" cols="30" rows="10" placeholder="Votre message"></textarea>
                    <button type="submit">Envoyez un message</button>
                </form>
            </div>
        </>
    )
}

function Accueil() {

    return (
        <>
            <Header/>
            <Presentation/>
            <AproposDeMoi/>
            <MesCompetences/>
            <MesProjets/>
            <Contact/>
            <Footer/>
        </>
    )
}

export default Accueil

/*Header.jsx*/
import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import '../index.css'

function Header() {

    const [scrolled, setScrolled] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Charger le thème enregistré (facultatif mais conseillé)
    useEffect(() => {
        const storedTheme = localStorage.getItem("theme");
        if (storedTheme === "dark") {
            setDarkMode(true);
            document.body.classList.add("dark-theme");
        }
    }, []);

    // Appliquer le thème au <body> et sauvegarder le choix
    useEffect(() => {
        if (darkMode) {
            document.body.classList.add("dark-theme");
            localStorage.setItem("theme", "dark");
        } else {
            document.body.classList.remove("dark-theme");
            localStorage.setItem("theme", "light");
        }
    }, [darkMode]);

    return (
        <>
            <header className={scrolled ? "header scrolled" : "header"}>
                <a className="logo" href="#content">Ayman</a>
                <nav className="navbar">
                    <a href="#AproposDeMoi">À propos</a>
                    <a href="#MesProjets">Mes projets</a>
                    <a href="#containerContact">Contact</a>
                </nav>
                <span
                    className="material-symbols-outlined"
                    onClick={() => setDarkMode(prev => !prev)}
                    title="Changer le thème"
                    style={{userSelect: "none", cursor: "pointer"}}
                >
                {darkMode ? "brightness_5" : "brightness_4"}
            </span>
            </header>
        </>
    )
}

export default Header

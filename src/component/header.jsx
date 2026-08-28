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

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    return (
        <header className={`${scrolled ? "header scrolled" : "header"} ${mobileMenuOpen ? "menu-open" : ""}`}>
            <div className="header-container glass">
                <a className="logo" href="#content" onClick={() => setMobileMenuOpen(false)}>Ayman</a>

                {/* Desktop Navbar */}
                <nav className="navbar desktop-only">
                    <a href="#AproposDeMoi">À propos</a>
                    <a href="#MesCompetences">Mes compétences</a>
                    <a href="#MesProjets">Mes projets</a>
                    <a href="#MesExperiences">Expériences</a>
                    <a href="#containerContact">Contact</a>
                </nav>

                <div className="header-actions">
                    <div
                        className="theme-toggle"
                        onClick={() => setDarkMode(prev => !prev)}
                        title="Changer le thème"
                    >
                        <span className="material-symbols-outlined">
                            {darkMode ? "brightness_5" : "brightness_4"}
                        </span>
                    </div>

                    {/* Hamburger Menu Icon */}
                    <div
                        className="hamburger"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <span className="material-symbols-outlined">
                            {mobileMenuOpen ? "close" : "menu"}
                        </span>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Drawer */}
            <div className={`mobile-nav glass ${mobileMenuOpen ? "open" : ""}`}>
                <nav>
                    <a href="#AproposDeMoi" onClick={() => setMobileMenuOpen(false)}>À propos</a>
                    <a href="#MesCompetences" onClick={() => setMobileMenuOpen(false)}>Mes compétences</a>
                    <a href="#MesProjets" onClick={() => setMobileMenuOpen(false)}>Mes projets</a>
                    <a href="#MesExperiences" onClick={() => setMobileMenuOpen(false)}>Expériences</a>
                    <a href="#containerContact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
                </nav>
            </div>
        </header>
    )
}

export default Header

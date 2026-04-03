//Footer.jsx
import { Link } from 'react-router-dom';
import '../index.css'

function Footer() {
    return (
        <footer className="footer glass">
            <div className="footer-content">
                <div className="footer-top">
                    <h1>Ayman</h1>
                    <div className="footer-links">
                        <a href="#AproposDeMoi">À propos</a>
                        <a href="#MesCompetences">Mes compétences</a>
                        <a href="#MesProjets">Projets</a>
                        <a href="#containerContact">Contact</a>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>© {new Date().getFullYear()} Réalisé par <span>Ayman HMIMDI</span></p>
                </div>
            </div>
        </footer>
    );
}

export default Footer

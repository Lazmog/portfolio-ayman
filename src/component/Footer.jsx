//Footer.jsx
import { Link } from 'react-router-dom';
import '../index.css'

function Footer() {

    return (
        <>
            <footer>
                <div className="containerFooter">
                    <h1>by Ayman.</h1>
                    <div className="lienFooter">
                        <a href="#AproposDeMoi">A propos</a>
                        <a href="#containerContact">Contact</a>
                    </div>
                    <p><span>© Ayman.</span> All rights reserved</p>
                </div>
            </footer>
        </>
    )
}

export default Footer

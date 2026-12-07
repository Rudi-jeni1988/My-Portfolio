
import { useState } from 'react';

function Navbar() {

    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="navbar navbar-expand-lg portfolio-navbar fixed-top">

            <div className="container">

                {/* Logo */}
                <a className="navbar-brand portfolio-logo" href="#home" onClick={closeMenu}>
                    RJ<span>.</span>
                </a>

                {/* Mobile Toggle Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle navigation"
                    aria-expanded={menuOpen}
                >
                    <i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
                </button>

                {/* Navigation Links */}
                <div className={`collapse navbar-collapse ${menuOpen ? 'show' : ''}`}>

                    <ul className="navbar-nav ms-auto align-items-lg-center">

                        <li className="nav-item">
                            <a className="nav-link active" href="#home" onClick={closeMenu}>
                                Home
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#about" onClick={closeMenu}>
                                About
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#skills" onClick={closeMenu}>
                                Skills
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#experience" onClick={closeMenu}>
                                Experience
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#projects" onClick={closeMenu}>
                                Projects
                            </a>
                        </li>

                        <li className="nav-item">
                            <a className="nav-link" href="#contact" onClick={closeMenu}>
                                Contact
                            </a>
                        </li>

                        <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
                            <a className="btn resume-btn" href="/resume/resume.pdf" download>
                                Download CV <i className="bi bi-download ms-1"></i>
                            </a>
                        </li>

                    </ul>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;

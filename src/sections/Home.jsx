
function Home() {
    return (
        <section id="home" className="home-section">
            <svg
                className="home-abstract-bg"
                viewBox="0 0 1440 900"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
            >
                <defs>
                    <linearGradient id="facetDark" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#181818" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#080808" stopOpacity="0.2" />
                    </linearGradient>
                    <linearGradient id="facetCrimson" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#EB024B" stopOpacity="0.18" />
                        <stop offset="100%" stopColor="#EB024B" stopOpacity="0.02" />
                    </linearGradient>
                    <radialGradient id="crimsonGlow" cx="78%" cy="42%" r="42%">
                        <stop offset="0%" stopColor="#EB024B" stopOpacity="0.18" />
                        <stop offset="60%" stopColor="#EB024B" stopOpacity="0.04" />
                        <stop offset="100%" stopColor="#080808" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Ambient glow */}
                <rect width="1440" height="900" fill="url(#crimsonGlow)" />

                {/* Large abstract faceted polygons */}
                <polygon points="820,0 1440,0 1440,560 1040,340" fill="url(#facetDark)" />
                <polygon points="1040,340 1440,560 1440,900 760,900" fill="#111111" fillOpacity="0.85" />
                <polygon points="940,0 1280,0 1040,340 780,180" fill="url(#facetCrimson)" />
                <polygon points="0,680 420,900 0,900" fill="#121212" fillOpacity="0.8" />
                <polygon points="180,0 560,0 320,240 0,140" fill="#101010" fillOpacity="0.7" />

                {/* Crisp geometric wireframe lines & accent triangles */}
                <polygon
                    points="940,120 1320,260 1100,590"
                    fill="none"
                    stroke="#EB024B"
                    strokeOpacity="0.24"
                    strokeWidth="1.5"
                />
                <polygon
                    points="860,260 1210,160 1260,520"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeOpacity="0.06"
                    strokeWidth="1"
                />
                <line x1="680" y1="900" x2="1440" y2="180" stroke="#EB024B" strokeOpacity="0.14" strokeWidth="1" />
                <line x1="0" y1="540" x2="640" y2="900" stroke="#FFFFFF" strokeOpacity="0.05" strokeWidth="1" />

                {/* Minimal geometric accent nodes */}
                <rect
                    x="1085"
                    y="155"
                    width="18"
                    height="18"
                    transform="rotate(45 1094 164)"
                    fill="none"
                    stroke="#EB024B"
                    strokeOpacity="0.4"
                    strokeWidth="1.5"
                />
                <circle cx="940" cy="120" r="4" fill="#EB024B" fillOpacity="0.55" />
                <circle cx="1100" cy="590" r="4" fill="#EB024B" fillOpacity="0.4" />
                <circle cx="1320" cy="260" r="3" fill="#FFFFFF" fillOpacity="0.25" />
            </svg>
            <div className="container">
                <div className="row align-items-center min-vh-100">

                    <div className="col-lg-8">
                        <p className="home-subtitle">
                            HELLO, WELCOME TO MY PORTFOLIO
                        </p>

                        <h1 className="home-title">
                            Hi, I'm <span>Rudith Jenifa</span>
                        </h1>

                        <h2 className="home-role">
                            Senior Frontend Developer (React, Angular, JavaScript)
                        </h2>

                        <p className="home-description">
                            Senior Frontend Developer with 10+ years of experience building
                            responsive, user-friendly web applications with React.js, Angular,
                            TypeScript, and modern UI technologies.
                        </p>

                        <div className="home-buttons">
                            <a href="#projects" className="btn primary-btn">
                                Explore My Work
                                <i className="bi bi-arrow-right ms-2"></i>
                            </a>

                            <a href="#contact" className="btn outline-btn">
                                Contact Me
                            </a>
                        </div>

                        <div className="home-social">
                            <span>Connect with me:</span>

                            <a
                                href="https://www.linkedin.com/in/rudith-jenifa-bb2117210"
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                            >
                                <i className="bi bi-linkedin"></i>
                            </a>

                            <a href="tel:+919884658289" aria-label="Phone">
                                <i className="bi bi-telephone"></i>
                            </a>

                            <a href="mailto:rudi.jeni@gmail.com" aria-label="Email">
                                <i className="bi bi-envelope"></i>
                            </a>
                        </div>
                    </div>

                    <div className="col-lg-4 text-center">
                        <div className="home-design">
                            <div className="home-circle">
                                <span>RJ</span>
                            </div>
                            <div className="home-decoration decoration-one"></div>
                            <div className="home-decoration decoration-two"></div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default Home;

function Footer() {
    return (
        <footer className="portfolio-footer">
            <div className="container">
                <div className="footer-content">
                    <a className="portfolio-logo" href="#home">
                        RJ<span>.</span>
                    </a>

                    <p className="footer-copy mb-0">
                        © {new Date().getFullYear()} Rudith Jenifa A. Senior Frontend Developer.
                    </p>

                    <div className="footer-social">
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
            </div>
        </footer>
    );
}

export default Footer;

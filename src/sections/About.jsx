
function About() {
    return (
        <section id="about" className="about-section">
            <div className="container">

                <div className="section-heading text-center">
                    <p className="section-subtitle">GET TO KNOW ME</p>
                    <h2>About <span>Me</span></h2>
                    <div className="heading-line"></div>
                </div>

                <div className="row align-items-center mt-5">

                    <div className="col-lg-5 mb-4 mb-lg-0">
                        <div className="about-card">
                            <div className="about-initials">RJ</div>
                            <h3>Web & UI Developer</h3>
                            <p>Turning ideas into interactive web experiences.</p>

                            <div className="about-card-line"></div>

                            <div className="about-info">
                                <p><i className="bi bi-code-slash"></i> Web Development</p>
                                <p><i className="bi bi-palette"></i> UI Development</p>
                                <p><i className="bi bi-laptop"></i> Responsive Design</p>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7">
                        <div className="about-content">
                            
                            <h3>
                                Senior Frontend Developer with
                                <span> 10+ Years of Experience</span>
                            </h3>

                            <p>
                                I am a Senior Frontend Developer with over 10 years of
                                experience in building responsive websites and
                                user-friendly web applications.
                            </p>

                            <p>
                                My expertise includes React.js, Angular, JavaScript,
                                TypeScript, HTML5, CSS3, SCSS, Bootstrap, jQuery
                                and Kendo UI. I specialize in creating reusable UI
                                components and converting Figma, Adobe XD and
                                Photoshop designs into pixel-perfect interfaces.
                            </p>

                            <p>
                                I also have experience with REST API integration,
                                Webflow CMS, performance optimization, accessibility,
                                SEO and Agile/Scrum development processes.
                            </p>

                            <p>
                                I continuously explore modern technologies and
                                AI-assisted development tools to improve my
                                development workflow.
                            </p>


                            <div className="about-highlights">
                                <div>
                                    <h4>10+</h4>
                                    <p>Years of Experience</p>
                                </div>

                                <div>
                                    <h4>UI</h4>
                                    <p>Design & Development</p>
                                </div>

                                <div>
                                    <h4>Web</h4>
                                    <p>Application Development</p>
                                </div>
                            </div>

                            <a href="#contact" className="btn primary-btn mt-3">
                                Let's Connect
                                <i className="bi bi-arrow-right ms-2"></i>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

export default About;

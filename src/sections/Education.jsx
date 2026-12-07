const educationList = [
    {
        degree: 'Master of Business Administration (MBA), General',
        institution: 'Alagappa University',
        year: '2012',
        icon: 'bi-mortarboard',
    },
    {
        degree: 'B.E., Electronics and Communication Engineering',
        institution: 'Roever Engineering College, Perambalur',
        year: '2009',
        icon: 'bi-cpu',
    },
];

function Education() {
    return (
        <section id="education" className="education-section">
            <div className="container">
                <div className="section-heading text-center">
                    <p className="section-subtitle">ACADEMIC BACKGROUND</p>
                    <h2>
                        My <span>Education</span>
                    </h2>
                    <div className="heading-line"></div>
                </div>

                <div className="row g-4 mt-2 justify-content-center">
                    {educationList.map((edu) => (
                        <div className="col-md-6" key={edu.degree}>
                            <div className="portfolio-card education-card h-100">
                                <div className="education-top">
                                    <div className="card-icon mb-0">
                                        <i className={`bi ${edu.icon}`}></i>
                                    </div>
                                    <span className="experience-period">{edu.year}</span>
                                </div>
                                <h3>{edu.degree}</h3>
                                <p className="mb-0">
                                    <i className="bi bi-geo-alt me-2"></i>
                                    {edu.institution}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Education;

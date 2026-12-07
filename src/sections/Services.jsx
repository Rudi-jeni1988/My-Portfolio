const services = [
    {
        icon: 'bi-window-stack',
        title: 'Web Application Development',
        description:
            'Building responsive, scalable web applications using React.js, Angular, TypeScript, JavaScript (ES6), and Kendo UI with REST API integration.',
    },
    {
        icon: 'bi-vector-pen',
        title: 'Design to Pixel-Perfect UI',
        description:
            'Converting Figma, Adobe XD, and Photoshop designs into clean, cross-browser compatible interfaces using HTML5, CSS3, SCSS, and Bootstrap.',
    },
    {
        icon: 'bi-layers',
        title: 'Webflow & CMS Development',
        description:
            'Designing and maintaining Webflow CMS collections, dynamic pages, and WordPress websites tailored for maintainability and speed.',
    },
    {
        icon: 'bi-grid-1x2',
        title: 'Reusable UI & Theming',
        description:
            'Architecting reusable UI component libraries, advanced data grids, interactive dashboards, and dynamic dark/light mode theming with SCSS.',
    },
    {
        icon: 'bi-speedometer2',
        title: 'SEO, Accessibility & Speed',
        description:
            'Validating and optimizing websites with W3C Validator and Google PageSpeed Insights to improve usability, accessibility, and search visibility.',
    },
    {
        icon: 'bi-kanban',
        title: 'Agile Frontend Delivery',
        description:
            'Collaborating in Agile, Scrum, and SAFe teams across sprint planning, user story implementation, pull requests, code reviews, and releases.',
    },
];

function Services() {
    return (
        <section id="services" className="services-section">
            <div className="container">
                <div className="section-heading text-center">
                    <p className="section-subtitle">WHAT I OFFER</p>
                    <h2>
                        My <span>Services</span>
                    </h2>
                    <div className="heading-line"></div>
                </div>

                <div className="row g-4 mt-2">
                    {services.map((service) => (
                        <div className="col-md-6 col-lg-4" key={service.title}>
                            <div className="portfolio-card service-card h-100">
                                <div className="card-icon">
                                    <i className={`bi ${service.icon}`}></i>
                                </div>
                                <h3>{service.title}</h3>
                                <p>{service.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Services;

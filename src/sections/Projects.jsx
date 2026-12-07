import { useState } from 'react';

const projects = [
    {
        title: 'HNCareConnect & Patient Management',
        company: 'Paix Services',
        category: 'Web Applications',
        description:
            'Clinical and patient management web applications built with reusable Angular components in TypeScript, interactive dashboards, and .NET Web API REST integration.',
        tech: ['Angular', 'TypeScript', 'SCSS', 'Bootstrap', '.NET Web API'],
    },
    {
        title: 'Paix Services & Packathon',
        company: 'Paix Services',
        category: 'Websites & CMS',
        description:
            'Responsive, pixel-perfect web experiences converted from Figma designs using Webflow CMS collections, dynamic pages, and custom interactive modules.',
        tech: ['Webflow', 'HTML5', 'CSS3', 'JavaScript', 'Figma'],
    },
    {
        title: 'Enterprise Suite (SMCO, Seal, IOS, OARM, KPI)',
        company: 'MSC Technology',
        category: 'Web Applications',
        description:
            'Enterprise web applications featuring advanced Kendo UI data grids with filtering, sorting, frozen columns, column reordering, and dynamic SCSS dark/light theming.',
        tech: ['Kendo UI', 'SCSS', 'JavaScript', 'jQuery', '.NET MVC'],
    },
    {
        title: 'SIMATS Transport, Stay & KRP School',
        company: 'SIMATS Engineering',
        category: 'Websites & CMS',
        description:
            'Mobile-friendly institutional websites converted from Figma designs with a focus on accessibility, usability, and cross-device compatibility on a PHP backend.',
        tech: ['HTML5', 'CSS3', 'Bootstrap', 'jQuery', 'PHP'],
    },
    {
        title: 'IFERP, SAIRAP, WCASET & Researchers Gallery',
        company: 'Technoarete R&D Association',
        category: 'Websites & CMS',
        description:
            'SEO-friendly conference and research portals validated with W3C Validator and Google PageSpeed Insights, paired with responsive HTML email templates.',
        tech: ['HTML5', 'CSS3', 'Bootstrap', 'SEO', 'PHP'],
    },
    {
        title: 'Financial & Forex Web Platforms',
        company: 'Innoblitz Technologies',
        category: 'Websites & CMS',
        description:
            'Responsive financial and forex websites, promotional landing pages, and newsletters crafted from Adobe Photoshop layouts with W3C validation.',
        tech: ['HTML5', 'CSS3', 'jQuery', 'Photoshop', 'PHP'],
    },
];

const categories = ['All', 'Web Applications', 'Websites & CMS'];

function Projects() {
    const [activeCategory, setActiveCategory] = useState('All');

    const filteredProjects =
        activeCategory === 'All'
            ? projects
            : projects.filter((project) => project.category === activeCategory);

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <div className="section-heading text-center">
                    <p className="section-subtitle">SELECTED WORK</p>
                    <h2>
                        Featured <span>Projects</span>
                    </h2>
                    <div className="heading-line"></div>
                </div>

                <div className="project-filters">
                    {categories.map((category) => (
                        <button
                            key={category}
                            type="button"
                            className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
                            onClick={() => setActiveCategory(category)}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                <div className="row g-4 mt-2">
                    {filteredProjects.map((project) => (
                        <div className="col-md-6 col-lg-4" key={project.title}>
                            <div className="portfolio-card project-card h-100">
                                <div className="project-meta">
                                    <span className="project-company">{project.company}</span>
                                    <span className="project-category">{project.category}</span>
                                </div>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="skill-tags mt-auto">
                                    {project.tech.map((item) => (
                                        <span className="skill-tag" key={item}>
                                            {item}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Projects;

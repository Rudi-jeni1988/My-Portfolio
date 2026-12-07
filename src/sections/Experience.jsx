const experiences = [
    {
        role: 'Senior Software Engineer - Frontend (Webflow and Angular)',
        company: 'Paix Services, Chennai',
        period: 'Dec 2024 - Mar 2026',
        focus: 'Web Application Development',
        highlights: [
            'Developed responsive, scalable web applications using HTML5, CSS3, SCSS, Bootstrap, JavaScript, Webflow, and Angular.',
            'Converted Figma designs into pixel-perfect, production-ready interfaces with cross-browser compatibility.',
            'Designed and maintained Webflow CMS collections, dynamic pages, interactive forms, dashboards, and reusable UI components.',
            'Built reusable Angular components in TypeScript and integrated REST APIs on a .NET Web API backend using Git and Azure DevOps (TFS/VSTS).',
        ],
        projects: [
            'Paix Services',
            'Packathon',
            'HNCareConnect Clinical App',
            'Patient Management Application',
        ],
    },
    {
        role: 'Web Developer',
        company: 'SIMATS Engineering, Chennai',
        period: 'Jan 2024 - Nov 2024',
        focus: 'Website Development',
        highlights: [
            'Developed responsive, mobile-friendly web applications using HTML5, CSS3, JavaScript, jQuery, and Bootstrap.',
            'Converted Figma designs into pixel-perfect, cross-device compatible interfaces.',
            'Improved website usability, accessibility, and user experience on websites running on a PHP backend.',
        ],
        projects: ['SIMATS Transport', 'SIMATS Stay', 'KRP School'],
    },
    {
        role: 'Senior Frontend Developer (UI Developer)',
        company: 'MSC Technology, Chennai',
        period: 'Apr 2020 - Sep 2023',
        focus: 'Web Application Development',
        highlights: [
            'Designed and developed enterprise web applications using HTML5, SCSS, Bootstrap, JavaScript, jQuery, and Kendo UI on a .NET MVC backend.',
            'Converted Adobe XD wireframes into responsive interfaces and implemented dynamic dark and light mode theming using SCSS variables.',
            'Built advanced Kendo UI data grids with filtering, sorting, frozen columns, and column reordering alongside reusable UI components.',
            'Participated in Agile/Scrum ceremonies and managed source control, pull requests, and releases via Git and Azure DevOps (TFS/VSTS).',
        ],
        projects: ['SMCO', 'Seal', 'IOS', 'OARM', 'KPI applications'],
    },
    {
        role: 'Frontend Developer (Web Designer)',
        company: 'Technoarete Research and Development Association, Chennai',
        period: 'Jun 2017 - Apr 2020',
        focus: 'Website Development',
        highlights: [
            'Developed responsive, SEO-friendly web applications using HTML5, CSS3, JavaScript, Bootstrap, and jQuery on a PHP backend.',
            'Designed and developed HTML email templates for marketing campaigns and events.',
            'Validated and optimized websites using W3C Validator and Google PageSpeed Insights.',
        ],
        projects: [
            'IFERP',
            'SAIRAP',
            'International Conference Alert',
            'WCASET',
            'Researchers Gallery',
        ],
    },
    {
        role: 'Frontend Developer (Web Designer)',
        company: 'Innoblitz Technologies, Chennai',
        period: 'Aug 2015 - Apr 2017',
        focus: 'Website Development',
        highlights: [
            'Developed responsive financial and forex websites using HTML5, CSS3, JavaScript, jQuery, and Bootstrap on a PHP backend.',
            'Converted PSD designs into cross-browser compatible web pages and created UI layouts in Adobe Photoshop.',
            'Designed HTML email templates, newsletters, and promotional landing pages with SEO optimization and W3C validation.',
        ],
        projects: ['Financial & Forex Web Platforms', 'Email & Landing Campaigns'],
    },
];

function Experience() {
    return (
        <section id="experience" className="experience-section">
            <div className="container">
                <div className="section-heading text-center">
                    <p className="section-subtitle">CAREER JOURNEY</p>
                    <h2>
                        Work <span>Experience</span>
                    </h2>
                    <div className="heading-line"></div>
                </div>

                <div className="timeline mt-4">
                    {experiences.map((exp) => (
                        <div className="timeline-item" key={`${exp.company}-${exp.period}`}>
                            <div className="timeline-dot"></div>
                            <div className="portfolio-card experience-card">
                                <div className="experience-header">
                                    <div>
                                        <span className="experience-period">
                                            <i className="bi bi-calendar3 me-2"></i>
                                            {exp.period}
                                        </span>
                                        <h3>{exp.role}</h3>
                                        <p className="experience-company">
                                            <i className="bi bi-building me-2"></i>
                                            {exp.company}
                                        </p>
                                    </div>
                                    <span className="experience-focus">{exp.focus}</span>
                                </div>

                                <ul className="experience-list">
                                    {exp.highlights.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>

                                <div className="experience-projects">
                                    <span className="projects-label">Key Projects:</span>
                                    <div className="skill-tags">
                                        {exp.projects.map((project) => (
                                            <span className="skill-tag" key={project}>
                                                {project}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;

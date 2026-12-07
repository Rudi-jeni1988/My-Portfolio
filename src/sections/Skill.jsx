const skillCategories = [
    {
        icon: 'bi-code-slash',
        title: 'Frontend Technologies',
        skills: [
            'React.js',
            'Angular',
            'JavaScript (ES6)',
            'TypeScript',
            'HTML5',
            'CSS3',
            'SCSS',
            'Bootstrap',
            'jQuery',
            'Kendo UI',
        ],
    },
    {
        icon: 'bi-globe',
        title: 'Web Development',
        skills: [
            'Responsive Web Design',
            'Cross-Browser Compatibility',
            'Reusable Components',
            'REST API Integration',
            'Performance Optimization',
            'Accessibility',
            'SEO',
            'W3C Validation',
        ],
    },
    {
        icon: 'bi-palette',
        title: 'CMS & Design Tools',
        skills: [
            'Webflow (CMS Collections)',
            'Webflow Dynamic Pages',
            'WordPress',
            'Figma',
            'Adobe XD',
            'Adobe Photoshop',
        ],
    },
    {
        icon: 'bi-git',
        title: 'Tools, Version Control & Agile',
        skills: [
            'Git',
            'GitHub',
            'Azure DevOps (TFS, VSTS)',
            'Pull Requests & Code Reviews',
            'Release Management',
            'Agile / Scrum / SAFe',
            'Sprint Planning',
            'User Story Implementation',
        ],
    },
    {
        icon: 'bi-stars',
        title: 'AI-Assisted Development',
        skills: [
            'Claude',
            'Google Gemini',
            'ChatGPT',
            'GitHub Copilot',
            'Google Antigravity',
        ],
    },
    {
        icon: 'bi-hdd-network',
        title: 'Backend Exposure',
        skills: [
            '.NET MVC',
            '.NET Web API',
            'PHP',
        ],
    },
];

function Skill() {
    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <div className="section-heading text-center">
                    <p className="section-subtitle">WHAT I WORK WITH</p>
                    <h2>
                        Technical <span>Skills</span>
                    </h2>
                    <div className="heading-line"></div>
                </div>

                <div className="row g-4 mt-2">
                    {skillCategories.map((category) => (
                        <div className="col-md-6 col-lg-4" key={category.title}>
                            <div className="portfolio-card skill-card h-100">
                                <div className="card-icon">
                                    <i className={`bi ${category.icon}`}></i>
                                </div>
                                <h3>{category.title}</h3>
                                <div className="skill-tags">
                                    {category.skills.map((skill) => (
                                        <span className="skill-tag" key={skill}>
                                            {skill}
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

export default Skill;

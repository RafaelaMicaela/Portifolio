import './index.css'
import Education from "../education/Education"

const Experience = () => {
    const experiences = [
        {
            company: "eSigma",
            position: "Front-end developer",
            period: "04/2025 - (current)",
            description: "Worked on the migration and development of the ERP to a web-based environment, ensuring improved usability and application performance. Performed ongoing system maintenance, correcting errors and optimizing existing processes.Implemented new features aligned with each client's needs, customizing solutions to meet specific demands and enhance the user experience.",
            technologies: "React, TypeScript, Material-UI, Postman, GitLab, Fork, Redmine, SQLServer, Delphi"
        },
        {
            company: "IncaaS",
            position: "Front-end developer",
            period: "06/2024 - 01/2025",
            description: "Developed and maintained the TJRN portal, ensuring responsive and high-performance interfaces, in addition to managing versioning.Configured and managed cloud environments, provided technical support, and collaborated with multidisciplinary teams to implement solutions aligned with TJRN's needs.",
            technologies: "React, Next.js, Chakra UI, Tailwind CSS, GitLab, OpenShift"
        },
        {
            company: "CSA - Centro de Soluções Aplicadas",
            position: "Project manager researcher",
            period: "09/2022 - 02/2024",
            description: "Coordinated the development and support of the Niko system, creating modern and functional interfaces. Applied agile methodologies, managed tasks, and prepared technical documentation to ensure organization and alignment with project requirements",
            technologies: "Jira, Scrum, React, JavaScript, Styled-Components, GitHub"
        },
        {
            company: "Med5",
            position: "Front-end Developer",
            period: "09/2021 - 04/2022",
            description: "Contributed to the development and support of the Med5 system, creating responsive interfaces and ensuring efficient integration.Managed versioning, configured environments, and resolved system issues, improving functionality and the user experience.",
            technologies: "Quasar, Vue.js, JavaScript, Python, Django, GitLab, Docker"
        }

    ];

    return (
        <div className="experience-section">
            <h4 className="section-subtitle">
                3.0 <i className="fas fa-solid fa-briefcase"></i> Experience
            </h4>
            <div className="experience-list">
                {experiences.map((exp, index) => (
                    <div key={index} className="experience-item">
                        <div className="experience-header">
                            <h5 className="company-name">{exp.company}</h5>
                            <span className="experience-period">{exp.period}</span>
                        </div>
                        <h6 className="position-title">{exp.position}</h6>
                        <p className="experience-description">{exp.description}</p>
                        <div className="experience-technologies">
                            <strong>Technologies:</strong> {exp.technologies}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const About = () => {
    return (
        <section id="about-me">
            <h3 id="about" className="topic-title">About</h3>
            <div id="container-text-about">
                <div className="resume-section">
                    <h4 className="section-subtitle">
                        1.0 <i className="fas fa-solid fa-user"></i> Resume
                    </h4>
                    <p className="text-about">Hello! Welcome to my portfolio, I've always been interested in technology, an enthusiasm that blossomed in my childhood and adolescence, when I first took robotics and hardware classes. This early experience sparked my curiosity to understand how things worked and how they could be built to solve everyday problems, which motivated me to continue learning and exploring this universe further.</p>
                    <p className="text-about"> Over time, I channeled this interest into systems development, where I found the opportunity to combine creativity and logic to create useful and innovative solutions. Since then, I've been delving deeper into the field, gaining practical experience in various projects and constantly seeking new knowledge that allows me to evolve professionally and contribute to the growth of the teams and companies I work for.</p>
                </div>
                <Education />
                <Experience />
            </div>
        </section>
    )
}

export default About
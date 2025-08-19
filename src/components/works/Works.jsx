
import './style.css'
import { useState } from "react";
import { Navigate } from "react-router";

import ecommerce from "./../../assets/projects/ecommerce/ecommerce.png";

// Import technology SVGs
import react from "./../../assets/svgs/react.svg";
import django from "./../../assets/svgs/django.svg";
import redux from "./../../assets/svgs/redux.svg";
import python from "./../../assets/svgs/python.svg";
import delphi from "./../../assets/svgs/delphi.svg";
import sqlserver from "./../../assets/svgs/sql-server.svg";
import bootstrap from "./../../assets/svgs/bootstrap.svg";
import postgres from "./../../assets/svgs/postgres.svg";
import html from "./../../assets/svgs/html.svg";
import css from "./../../assets/svgs/css.svg";
import javascript from "./../../assets/svgs/javascript.svg";
import node from "./../../assets/svgs/node.svg";
// Technology mapping
const techIcons = {
    "React": react,
    "Node.js": node,
    "Django": django,
    "Redux": redux,
    "Python": python,
    "Delphi": delphi,
    "SQL Server": sqlserver,
    "Bootstrap": bootstrap,
    "PostgreSQL": postgres,
    "HTML": html,
    "CSS": css,
    "JavaScript": javascript,
    "PyQt5": python, // Using Python icon for PyQt5
};

// Project Card Component
const ProjectCard = ({ img, title, subtitle, to, technologies }) => {
    const [redirect, setRedirect] = useState(false);

    return (
        <div className="project-card" onClick={() => setRedirect(true)}>
            <div className="project-card__image">
                <img src={img} alt={title} />
            </div>
            <div className="project-card__content">
                <h4 className="project-card__title">{title}</h4>
                <p className="project-card__subtitle">{subtitle}</p>
                {technologies && (
                    <div className="project-card__technologies">
                        {technologies.map((tech, index) => (
                            <div key={index} className="project-card__tech-tag" title={tech}>
                                {techIcons[tech] ? (
                                    <img src={techIcons[tech]} alt={tech} />
                                ) : (
                                    <span>{tech}</span>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
            <div className="project-card__overlay">
                <span className="project-card__view">View Project</span>
            </div>
            {redirect && <Navigate to={"/detailproject/" + to.toLowerCase()} />}
        </div>
    );
};

const Works = () => {
    const projects = [
        {
            title: "E-Commerce",
            subtitle: "Complete e-commerce platform with product catalog, shopping cart, payment system, user management and admin panel. Responsive interface optimized for SEO.",
            to: "ecommerce",
            img: ecommerce,
            technologies: ["React", "Node.js", "Bootstrap", "PostgreSQL"]
        },
    ];

    return (
        <section id="work">
            <h3 className="topic-title" id="work-title">Projects</h3>
            <div id="works-container">
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={index}
                            title={project.title}
                            subtitle={project.subtitle}
                            to={project.to}
                            img={project.img}
                            technologies={project.technologies}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Works
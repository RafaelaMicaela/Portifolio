import './index.css'
import node from './../../assets/svgs/node.svg'
import python from './../../assets/svgs/python.svg'
import javascript from './../../assets/svgs/javascript.svg'
import typescript from './../../assets/svgs/typescript.svg'
import vue from './../../assets/svgs/vue.svg'
import react from './../../assets/svgs/react.svg'
import django from './../../assets/svgs/django.svg'
import postgres from './../../assets/svgs/postgres.svg'
// import selenium from './../../assets/svgs/selenium.svg'
import html from './../../assets/svgs/html.svg'
import css from './../../assets/svgs/css.svg'
import git from './../../assets/svgs/git.svg'
import docker from './../../assets/svgs/docker.svg'
import nextjs from './../../assets/svgs/nextjs.svg'
import tailwind from './../../assets/svgs/tailwind.svg'
import styledComponents from './../../assets/svgs/styled-components-1.svg'

const logos = [
    { icon: typescript, label: 'TypeScript' },
    { icon: javascript, label: 'JavaScript' },
    { icon: react, label: 'React' },
    { icon: nextjs, label: 'Next.js' },
    { icon: node, label: 'Node.js' },
    { icon: vue, label: 'Vue.js' },
    { icon: tailwind, label: 'Tailwind CSS' },
    { icon: styledComponents, label: 'Styled-Components' },
    { icon: python, label: 'Python' },
    { icon: postgres, label: 'PostgreSQL' },
    { icon: django, label: 'Django' },
    { icon: html, label: 'HTML' },
    { icon: css, label: 'CSS' },
    { icon: git, label: 'Git' },
    // { icon: docker, label: 'Docker' },
]

const Skills = () => {
    return (
        <section id="skills">
            <h3 className="topic-title">Skills</h3>
            <div className="container-skills-group">
                {logos.map((logo) => (
                    <div
                        key={logo.label}
                        className="item-skill"
                        data-label={logo.label}
                        title={logo.label}
                    >
                        <img src={logo.icon} alt={logo.label} />
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills
import React from 'react'
import './Skills.css'

function Skills() {
    const skillCategories = [
        {
            category: 'Frontend',
            skills: ['React', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Vue.js']
        },
        {
            category: 'Backend',
            skills: ['Node.js', 'Express', 'MongoDB', 'MySQL', 'REST APIs']
        },
        {
            category: 'Tools & Others',
            skills: ['Git/GitHub', 'VS Code', 'Webpack', 'npm', 'Figma']
        }
    ]

    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2>Skills & Technologies</h2>
                <div className="skills-grid">
                    {skillCategories.map((category, index) => (
                        <div key={index} className="skill-category fade-in-up">
                            <h3>{category.category}</h3>
                            <div className="skill-tags">
                                {category.skills.map((skill, skillIndex) => (
                                    <span key={skillIndex} className="skill-tag">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                {/* <div className="skill-bars">
                    <div className="skill-bar-item fade-in-up">
                        <div className="skill-bar-header">
                            <span>React</span>
                            <span>90%</span>
                        </div>
                        <div className="skill-bar">
                            <div className="skill-progress" style={{ width: '90%' }}></div>
                        </div>
                    </div>

                    <div className="skill-bar-item fade-in-up">
                        <div className="skill-bar-header">
                            <span>JavaScript</span>
                            <span>85%</span>
                        </div>
                        <div className="skill-bar">
                            <div className="skill-progress" style={{ width: '85%' }}></div>
                        </div>
                    </div>

                    <div className="skill-bar-item fade-in-up">
                        <div className="skill-bar-header">
                            <span>CSS/HTML</span>
                            <span>95%</span>
                        </div>
                        <div className="skill-bar">
                            <div className="skill-progress" style={{ width: '95%' }}></div>
                        </div>
                    </div>

                    <div className="skill-bar-item fade-in-up">
                        <div className="skill-bar-header">
                            <span>Node.js</span>
                            <span>80%</span>
                        </div>
                        <div className="skill-bar">
                            <div className="skill-progress" style={{ width: '80%' }}></div>
                        </div>
                    </div>
                </div> */}
            </div>
        </section>
    )
}

export default Skills

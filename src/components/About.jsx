import React from 'react'
import './About.css'

function About() {
    const skills = [
        { title: 'HTML', percentage: 80 },
        { title: 'CSS', percentage: 80 },
        { title: 'Java', percentage: 60 },
        { title: 'JavaScript', percentage: 40 },
        { title: 'ReactJs', percentage: 30 }
    ]

    const skillClasses = {
        'HTML': 'html',
        'CSS': 'css',
        'Java': 'java',
        'JavaScript': 'javascript',
        'ReactJs': 'node'
    }

    return (
        <section className="section" id="about">
            <div className="container">
                <div className="top-header">
                    <h1>About Me</h1>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="about-info">
                            <figure className="about-me">
                                <figcaption>
                                    <img src="/profile-photo.png" alt="Manish Wankhede" className="profile" />
                                    <h2>Web Developer</h2>
                                    <p>My name is Manish Wankhede! As a fresher in Web Development, you'll play a crucial role in the creation and maintenance of websites and web applications. This role is perfect for someone who is passionate about technology and eager to learn the ins and outs of web development...</p>
                                </figcaption>
                            </figure>
                        </div>
                    </div>
                    <div className="skill">
                        {skills.map((skill, index) => (
                            <div key={index} className="skill-box">
                                <span className="title">{skill.title}</span>
                                <div className="skill-bar">
                                    <span className={`skill-per ${skillClasses[skill.title]}`}>
                                        <span className="tooltip">{skill.percentage}%</span>
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About

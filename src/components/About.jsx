import React from 'react'
import './About.css'

function About() {
    const education = [
        {
            title: 'SSVPSS Bapusaheb Shivajirao Deore College of Engineering Dhule',
            years: '2020 — 2024',
            description: 'Bachelor of Technology in Computer Science with a focus on web development and software engineering.',
        },
        {
            title: 'R.D.M.P Highschool & Jr College, Dondaicha',
            years: '2018 — 2020',
            description: 'Higher Secondary Certificate in Science with Computer Science and Mathematics.',
        },
        {
            title: 'A.M.Bagul Highschool, Malpur',
            years: '2016 — 2018',
            description: 'Secondary School Certificate with strong academic performance in Science and English.',
        },
    ]

    return (
        <section className="section dark-mode" id="about">
            <div className="container">
                <div className="top-header">
                    <h1>About Me</h1>
                </div>
                <div className="about-content">
                    <div className="about-text">
                        <h2>Web Developer</h2>
                        <p>
                            My name is Manish Wankhede! As a fresher in Web Development, I am passionate about creating modern, responsive websites and web applications. I enjoy learning new technologies and building projects that deliver great user experiences.
                        </p>
                    </div>
                    <div className="timeline-wrap">
                        <h2>Education</h2>
                        {education.map((edu, index) => (
                            <div key={index} className="timeline-item">
                                <div className="timeline-card">
                                    <h3>{edu.title}</h3>
                                    <span className="timeline-years">{edu.years}</span>
                                    <p>{edu.description}</p>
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

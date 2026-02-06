import React from 'react'
import { FiBriefcase, FiAward } from 'react-icons/fi'
import { MdMilitaryTech } from 'react-icons/md'
import './Projects.css'

function Projects() {
    const projectBoxes = [
        {
            icon: <FiBriefcase size={50} />,
            title: 'Projects',
            labels: ['5+ Finished Projects']
        },
        {
            icon: <MdMilitaryTech size={50} />,
            title: 'Internship',
            labels: ['Acmegrade Pvt Ltd', 'Ybi Foundation']
        },
        {
            icon: <FiAward size={50} />,
            title: 'Experience',
            labels: ['Fresher']
        }
    ]

    return (
        <section className="section" id="projects">
            <div className="container">
                <div className="top-header">
                    <h1>Projects</h1>
                </div>
                <div className="project-container">
                    {projectBoxes.map((box, index) => (
                        <div key={index} className="project-box">
                            {box.icon}
                            <h3>{box.title}</h3>
                            {box.labels.map((label, idx) => (
                                <label key={idx}>{label}</label>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Projects

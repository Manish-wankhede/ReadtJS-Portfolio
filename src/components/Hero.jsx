import React, { useEffect } from 'react'
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'
import { FiCode } from 'react-icons/fi'
import Typed from 'typed.js'
import './Hero.css'

function Hero() {
    useEffect(() => {
        const typedElement = new Typed('.typedText', {
            strings: ['Designer', 'Coder', 'Developer'],
            loop: true,
            typeSpeed: 100,
            backSpeed: 80,
            backDelay: 2000,
        })

        return () => typedElement.destroy()
    }, [])

    return (
        <section className="featured-box" id="home">
            <div className="container">
                <div className="featured-text">
                    <div className="hello">
                        <p>Hello I, am</p>
                    </div>
                    <div className="featured-name">
                        <span className="typedText"></span>
                    </div>
                    <div className="text-info">
                        <p>My name is Manish! I am web developer</p>
                    </div>
                    <div className="text-btn">
                        <a href="#contact"><button className="btn hire-btn">Hire Me</button></a>
                        <a href="/Manish_Wankhede_Resume.pdf" download="Manish_Wankhede_Resume.pdf" target="_blank" rel="noreferrer">
                            <button className="btn">Download CV <i className="fa-solid fa-download"></i></button>
                        </a>
                    </div>
                    <div className="socical_icons">
                        <div className="icon_circle"></div>
                        <a href="https://instagram.com/itz_manish.1432" target="_blank" rel="noreferrer">
                            <div className="icon"><FaInstagram size={24} /></div>
                        </a>
                        <a href="https://linkedin.com/in/manish-wankhede-65582b246" target="_blank" rel="noreferrer">
                            <div className="icon"><FaLinkedin size={24} /></div>
                        </a>
                        <a href="https://leetcode.com/u/ManishWankhede_123/" target="_blank" rel="noreferrer">
                            <div className="icon"><FiCode size={24} /></div>
                        </a>
                        <a href="https://github.com/Manish-wankhede" target="_blank" rel="noreferrer">
                            <div className="icon"><FaGithub size={24} /></div>
                        </a>
                    </div>
                </div>

                <div className="featured-image">
                    <div className="image">
                        <img src="/profile-photo.png" alt="Manish Wankhede" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero

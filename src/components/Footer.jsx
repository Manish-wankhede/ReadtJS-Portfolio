import React from 'react'
import { FaInstagram, FaLinkedin, FaGithub } from 'react-icons/fa'
import { FiCode } from 'react-icons/fi'
import './Footer.css'

function Footer() {
    return (
        <footer>
            <div className="moddle-footer">
                <ul className="footer-menu">
                    <li className="footer_menu_list">
                        <a href="#home">Home</a>
                    </li>
                    <li className="footer_menu_list">
                        <a href="#about">About</a>
                    </li>
                    <li className="footer_menu_list">
                        <a href="#projects">Projects</a>
                    </li>
                    <li className="footer_menu_list">
                        <a href="#contact">Contact</a>
                    </li>
                </ul>
            </div>
            <div className="footer-social-icon">
                <div className="icon">
                    <a href="https://instagram.com/itz_manish.1432" target="_blank" rel="noreferrer">
                        <FaInstagram size={20} />
                    </a>
                </div>
                <div className="icon">
                    <a href="https://linkedin.com/in/manish-wankhede-65582b246" target="_blank" rel="noreferrer">
                        <FaLinkedin size={20} />
                    </a>
                </div>
                <div className="icon">
                    <a href="https://leetcode.com/u/ManishWankhede_123/" target="_blank" rel="noreferrer">
                        <FiCode size={20} />
                    </a>
                </div>
                <div className="icon">
                    <a href="https://github.com/Manish-wankhede" target="_blank" rel="noreferrer">
                        <FaGithub size={20} />
                    </a>
                </div>
            </div>
            <div className="bottom-footer">
                <p>Copyright &copy; <a href="#home">Manish Wankhede</a> - All rights reserved 2024</p>
            </div>
        </footer>
    )
}

export default Footer

import React, { useState, useEffect } from 'react'
import { FaMoon, FaSun } from 'react-icons/fa'
import { FiAlignJustify } from 'react-icons/fi'
import './Header.css'

function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isDark, setIsDark] = useState(false)
    const [isNavVisible, setIsNavVisible] = useState(true)
    const [lastScrollY, setLastScrollY] = useState(0)

    useEffect(() => {
        const body = document.querySelector('body')
        if (isDark) {
            body.classList.add('dark')
        } else {
            body.classList.remove('dark')
        }
    }, [isDark])

    // Scroll detection for hiding/showing navbar
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY

            if (currentScrollY < 100) {
                // Always show navbar at top
                setIsNavVisible(true)
            } else if (currentScrollY > lastScrollY) {
                // Scrolling down - hide navbar
                setIsNavVisible(false)
            } else {
                // Scrolling up - show navbar
                setIsNavVisible(true)
            }

            setLastScrollY(currentScrollY)
        }

        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [lastScrollY])

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen)
    }

    const handleNavClick = (id) => {
        const element = document.getElementById(id)
        element?.scrollIntoView({ behavior: 'smooth' })
        setIsMenuOpen(false)
    }

    const navLinks = [
        { href: '#home', label: 'Home' },
        { href: '#about', label: 'About' },
        { href: '#projects', label: 'Projects' },
        { href: '#contact', label: 'Contact' }
    ]

    return (
        <nav id="header" className={`navbar ${isNavVisible ? 'visible' : 'hidden'}`}>
            <div className="nav-logo">
                <p className="nav-name">𝕄𝕎</p>
            </div>
            <div className={`nav-menu ${isMenuOpen ? 'responsive' : ''}`} id="myNavMenu">
                <ul className="nav_menu_list">
                    {navLinks.map((link, index) => (
                        <li key={index} className="nav_list">
                            <a href={link.href} className="nav-link active-link" onClick={() => handleNavClick(link.href.substring(1))}>
                                {link.label}
                            </a>
                            <div className="circle"></div>
                        </li>
                    ))}
                </ul>
            </div>
            <div className="mode">
                <div className="moon-sun" id="toggle-switch" onClick={() => setIsDark(!isDark)}>
                    <FaMoon id="moon" />
                    <FaSun id="sun" />
                </div>
            </div>
            <div className="nav-menu-btn" onClick={toggleMenu}>
                <FiAlignJustify />
            </div>
        </nav>
    )
}

export default Header

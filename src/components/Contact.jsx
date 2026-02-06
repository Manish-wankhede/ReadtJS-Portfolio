import React, { useState, useEffect } from 'react'
import { FiMail, FiPhone } from 'react-icons/fi'
import emailjs from 'emailjs-com'
import './Contact.css'

function Contact() {
    const [formData, setFormData] = useState({
        from_name: '',
        from_email: '',
        subject: '',
        message: ''
    })

    const [submitted, setSubmitted] = useState(false)

    useEffect(() => {
        emailjs.init("0ccIAD9vL2pyA-ooA")
    }, [])

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData(prev => ({
            ...prev,
            [name]: value
        }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()

        emailjs.sendForm('service_tpnim5t', 'template_ktuh3ql', e.target)
            .then((response) => {
                alert('Email sent successfully!')
                setFormData({ from_name: '', from_email: '', subject: '', message: '' })
                setSubmitted(true)
                setTimeout(() => setSubmitted(false), 3000)
            }, (error) => {
                alert('Failed to send Email. Please try again.')
                console.log(error.text)
            })
    }

    return (
        <section className="section" id="contact">
            <div className="container">
                <div className="top-header">
                    <h1>Contact Me</h1>
                </div>
                <div className="row">
                    <div className="col">
                        <div className="contact-info">
                            <h2>Find Me <i className="uil uil-corner-right-down"></i></h2>
                            <p><FiMail size={20} style={{ marginRight: '10px' }} />Email: manishwankhede1952002@gmail.com</p>
                            <p><FiPhone size={20} style={{ marginRight: '10px' }} />Phone: +91 8275378490</p>
                        </div>
                    </div>
                    <div className="col">
                        <div className="form-control">
                            <form id="contact-form" onSubmit={handleSubmit}>
                                <div className="form-inputs">
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="Your Name"
                                        name="from_name"
                                        value={formData.from_name}
                                        onChange={handleChange}
                                        required
                                    />
                                    <input
                                        type="email"
                                        className="input-field"
                                        placeholder="Your Email"
                                        name="from_email"
                                        value={formData.from_email}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="text-area">
                                    <input
                                        type="text"
                                        className="input-subject"
                                        placeholder="Subject"
                                        name="subject"
                                        value={formData.subject}
                                        onChange={handleChange}
                                    />
                                    <textarea
                                        placeholder="Message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                    ></textarea>
                                </div>
                                <div className="form-button">
                                    <button className="btn" type="submit">Send<i className="uil uil-message"></i></button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact

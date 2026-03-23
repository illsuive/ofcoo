import React, { useState } from 'react';
import '../CSSFOLDER/screenCss/contact.css';

const ContactScreen = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form Submitted:", formData);
        alert("Thank you! Your message has been sent.");
        // Reset form
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="contact-container">
            <div className="contact-content">
                {/* Left Side: Info */}
                <div className="contact-info">
                    <h1>Get in Touch</h1>
                    <p>Have a question about an order or a service? Drop us a message and our team will get back to you within 24 hours.</p>
                    
                    <div className="info-item">
                        <span>📍</span>
                        <p>Noida, Uttar Pradesh, India</p>
                    </div>
                    <div className="info-item">
                        <span>📧</span>
                        <p>support@moonstore.com</p>
                    </div>
                </div>

                {/* Right Side: Form */}
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input 
                            type="text" name="name" placeholder="Enter your name" 
                            value={formData.name} onChange={handleChange} required 
                        />
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input 
                            type="email" name="email" placeholder="email@example.com" 
                            value={formData.email} onChange={handleChange} required 
                        />
                    </div>
                    <div className="form-group">
                        <label>Subject</label>
                        <input 
                            type="text" name="subject" placeholder="Order Issue, Feedback, etc." 
                            value={formData.subject} onChange={handleChange} required 
                        />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea 
                            name="message" rows="5" placeholder="How can we help you?" 
                            value={formData.message} onChange={handleChange} required 
                        ></textarea>
                    </div>
                    <button type="submit" className="submit-btn">Send Message</button>
                </form>
            </div>
        </div>
    );
};

export default ContactScreen;
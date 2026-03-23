import React from 'react';
import { NavLink } from 'react-router-dom';
import '../CSSFOLDER/componentCss/footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                {/* Column 1: Brand/About */}
                <div className="footer-column">
                    <h2 className="footer-logo">Moon<span>Store</span></h2>
                    <p className="footer-desc">
                        Providing the best quality products at your doorstep. 
                        Your trust is our priority.
                    </p>
                </div>

                {/* Column 2: Quick Links */}
                <div className="footer-column">
                    <h3>Quick Links</h3>
                    <ul>
                        <li>
                            <NavLink to="/" end className={({ isActive }) => isActive ? 'footer-active' : ''}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/services" className={({ isActive }) => isActive ? 'footer-active' : ''}>
                                Services
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/contact" className={({ isActive }) => isActive ? 'footer-active' : ''}>
                                Contact Us
                            </NavLink>
                        </li>
                    </ul>
                </div>

                {/* Column 3: Newsletter */}
                <div className="footer-column">
                    <h3>Newsletter</h3>
                    <p>Subscribe to get special offers and news.</p>
                    <div className="newsletter-form">
                        <input type="email" placeholder="Enter email" />
                        <button type="submit">Join</button>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} MoonStore. All Rights Reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
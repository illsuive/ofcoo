import React, { useState } from 'react';
import { NavLink } from 'react-router-dom'; // Import NavLink
import '../CSSFOLDER/componentCss/header.css';

const Header = () => {
    const [isMobile, setIsMobile] = useState(false);
    const [isDark, setIsDark] = useState(false);

    const toggleTheme = () => {
        setIsDark(!isDark);
        document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    };

    return (
        <header className="header">
            <nav className="navbar">
                <div className="logo">Moon<span>Store</span></div>
                
                <ul className={`nav-links ${isMobile ? 'nav-active' : ''}`}>
                    <li>
                        <NavLink to="/" end className={({ isActive }) => isActive ? 'active-link' : ''}>
                            Home
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/services" className={({ isActive }) => isActive ? 'active-link' : ''}>
                            Services
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/contact" className={({ isActive }) => isActive ? 'active-link' : ''}>
                            Contact
                        </NavLink>
                    </li>
                </ul>

                <div className="nav-actions">
                    {/* <button className="theme-toggle" onClick={toggleTheme}>
                        {isDark ? '☀️' : '🌙'}
                    </button> */}

                    <div className="hamburger" onClick={() => setIsMobile(!isMobile)}>
                        <span className="bar"></span>
                        <span className="bar"></span>
                        <span className="bar"></span>
                    </div>
                </div>
            </nav>
        </header>
    );
};

export default Header;
import React from 'react';
import { Link } from 'react-router-dom';
import '../CSSFOLDER/screenCss/notfound.css';

const NotFound = () => {
    return (
        <div className="notfound-container">
            <div className="notfound-content">
                <h1 className="error-code">404</h1>
                <div className="error-circle"></div>
                <h2>Oops! Page Not Found</h2>
                <p>
                    The page you are looking for might have been removed, 
                    had its name changed, or is temporarily unavailable.
                </p>
                <Link to="/" className="back-home-btn">
                    Back to MoonStore
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
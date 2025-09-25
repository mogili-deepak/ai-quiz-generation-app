import React from 'react';
import '../styles/Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="nav-brand">
                    <h1>🧠 AI Quiz Generator</h1>
                    <span className="nav-tagline">Personalized Learning Experience</span>
                </div>
                <div className="nav-info">
                    <div className="feature-badge">
                        <span className="badge">AI Powered</span>
                        <span className="badge">5 Difficulty Levels</span>
                        <span className="badge">Instant Results</span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;

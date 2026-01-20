import React from 'react';
import { Link } from 'react-router-dom';

export const CornerMenu: React.FC = () => {
    return (
        <nav className="corner-menu">
            {/* Decorative corners for the menu box */}
            <span className="menu-corner-tl"></span>
            <span className="menu-corner-tr"></span>
            <span className="menu-corner-bl"></span>
            <span className="menu-corner-br"></span>

            <ul>
                <li><Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>Home</Link></li>
                <li><Link to="/about" style={{ textDecoration: 'none', color: 'inherit' }}>About</Link></li>
                <li><Link to="/members" style={{ textDecoration: 'none', color: 'inherit' }}>Members</Link></li>
                <li><Link to="/achievements" style={{ textDecoration: 'none', color: 'inherit' }}>Achievements</Link></li>
                <li><Link to="/events" style={{ textDecoration: 'none', color: 'inherit' }}>Events</Link></li>
                <li><Link to="/gallery" style={{ textDecoration: 'none', color: 'inherit' }}>Gallery</Link></li>
            </ul>
        </nav>
    );
};

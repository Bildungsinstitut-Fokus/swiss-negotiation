import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <span className="logo-text">Swiss Negotiation Institute</span>
            <span className="logo-subtitle">Zürcher Verhandlungsmodell®</span>
          </Link>

          <button
            className="menu-toggle"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span className={`menu-icon ${isMenuOpen ? 'open' : ''}`}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>

          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link
              to="/"
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/seminare"
              className={`nav-link ${isActive('/seminare') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Öffentliche Seminare
            </Link>
            <Link
              to="/verhandlungsmodell"
              className={`nav-link ${isActive('/verhandlungsmodell') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Verhandlungsmodell
            </Link>
            <Link
              to="/ueber-uns"
              className={`nav-link ${isActive('/ueber-uns') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Über uns
            </Link>
            <Link
              to="/kontakt"
              className={`nav-link ${isActive('/kontakt') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              Kontakt
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
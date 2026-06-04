import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Swiss Negotiation Institute</h4>
            <p className="footer-text">
              Ihr Partner für professionelle Verhandlungsführung nach dem Zürcher Verhandlungsmodell®.
            </p>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/seminare">Öffentliche Seminare</Link></li>
              <li><Link to="/verhandlungsmodell">Verhandlungsmodell</Link></li>
              <li><Link to="/ueber-uns">Über uns</Link></li>
              <li><Link to="/kontakt">Kontakt</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Kontakt</h4>
            <p className="footer-text">
              Swiss Negotiation Institute<br />
              Bahnhofstrasse 100<br />
              8001 Zürich<br />
              Schweiz
            </p>
            <p className="footer-text">
              Tel: +41 44 123 45 67<br />
              E-Mail: info@negotiation-institute.ch
            </p>
          </div>

          <div className="footer-section">
            <h4>Partner</h4>
            <p className="footer-text">
              In Kooperation mit dem<br />
              <a href="https://bullinger-institut.com" target="_blank" rel="noopener noreferrer">
                Bullinger Institut
              </a>
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Swiss Negotiation Institute. Alle Rechte vorbehalten.</p>
          <p className="footer-legal">
            <Link to="/impressum">Impressum</Link> | <Link to="/datenschutz">Datenschutz</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
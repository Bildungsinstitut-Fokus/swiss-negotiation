import React, { useState, useEffect } from 'react';
import './CookieBanner.css';

const CookieBanner: React.FC = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    const cookiesAccepted = localStorage.getItem('cookiesAccepted');
    if (!cookiesAccepted) {
      setShowBanner(true);
    }
  }, []);

  const acceptCookies = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setShowBanner(false);
  };

  const rejectCookies = () => {
    localStorage.setItem('cookiesAccepted', 'false');
    setShowBanner(false);
  };

  if (!showBanner) return null;

  return (
    <div className="cookie-banner">
      <div className="cookie-content">
        <div className="cookie-text">
          <h3>Cookie-Einstellungen</h3>
          <p>
            Wir verwenden Cookies, um Ihre Erfahrung auf unserer Website zu verbessern.
            Diese helfen uns, die Nutzung unserer Website zu verstehen und unsere Inhalte
            zu optimieren. Weitere Informationen finden Sie in unserer{' '}
            <a href="/datenschutz">Datenschutzerklärung</a>.
          </p>
        </div>
        <div className="cookie-buttons">
          <button className="cookie-btn cookie-reject" onClick={rejectCookies}>
            Nur notwendige
          </button>
          <button className="cookie-btn cookie-accept" onClick={acceptCookies}>
            Alle akzeptieren
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
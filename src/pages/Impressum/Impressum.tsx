import React from 'react';
import './Impressum.css';

const Impressum: React.FC = () => {
  return (
    <div className="impressum">
      <section className="legal-hero">
        <div className="container">
          <h1>Impressum</h1>
          <p className="lead">Rechtliche Informationen</p>
        </div>
      </section>

      <section className="legal-content">
        <div className="container-text">
          <div className="legal-section">
            <h2>Angaben gemäss Art. 5 DDG</h2>
            <p>
              <strong>Swiss Negotiation Institute</strong><br />
              Tochtergesellschaft des Bullinger Instituts<br />
              Beispielstrasse 123<br />
              8000 Zürich<br />
              Schweiz
            </p>
          </div>

          <div className="legal-section">
            <h2>Kontakt</h2>
            <p>
              Telefon: +41 44 123 45 67<br />
              E-Mail: info@negotiation-institute.ch<br />
              Website: www.negotiation-institute.ch
            </p>
          </div>

          <div className="legal-section">
            <h2>Vertretungsberechtigte Personen</h2>
            <p>
              <strong>Geschäftsführung:</strong><br />
              Dr. Thomas Müller<br />
              Geschäftsführer
            </p>
            <p>
              <strong>Wissenschaftliche Leitung:</strong><br />
              Prof. Dr. Michael Bullinger<br />
              Gründer und wissenschaftlicher Beirat
            </p>
          </div>

          <div className="legal-section">
            <h2>Handelsregister</h2>
            <p>
              Handelsregister des Kantons Zürich<br />
              Handelsregisternummer: CHE-123.456.789<br />
              Mehrwertsteuernummer: CHE-123.456.789 MWST
            </p>
          </div>

          <div className="legal-section">
            <h2>Berufshaftpflichtversicherung</h2>
            <p>
              Versicherer: Schweizerische Versicherungsgesellschaft AG<br />
              Geltungsbereich: Schweiz und international
            </p>
          </div>

          <div className="legal-section">
            <h2>Urheberrecht</h2>
            <p>
              Die Inhalte und Werke auf diesen Seiten unterliegen dem schweizerischen Urheberrecht.
              Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung ausserhalb
              der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen
              Autors bzw. Erstellers.
            </p>
            <p>
              Das Zürcher Verhandlungsmodell® ist eine eingetragene Marke des Bullinger Instituts
              für Verhandlungsprozesse.
            </p>
          </div>

          <div className="legal-section">
            <h2>Haftungsausschluss</h2>
            <h3>Haftung für Inhalte</h3>
            <p>
              Die Inhalte unserer Seiten wurden mit grösster Sorgfalt erstellt. Für die Richtigkeit,
              Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
              Als Diensteanbieter sind wir gemäss § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten
              nach den allgemeinen Gesetzen verantwortlich.
            </p>

            <h3>Haftung für Links</h3>
            <p>
              Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen
              Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr
              übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder
              Betreiber der Seiten verantwortlich.
            </p>
          </div>

          <div className="legal-section">
            <h2>Streitschlichtung</h2>
            <p>
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS)
              bereit: <a href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">
                https://ec.europa.eu/consumers/odr
              </a>
            </p>
            <p>
              Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </div>

          <div className="legal-section">
            <h2>Bildnachweise</h2>
            <p>
              Die verwendeten Bilder und Grafiken stammen aus eigener Produktion oder wurden mit
              entsprechenden Nutzungsrechten erworben.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impressum;
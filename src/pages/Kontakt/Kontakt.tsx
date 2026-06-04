import React, { useState } from 'react';
import './Kontakt.css';

const Kontakt: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Vielen Dank für Ihre Nachricht. Wir werden uns schnellstmöglich bei Ihnen melden.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      message: ''
    });
  };

  return (
    <div className="kontakt">
      <section className="section kontakt-hero">
        <div className="container">
          <h1>Kontakt</h1>
          <p className="lead">
            Wir freuen uns auf Ihre Nachricht
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="kontakt-content">
            <div className="kontakt-info">
              <h2>Nehmen Sie Kontakt auf</h2>
              <p>
                Haben Sie Fragen zu unseren Seminaren oder möchten Sie eine individuelle Beratung?
                Wir sind gerne für Sie da und freuen uns darauf, Sie bei Ihren Verhandlungsherausforderungen
                zu unterstützen.
              </p>

              <div className="contact-details">
                <div className="contact-item">
                  <h3>Adresse</h3>
                  <p>
                    Swiss Negotiation Institute<br />
                    Bahnhofstrasse 100<br />
                    8001 Zürich<br />
                    Schweiz
                  </p>
                </div>

                <div className="contact-item">
                  <h3>Telefon</h3>
                  <p>
                    <a href="tel:+41441234567">+41 44 123 45 67</a>
                  </p>
                </div>

                <div className="contact-item">
                  <h3>E-Mail</h3>
                  <p>
                    <a href="mailto:info@negotiation-institute.ch">info@negotiation-institute.ch</a>
                  </p>
                </div>

                <div className="contact-item">
                  <h3>Öffnungszeiten</h3>
                  <p>
                    Montag - Freitag: 08:00 - 18:00 Uhr<br />
                    Samstag & Sonntag: Geschlossen
                  </p>
                </div>
              </div>

              <div className="response-time">
                <p>
                  <strong>Antwortzeit:</strong> Wir bemühen uns, alle Anfragen innerhalb von
                  24 Stunden zu beantworten.
                </p>
              </div>
            </div>

            <div className="kontakt-form">
              <h2>Kontaktformular</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Name *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">E-Mail *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="phone">Telefon</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="company">Unternehmen</label>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="subject">Betreff *</label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Bitte wählen...</option>
                    <option value="seminare">Anfrage zu Seminaren</option>
                    <option value="inhouse">In-House Training</option>
                    <option value="beratung">Beratung</option>
                    <option value="mediation">Mediation</option>
                    <option value="allgemein">Allgemeine Anfrage</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Nachricht *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                  />
                </div>

                <div className="form-submit">
                  <button type="submit" className="btn">
                    Nachricht senden
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      <section className="section location-section">
        <div className="container">
          <h2>Unser Standort</h2>
          <div className="location-content">
            <div className="location-info">
              <h3>Zentral in Zürich</h3>
              <p>
                Unser Institut befindet sich im Herzen von Zürich, nur wenige Gehminuten vom
                Hauptbahnhof entfernt. Die zentrale Lage ermöglicht eine bequeme Anreise mit
                öffentlichen Verkehrsmitteln aus der ganzen Schweiz.
              </p>
              <h4>Anreise mit öffentlichen Verkehrsmitteln</h4>
              <ul>
                <li>Ab Zürich HB: 5 Minuten zu Fuss</li>
                <li>Tram: Linien 3, 4, 6, 7, 10, 11, 13, 14</li>
                <li>S-Bahn: Alle Linien bis Zürich HB</li>
              </ul>
              <h4>Anreise mit dem Auto</h4>
              <p>
                Parkplätze stehen im nahegelegenen Parkhaus Urania zur Verfügung (5 Gehminuten).
                Wir empfehlen jedoch die Anreise mit öffentlichen Verkehrsmitteln.
              </p>
            </div>
            <div className="location-map">
              <div className="map-placeholder">
                <p>Karte wird hier angezeigt</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container text-center">
          <h2>Bereit für erfolgreiche Verhandlungen?</h2>
          <p className="cta-text">
            Lassen Sie uns gemeinsam Ihre Verhandlungskompetenz auf das nächste Level bringen.
          </p>
          <div className="cta-buttons">
            <a href="/seminare" className="btn btn-dark">Seminare entdecken</a>
            <a href="#kontakt-form" className="btn-outline">Direkt anfragen</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Kontakt;
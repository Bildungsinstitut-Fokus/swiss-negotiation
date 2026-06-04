import React from 'react';
import './Seminare.css';

const Seminare: React.FC = () => {
  return (
    <div className="seminare">
      <section className="seminare-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="hero-content">
            <span className="hero-label">Executive Education</span>
            <h1>Seminare für<br />Verhandlungskompetenz</h1>
            <p className="hero-lead">
              Transformieren Sie Ihre Verhandlungskompetenz in unseren
              massgeschneiderten Seminaren. Kleine Gruppen, intensive
              Betreuung, messbare Ergebnisse.
            </p>
            <div className="hero-features">
              <div className="hero-feature">
                <span className="feature-icon">✓</span>
                <span>Max. 12 Teilnehmer</span>
              </div>
              <div className="hero-feature">
                <span className="feature-icon">✓</span>
                <span>Zertifizierte Trainer</span>
              </div>
              <div className="hero-feature">
                <span className="feature-icon">✓</span>
                <span>Praxistransfer garantiert</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section philosophy">
        <div className="container-narrow">
          <div className="philosophy-content">
            <span className="section-label">Unsere Philosophie</span>
            <h2>Qualität durch kleine Gruppen</h2>
            <p className="philosophy-lead">
              Wir glauben nicht an Massenveranstaltungen. Unsere Seminare sind
              bewusst klein gehalten, um jedem Teilnehmer die Aufmerksamkeit
              zu geben, die für echte Transformation notwendig ist.
            </p>
            <div className="philosophy-columns">
              <div className="philosophy-column">
                <h3>Persönliche Entwicklung im Fokus</h3>
                <p>
                  Jeder Teilnehmer bringt einzigartige Herausforderungen und Ziele mit.
                  In unseren kleinen Gruppen von maximal 12 Personen haben wir die
                  Möglichkeit, individuell auf jeden einzugehen. Durch persönliches
                  Feedback, massgeschneiderte Übungen und intensive 1:1-Sessions
                  stellen wir sicher, dass Sie genau die Kompetenzen entwickeln,
                  die Sie für Ihren Erfolg benötigen.
                </p>
                <p>
                  Unsere Trainer sind nicht nur Experten in Verhandlungsführung,
                  sondern auch erfahrene Coaches, die Sie dabei unterstützen,
                  persönliche Blockaden zu überwinden und Ihr volles Potenzial
                  zu entfalten.
                </p>
              </div>
              <div className="philosophy-column">
                <h3>Wissenschaft trifft Praxis</h3>
                <p>
                  Alle unsere Seminare basieren auf dem wissenschaftlich fundierten
                  Zürcher Verhandlungsmodell®, ergänzt durch neueste Erkenntnisse
                  aus Psychologie, Neurowissenschaft und Verhaltensökonomie.
                  Aber Theorie allein macht keinen Meister.
                </p>
                <p>
                  Deshalb legen wir grössten Wert auf praktische Anwendung:
                  Rollenspiele mit professionellen Schauspielern, Videoanalysen
                  echter Verhandlungen, Simulationen komplexer Szenarien.
                  Sie verlassen unsere Seminare nicht nur mit Wissen, sondern
                  mit erprobten Fähigkeiten und dem Selbstvertrauen, sie einzusetzen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section formats">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Unsere Seminarformate</span>
            <h2>Massgeschneiderte Programme für jeden Bedarf</h2>
            <p className="section-subtitle">
              Von kompakten Einführungen bis zu intensiven Masterclasses –
              wählen Sie das Format, das zu Ihren Zielen passt.
            </p>
          </div>

          <div className="formats-grid">
            <div className="format-card">
              <div className="format-header">
                <span className="format-badge">Foundation</span>
                <h3>Negotiation Fundamentals</h3>
                <div className="format-meta">
                  <span className="duration">2 Tage</span>
                  <span className="participants">Max. 12 Teilnehmer</span>
                </div>
              </div>
              <div className="format-content">
                <p className="format-description">
                  Der perfekte Einstieg in die professionelle Verhandlungsführung.
                  Lernen Sie die Grundprinzipien des Zürcher Verhandlungsmodells®
                  kennen und wenden Sie sie sofort in praktischen Übungen an.
                </p>
                <h4>Kernthemen:</h4>
                <ul className="format-topics">
                  <li>Die fünf Phasen erfolgreicher Verhandlungen</li>
                  <li>Systematische Verhandlungsvorbereitung</li>
                  <li>Interessenbasiertes Verhandeln vs. Positionsverhandeln</li>
                  <li>Psychologie der Verhandlung</li>
                  <li>Grundlegende Verhandlungstaktiken</li>
                  <li>Umgang mit schwierigen Situationen</li>
                </ul>
                <h4>Ihr Nutzen:</h4>
                <p>
                  Nach diesem Seminar verfügen Sie über ein solides Fundament
                  für alle Ihre Verhandlungen. Sie kennen die wichtigsten
                  Techniken und können diese selbstbewusst anwenden.
                </p>
                <div className="format-details">
                  <div className="detail-item">
                    <span className="detail-label">Zielgruppe:</span>
                    <span>Fach- und Führungskräfte ohne Vorkenntnisse</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Investition:</span>
                    <span className="price">CHF 3'850</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Inklusive:</span>
                    <span>Unterlagen, Verpflegung, Zertifikat</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="format-card featured">
              <div className="format-header">
                <span className="format-badge advanced">Advanced</span>
                <h3>Strategic Negotiation</h3>
                <div className="format-meta">
                  <span className="duration">3 Tage</span>
                  <span className="participants">Max. 10 Teilnehmer</span>
                </div>
              </div>
              <div className="format-content">
                <p className="format-description">
                  Unser Intensivprogramm für erfahrene Verhandler, die ihre
                  Fähigkeiten auf das nächste Level bringen wollen. Mit
                  Videoanalyse, Live-Coaching und komplexen Simulationen.
                </p>
                <h4>Kernthemen:</h4>
                <ul className="format-topics">
                  <li>Fortgeschrittene Verhandlungsstrategien</li>
                  <li>Multiparty-Verhandlungen meistern</li>
                  <li>Interkulturelle Verhandlungskompetenz</li>
                  <li>Psychologische Kriegsführung erkennen und kontern</li>
                  <li>Verhandeln unter extremem Druck</li>
                  <li>Digitale Verhandlungsführung</li>
                  <li>Körpersprache und Mikroexpressionen</li>
                  <li>Kreative Dealgestaltung und Value Creation</li>
                </ul>
                <h4>Ihr Nutzen:</h4>
                <p>
                  Sie beherrschen die Kunst der strategischen Verhandlungsführung
                  und können auch in komplexesten Situationen souverän agieren.
                  Ihre Verhandlungsergebnisse verbessern sich messbar.
                </p>
                <div className="format-details">
                  <div className="detail-item">
                    <span className="detail-label">Zielgruppe:</span>
                    <span>Senior Management, erfahrene Verhandler</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Investition:</span>
                    <span className="price">CHF 7'450</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Inklusive:</span>
                    <span>Unterlagen, Videoanalyse, 3-Monate Follow-up</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="format-card">
              <div className="format-header">
                <span className="format-badge">Masterclass</span>
                <h3>C-Level Negotiation Mastery</h3>
                <div className="format-meta">
                  <span className="duration">5 Tage</span>
                  <span className="participants">Max. 6 Teilnehmer</span>
                </div>
              </div>
              <div className="format-content">
                <p className="format-description">
                  Das ultimative Programm für Top-Executives. Fünf intensive Tage
                  mit persönlichem Coaching, Peer-Learning und Gastvorträgen von
                  internationalen Experten.
                </p>
                <h4>Kernthemen:</h4>
                <ul className="format-topics">
                  <li>Leadership in Verhandlungen</li>
                  <li>M&A und strategische Partnerschaften</li>
                  <li>Krisenverhandlungen und Konfliktlösung</li>
                  <li>Verhandeln auf C-Level</li>
                  <li>Internationale Grossdeals strukturieren</li>
                  <li>Team-Verhandlungen führen</li>
                  <li>Persönliche Verhandlungsstrategie entwickeln</li>
                </ul>
                <h4>Ihr Nutzen:</h4>
                <p>
                  Sie entwickeln Ihre persönliche Verhandlungs-Signature und
                  sind für Verhandlungen auf höchstem Niveau gewappnet.
                  Networking mit anderen Top-Executives inklusive.
                </p>
                <div className="format-details">
                  <div className="detail-item">
                    <span className="detail-label">Zielgruppe:</span>
                    <span>C-Level, Top Management</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Investition:</span>
                    <span className="price">CHF 15'500</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Inklusive:</span>
                    <span>1:1 Coaching, Networking-Events, 6-Monate Support</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="format-card">
              <div className="format-header">
                <span className="format-badge">Compact</span>
                <h3>Negotiation Essentials</h3>
                <div className="format-meta">
                  <span className="duration">1 Tag</span>
                  <span className="participants">Max. 12 Teilnehmer</span>
                </div>
              </div>
              <div className="format-content">
                <p className="format-description">
                  Kompaktes Intensivtraining für Professionals mit wenig Zeit.
                  Die wichtigsten Verhandlungstechniken an einem Tag.
                </p>
                <h4>Kernthemen:</h4>
                <ul className="format-topics">
                  <li>Quick-Win Verhandlungstechniken</li>
                  <li>Die wichtigsten Do's and Don'ts</li>
                  <li>Schnelle Vorbereitung von Verhandlungen</li>
                  <li>Taktiken für den Geschäftsalltag</li>
                </ul>
                <h4>Ihr Nutzen:</h4>
                <p>
                  Ein intensiver Tag, der Ihre Verhandlungsperformance sofort
                  verbessert. Ideal für einen ersten Einblick oder zur Auffrischung.
                </p>
                <div className="format-details">
                  <div className="detail-item">
                    <span className="detail-label">Zielgruppe:</span>
                    <span>Alle Interessierten</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Investition:</span>
                    <span className="price">CHF 1'850</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Inklusive:</span>
                    <span>Unterlagen, Verpflegung, Teilnahmebestätigung</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section methodology">
        <div className="container">
          <div className="methodology-content">
            <div className="methodology-text">
              <span className="section-label">Unsere Methodik</span>
              <h2>Learning by Doing auf höchstem Niveau</h2>
              <p className="methodology-lead">
                70% Praxis, 30% Theorie – so sieht die optimale Lernformel aus.
                Unsere Seminare sind keine Vorlesungen, sondern intensive
                Trainingscamps für Ihre Verhandlungskompetenz.
              </p>
              <div className="methodology-features">
                <div className="methodology-feature">
                  <div className="feature-icon">🎬</div>
                  <h3>Video-Training</h3>
                  <p>
                    Alle praktischen Übungen werden auf Video aufgezeichnet.
                    In der gemeinsamen Analyse erkennen Sie Ihre Stärken und
                    Entwicklungspotenziale. Ein unschätzbares Tool für
                    nachhaltiges Lernen.
                  </p>
                </div>
                <div className="methodology-feature">
                  <div className="feature-icon">🎭</div>
                  <h3>Rollenspiele mit Profis</h3>
                  <p>
                    Wir arbeiten mit professionellen Schauspielern, die
                    verschiedenste Verhandlungstypen authentisch darstellen.
                    So trainieren Sie unter realistischen Bedingungen.
                  </p>
                </div>
                <div className="methodology-feature">
                  <div className="feature-icon">🧠</div>
                  <h3>Neurowissenschaftliche Insights</h3>
                  <p>
                    Verstehen Sie, was in Ihrem Gehirn und dem Ihres
                    Verhandlungspartners passiert. Nutzen Sie dieses Wissen
                    für bessere Ergebnisse.
                  </p>
                </div>
                <div className="methodology-feature">
                  <div className="feature-icon">📊</div>
                  <h3>Messbare Fortschritte</h3>
                  <p>
                    Mit unserem Negotiation Assessment Tool messen wir Ihre
                    Kompetenz vor und nach dem Seminar. So sehen Sie schwarz
                    auf weiss, welche Fortschritte Sie gemacht haben.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section trainers">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Ihre Trainer</span>
            <h2>Von den Besten lernen</h2>
            <p className="section-subtitle">
              Unsere Trainer sind nicht nur Experten in Verhandlungsführung,
              sondern bringen jahrzehntelange Praxiserfahrung aus verschiedensten
              Branchen mit.
            </p>
          </div>
          <div className="trainers-grid">
            <div className="trainer-card">
              <div className="trainer-image">
                <div className="image-placeholder">Dr. T. Müller</div>
              </div>
              <h3>Dr. Thomas Müller</h3>
              <p className="trainer-title">Lead Trainer & Gründer</p>
              <p className="trainer-bio">
                25+ Jahre Erfahrung in internationalen Verhandlungen.
                Ehemaliger Chief Negotiator bei einem DAX-Konzern.
                Autor mehrerer Fachbücher.
              </p>
            </div>
            <div className="trainer-card">
              <div className="trainer-image">
                <div className="image-placeholder">Prof. S. Weber</div>
              </div>
              <h3>Prof. Dr. Sabine Weber</h3>
              <p className="trainer-title">Senior Trainer</p>
              <p className="trainer-bio">
                Professorin für Verhandlungspsychologie an der HSG.
                Spezialistin für interkulturelle Verhandlungen.
                Beraterin für UN-Organisationen.
              </p>
            </div>
            <div className="trainer-card">
              <div className="trainer-image">
                <div className="image-placeholder">M. Schneider</div>
              </div>
              <h3>Michael Schneider</h3>
              <p className="trainer-title">Executive Coach</p>
              <p className="trainer-bio">
                Ehemaliger Diplomat und Krisenverhandler.
                20+ Jahre Erfahrung in High-Stakes Negotiations.
                Experte für Konfliktlösung.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section benefits">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Was Sie erwartet</span>
            <h2>Ihre Erfahrung von A bis Z</h2>
          </div>
          <div className="benefits-grid">
            <div className="benefit-card">
              <div className="benefit-icon">🏨</div>
              <h3>Ausgewählte Locations</h3>
              <p>
                Unsere Seminare finden in sorgfältig ausgewählten Hotels
                und Tagungszentren statt, die eine inspirierende Atmosphäre
                für konzentriertes Lernen bieten.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📚</div>
              <h3>Hochwertige Unterlagen</h3>
              <p>
                Sie erhalten hochwertige Seminarunterlagen, digitale Ressourcen
                und Zugang zu unserer Online-Lernplattform mit zusätzlichen
                Materialien und Tools.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🍽️</div>
              <h3>Erstklassige Verpflegung</h3>
              <p>
                Gesunde, energiespendende Verpflegung den ganzen Tag.
                Von Bio-Snacks bis zum Business Lunch – wir sorgen für
                Ihr Wohlbefinden.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🎯</div>
              <h3>Persönliches Coaching</h3>
              <p>
                Jeder Teilnehmer erhält individuelle Coaching-Zeit mit
                unseren Trainern, um spezifische Herausforderungen zu
                besprechen.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">🌐</div>
              <h3>Alumni-Netzwerk</h3>
              <p>
                Nach dem Seminar werden Sie Teil unseres
                Alumni-Netzwerks mit regelmässigen Events und
                Austausch-möglichkeiten.
              </p>
            </div>
            <div className="benefit-card">
              <div className="benefit-icon">📈</div>
              <h3>Follow-up Support</h3>
              <p>
                Wir lassen Sie nach dem Seminar nicht allein. Mit Follow-up
                Sessions und Support stellen wir sicher, dass Sie das
                Gelernte erfolgreich umsetzen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Teilnehmerstimmen</span>
            <h2>Was unsere Alumni sagen</h2>
          </div>
          <div className="testimonials-carousel">
            <div className="testimonial-slide">
              <div className="testimonial-content">
                <p className="testimonial-quote">
                  "Das beste Verhandlungstraining, das ich je besucht habe.
                  Die Kombination aus Theorie, Praxis und persönlichem Coaching
                  ist unschlagbar. Meine Verhandlungsergebnisse haben sich
                  um 40% verbessert."
                </p>
                <div className="testimonial-author">
                  <strong>Andreas Bauer</strong>
                  <span>Head of Procurement, Pharma-Konzern</span>
                  <div className="testimonial-rating">★★★★★</div>
                </div>
              </div>
            </div>
            <div className="testimonial-slide">
              <div className="testimonial-content">
                <p className="testimonial-quote">
                  "Die kleine Gruppengrösse macht den Unterschied. Man bekommt
                  wirklich individuelles Feedback und kann intensiv üben.
                  Die Videoanalysen waren ein Augenöffner."
                </p>
                <div className="testimonial-author">
                  <strong>Claudia Meier</strong>
                  <span>Managing Director, Beratungsunternehmen</span>
                  <div className="testimonial-rating">★★★★★</div>
                </div>
              </div>
            </div>
            <div className="testimonial-slide">
              <div className="testimonial-content">
                <p className="testimonial-quote">
                  "Nach 15 Jahren Verhandlungserfahrung dachte ich, ich kann
                  nicht mehr viel lernen. Dieses Seminar hat mich eines
                  Besseren belehrt. Absolut empfehlenswert!"
                </p>
                <div className="testimonial-author">
                  <strong>Martin Keller</strong>
                  <span>CEO, Technologie-Startup</span>
                  <div className="testimonial-rating">★★★★★</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section upcoming">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Nächste Termine</span>
            <h2>Sichern Sie sich Ihren Platz</h2>
            <p className="section-subtitle">
              Unsere Seminare sind regelmässig ausgebucht. Reservieren Sie
              frühzeitig, um sich Ihren Platz zu sichern.
            </p>
          </div>
          <div className="upcoming-grid">
            <div className="upcoming-card">
              <div className="upcoming-date">
                <span className="month">März</span>
                <span className="day">15-16</span>
                <span className="year">2024</span>
              </div>
              <div className="upcoming-content">
                <h3>Negotiation Fundamentals</h3>
                <p className="location">📍 Zürich, Dolder Grand</p>
                <p className="availability">Noch 3 Plätze frei</p>
              </div>
            </div>
            <div className="upcoming-card">
              <div className="upcoming-date">
                <span className="month">April</span>
                <span className="day">22-24</span>
                <span className="year">2024</span>
              </div>
              <div className="upcoming-content">
                <h3>Strategic Negotiation</h3>
                <p className="location">📍 Interlaken, Victoria Jungfrau</p>
                <p className="availability sold-out">Ausgebucht - Warteliste</p>
              </div>
            </div>
            <div className="upcoming-card">
              <div className="upcoming-date">
                <span className="month">Mai</span>
                <span className="day">06-10</span>
                <span className="year">2024</span>
              </div>
              <div className="upcoming-content">
                <h3>C-Level Negotiation Mastery</h3>
                <p className="location">📍 St. Moritz, Badrutt's Palace</p>
                <p className="availability">Noch 2 Plätze frei</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container">
          <div className="cta-content">
            <span className="section-label">Bereit für Ihre Transformation?</span>
            <h2>Investieren Sie in Ihre Verhandlungskompetenz</h2>
            <p className="cta-text">
              Lassen Sie uns gemeinsam herausfinden, welches Seminar
              perfekt zu Ihren Zielen passt. Vereinbaren Sie ein
              unverbindliches Beratungsgespräch mit einem unserer
              Bildungsberater.
            </p>
            <div className="cta-buttons">
              <a
                href="https://calendly.com/swiss-negotiation"
                className="btn btn-primary btn-large"
                target="_blank"
                rel="noopener noreferrer"
              >
                Beratungsgespräch buchen
              </a>
              <button className="btn-outline btn-large">
                Seminare-Broschüre anfordern
              </button>
            </div>
            <p className="cta-note">
              Oder rufen Sie uns direkt an:
              <a href="tel:+41441234567"> +41 44 123 45 67</a>
            </p>
          </div>
        </div>
      </section>

      <section className="section guarantee">
        <div className="container-narrow">
          <div className="guarantee-box">
            <div className="guarantee-icon">🛡️</div>
            <h3>Unsere 100% Zufriedenheitsgarantie</h3>
            <p>
              Wir sind von der Qualität unserer Seminare überzeugt. Sollten Sie
              nach dem ersten Seminartag nicht vollständig überzeugt sein,
              können Sie das Seminar ohne Angabe von Gründen abbrechen und
              erhalten Ihre Seminargebühr vollständig zurück.
            </p>
            <p className="guarantee-note">
              Diese Garantie gilt für alle öffentlichen Seminare.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Seminare;
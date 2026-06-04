import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <span className="hero-label">Das Zürcher Verhandlungsmodell®</span>
            <h1 className="hero-title">
              Integrität ist<br />
              <span className="hero-highlight">nicht verhandelbar</span>
            </h1>
            <p className="hero-subtitle">
              Transformieren Sie Ihre Verhandlungskompetenz mit dem wissenschaftlich
              fundierten Zürcher Verhandlungsmodell®. Ein ganzheitlicher Ansatz, der
              über das Harvard-Konzept hinausgeht und echte Win-Win-Lösungen durch
              wertebasiertes Verhandeln ermöglicht.
            </p>
            <div className="hero-buttons">
              <Link to="/seminare" className="btn btn-primary">
                Seminare entdecken
              </Link>
              <Link to="/verhandlungsmodell" className="btn-outline btn-white">
                Das Modell verstehen
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section trust-section">
        <div className="container">
          <p className="trust-text">
            Offizieller Partner des Bullinger Instituts für Verhandlungsprozesse Zürich
          </p>
          <div className="trust-features">
            <span>✓ Wissenschaftlich fundiert</span>
            <span>✓ Praxiserprobt seit 2013</span>
            <span>✓ Über Harvard hinaus</span>
          </div>
        </div>
      </section>

      <section className="section intro-section">
        <div className="container-narrow">
          <div className="intro-content">
            <span className="section-label">Der Paradigmenwechsel</span>
            <h2>Von Win-Lose zu echtem Win-Win</h2>
            <p className="intro-lead">
              "Ein gutes Geschäft ist nur dann ein gutes Geschäft, wenn beide zufrieden sind."
              Diese Weisheit bildet das Fundament des Zürcher Verhandlungsmodells®.
            </p>
            <div className="intro-columns">
              <div className="intro-column">
                <h3>Über das Harvard-Konzept hinaus</h3>
                <p>
                  Während das Harvard-Konzept mit der Trennung von Sach- und
                  Beziehungsebene einen wichtigen Grundstein gelegt hat, erweitert
                  das Zürcher Verhandlungsmodell® diesen Ansatz um zwei entscheidende
                  Dimensionen: <strong>Werte und Persönlichkeit</strong>.
                </p>
                <p>
                  Diese Erweiterung ermöglicht es, auch in komplexen Situationen
                  mit ungleichen Machtverhältnissen echte Win-Win-Lösungen zu
                  erarbeiten. Denn oft sind es Wertekonflikte, die Verhandlungen
                  unterschwellig blockieren.
                </p>
              </div>
              <div className="intro-column">
                <h3>Integrität als Fundament</h3>
                <p>
                  Das Zürcher Verhandlungsmodell® basiert auf der Erkenntnis, dass
                  ohne geteilte Werte kein Vertrauen entsteht und ohne gegenseitiges
                  Vertrauen keine funktionierende Arbeitsbeziehung möglich ist.
                </p>
                <p>
                  Die Wahrung der persönlichen Integrität gewährleistet, dass sich
                  alle Beteiligten ernst genommen fühlen und auf Augenhöhe miteinander
                  arbeiten können. Dies ist die Voraussetzung für nachhaltige
                  Mehrwertlösungen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section model-overview">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Das Modell im Überblick</span>
            <h2>Vier Ebenen für ganzheitlichen Erfolg</h2>
            <p className="section-subtitle">
              Das Zürcher Verhandlungsmodell® betrachtet Verhandlungen auf vier
              miteinander verbundenen Ebenen, die sich gegenseitig beeinflussen.
            </p>
          </div>
          <div className="levels-grid">
            <div className="level-card">
              <div className="level-number">1</div>
              <h3>Persönlichkeit</h3>
              <p>
                Die Grundlage: Integrität, Wertepriorisierung und Verteilverhalten
                prägen die Verhandlungsdynamik. Hier geht es um Selbsterkenntnis
                und die Wahrung der eigenen Integrität.
              </p>
            </div>
            <div className="level-card">
              <div className="level-number">2</div>
              <h3>Werte</h3>
              <p>
                Sieben Grundwerte bilden das Fundament: Respekt, Empathie,
                Partnerschaft, Kreativität, Fairness, Logik und Nachhaltigkeit.
                Sie ermöglichen Verhandlungen auf Augenhöhe.
              </p>
            </div>
            <div className="level-card">
              <div className="level-number">3</div>
              <h3>Beziehung</h3>
              <p>
                Vertrauen aufbauen statt Misstrauen säen. Eine funktionierende
                Arbeitsbeziehung ist die Voraussetzung für erfolgreiche
                Sachlösungen.
              </p>
            </div>
            <div className="level-card">
              <div className="level-number">4</div>
              <h3>Sache</h3>
              <p>
                Interessenbasiertes Verhandeln statt Positionskampf. Gemeinsam
                Mehrwert schaffen anstatt nur den bestehenden Kuchen zu verteilen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Die 7 Grundwerte</span>
            <h2>Wertschätzung als Erfolgsgrundlage</h2>
            <p className="section-subtitle">
              Diese sieben Grundwerte sind unabhängig von kulturellen Unterschieden
              universell anwendbar und bilden die Basis für Win-Win-Verhandlungen.
            </p>
          </div>
          <div className="values-grid">
            <div className="value-card">
              <span className="value-icon">🤝</span>
              <h3>Respekt</h3>
              <p>
                Begegnung auf Augenhöhe. Das Gegenüber in seiner Andersartigkeit
                akzeptieren und Gesichtsverlust vermeiden.
              </p>
            </div>
            <div className="value-card">
              <span className="value-icon">💡</span>
              <h3>Empathie</h3>
              <p>
                Perspektivenwechsel ermöglichen. Die Situation aus der Sicht
                des Gegenübers betrachten und Verständnis signalisieren.
              </p>
            </div>
            <div className="value-card">
              <span className="value-icon">🤜🤛</span>
              <h3>Partnerschaft</h3>
              <p>
                Gemeinsam stärker. Interessen gleichwertig behandeln und
                Konflikte als gemeinsam zu lösende Herausforderung sehen.
              </p>
            </div>
            <div className="value-card">
              <span className="value-icon">🎨</span>
              <h3>Kreativität</h3>
              <p>
                Den Kuchen vergrössern. Neue Lösungen entwickeln, die die
                Interessen aller Beteiligten optimal befriedigen.
              </p>
            </div>
            <div className="value-card">
              <span className="value-icon">⚖️</span>
              <h3>Fairness</h3>
              <p>
                Gerechte Verteilung. Den gemeinsam geschaffenen Mehrwert
                so aufteilen, dass alle Beteiligten zufrieden sind.
              </p>
            </div>
            <div className="value-card">
              <span className="value-icon">🧠</span>
              <h3>Logik</h3>
              <p>
                Rationale Entscheidungen. Lösungen nur akzeptieren, wenn sie
                besser sind als die beste Alternative (BATNA).
              </p>
            </div>
            <div className="value-card">
              <span className="value-icon">🌱</span>
              <h3>Nachhaltigkeit</h3>
              <p>
                Langfristig denken. Vereinbarungen schaffen, die auch nach
                dem Abschluss Bestand haben und umgesetzt werden.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section process-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Der Verhandlungsprozess</span>
            <h2>In 7 Stufen zur Mehrwertlösung</h2>
            <p className="section-subtitle">
              Ein strukturierter Prozess, der systematisch zu nachhaltigen
              Win-Win-Lösungen führt.
            </p>
          </div>
          <div className="process-timeline">
            <div className="process-step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h4>Vorbereitung & Einstieg</h4>
                <p>Respektvoll die Basis legen</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h4>Sichtweisen</h4>
                <p>Empathisch verschiedene Perspektiven verstehen</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h4>Interessen</h4>
                <p>Partnerschaftlich die wahren Bedürfnisse erkunden</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">4</div>
              <div className="step-content">
                <h4>Optionen</h4>
                <p>Kreativ neue Lösungswege entwickeln</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">5</div>
              <div className="step-content">
                <h4>Kriterien</h4>
                <p>Fair objektive Massstäbe festlegen</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">6</div>
              <div className="step-content">
                <h4>Mehrwertlösung</h4>
                <p>Logisch die beste Lösung erarbeiten</p>
              </div>
            </div>
            <div className="process-step">
              <div className="step-number">7</div>
              <div className="step-content">
                <h4>Vereinbarung & Auswertung</h4>
                <p>Nachhaltig Ergebnisse sichern</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Unsere Leistungen</span>
            <h2>Massgeschneiderte Programme für Ihren Erfolg</h2>
            <p className="section-subtitle">
              Vom Einsteiger bis zum Profi – wir bieten für jede Anforderung
              das passende Format nach dem Zürcher Verhandlungsmodell®.
            </p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <span className="icon-number">01</span>
              </div>
              <h3>Grundlagenseminare</h3>
              <p className="service-description">
                Systematische Einführung in das Zürcher Verhandlungsmodell®.
                Lernen Sie die vier Ebenen, sieben Grundwerte und sieben
                Stufen kennen und anwenden.
              </p>
              <ul className="service-features">
                <li>2-3 Tage intensives Training</li>
                <li>Max. 12 Teilnehmer</li>
                <li>Praxisübungen und Videoanalyse</li>
                <li>Zertifikat inklusive</li>
              </ul>
            </div>

            <div className="service-card featured">
              <div className="featured-badge">Meistgebucht</div>
              <div className="service-icon">
                <span className="icon-number">02</span>
              </div>
              <h3>Wertebasiertes Verhandeln</h3>
              <p className="service-description">
                Vertiefungsprogramm für erfahrene Verhandler. Fokus auf
                Werteinterventionen und den Umgang mit ungleichen
                Machtverhältnissen.
              </p>
              <ul className="service-features">
                <li>Werteanalyse und Spider-Modell</li>
                <li>Umgang mit Manipulation</li>
                <li>Integrität unter Druck wahren</li>
                <li>6 Monate Follow-up Support</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <span className="icon-number">03</span>
              </div>
              <h3>In-House Training</h3>
              <p className="service-description">
                Massgeschneiderte Programme für Ihr Team oder Unternehmen.
                Integration realer Verhandlungsfälle aus Ihrem Arbeitsalltag.
              </p>
              <ul className="service-features">
                <li>Customized Content</li>
                <li>Team-Verhandlungen trainieren</li>
                <li>Interne Konflikte lösen</li>
                <li>Nachhaltige Implementierung</li>
              </ul>
            </div>

            <div className="service-card">
              <div className="service-icon">
                <span className="icon-number">04</span>
              </div>
              <h3>Mediation & Konfliktlösung</h3>
              <p className="service-description">
                Professionelle Unterstützung bei festgefahrenen Konflikten.
                Anwendung des Modells zur nachhaltigen Konfliktlösung.
              </p>
              <ul className="service-features">
                <li>Neutrale Prozessbegleitung</li>
                <li>Wertebasierte Intervention</li>
                <li>Win-Win-Lösungen entwickeln</li>
                <li>Vertraulichkeit garantiert</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section methodology-section">
        <div className="container">
          <div className="methodology-wrapper">
            <div className="methodology-content">
              <span className="section-label">Die Wissenschaft dahinter</span>
              <h2>Von Mary Parker Follett<br />bis heute</h2>
              <p className="methodology-lead">
                Das Zürcher Verhandlungsmodell® baut auf den Erkenntnissen
                grosser Vordenker auf und entwickelt sie weiter für die
                Herausforderungen unserer Zeit.
              </p>
              <div className="methodology-grid">
                <div className="methodology-item">
                  <h4>Mary Parker Follett (1868-1933)</h4>
                  <p>
                    Die Pionierin des integrativen Verhandelns. Ihre Idee:
                    Konflikte nicht durch Dominanz oder Kompromiss lösen,
                    sondern durch Integration – beide Seiten gewinnen.
                  </p>
                </div>
                <div className="methodology-item">
                  <h4>Harvard-Konzept</h4>
                  <p>
                    Fisher, Ury und Patton legten mit der Trennung von
                    Sach- und Beziehungsebene den Grundstein für modernes
                    interessenbasiertes Verhandeln.
                  </p>
                </div>
                <div className="methodology-item">
                  <h4>Das Zürcher Modell</h4>
                  <p>
                    Michael Bullinger erweiterte 2013 den Ansatz um die
                    Dimensionen Werte und Persönlichkeit – der Schlüssel
                    für nachhaltige Win-Win-Lösungen.
                  </p>
                </div>
                <div className="methodology-item">
                  <h4>Praxisvalidiert</h4>
                  <p>
                    Über 10 Jahre Erfahrung mit tausenden Verhandlungsprofis
                    bestätigen: Der ganzheitliche Ansatz funktioniert in
                    der Praxis.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section testimonials">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Erfahrungen</span>
            <h2>Was Anwender berichten</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="testimonial-rating">★★★★★</div>
              <p className="testimonial-text">
                "Das Zürcher Verhandlungsmodell® hat meine Art zu verhandeln
                fundamental verändert. Die Werteebene war der fehlende Schlüssel,
                um auch in schwierigen Situationen Win-Win zu erreichen."
              </p>
              <div className="testimonial-author">
                <strong>Dr. Sandra Meier</strong>
                <span>Geschäftsführerin, Technologieunternehmen</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">★★★★★</div>
              <p className="testimonial-text">
                "Endlich ein Modell, das auch bei ungleichen Machtverhältnissen
                funktioniert. Die Werteinterventionen haben mir geholfen,
                auf Augenhöhe zu verhandeln."
              </p>
              <div className="testimonial-author">
                <strong>Thomas Keller</strong>
                <span>Einkaufsleiter, Industriekonzern</span>
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-rating">★★★★★</div>
              <p className="testimonial-text">
                "Integrität ist nicht verhandelbar – dieser Leitsatz hat
                meine Verhandlungen nachhaltiger und erfolgreicher gemacht.
                Ein Paradigmenwechsel!"
              </p>
              <div className="testimonial-author">
                <strong>Martina Weber</strong>
                <span>Partnerin, Anwaltskanzlei</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section principles">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Unsere Prinzipien</span>
            <h2>Was uns leitet</h2>
          </div>
          <div className="principles-grid">
            <div className="principle-card">
              <h3>Integrität</h3>
              <p>
                Der nicht verhandelbare Kern. Nur wer seine eigenen Werte
                kennt und wahrt, kann authentisch und erfolgreich verhandeln.
              </p>
            </div>
            <div className="principle-card">
              <h3>Vertrauen</h3>
              <p>
                Die Basis jeder erfolgreichen Verhandlung. Ohne Vertrauen
                keine Kooperation, ohne Kooperation kein Mehrwert.
              </p>
            </div>
            <div className="principle-card">
              <h3>Transparenz</h3>
              <p>
                Offenheit schafft Klarheit. Wer seine Interessen transparent
                macht, ermöglicht kreative Lösungen für alle Beteiligten.
              </p>
            </div>
            <div className="principle-card">
              <h3>Wertschätzung</h3>
              <p>
                Appreciative Negotiating: Wer das Gegenüber wertschätzt,
                öffnet Türen zu nachhaltigen Win-Win-Lösungen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container text-center">
          <span className="section-label">Bereit für den nächsten Schritt?</span>
          <h2>Entwickeln Sie Ihre Verhandlungskompetenz</h2>
          <p className="cta-text">
            Der Aufbau von Verhandlungskompetenz ist ein lebenslanger Lernprozess.
            Beginnen Sie heute mit dem Zürcher Verhandlungsmodell® und erleben Sie,
            wie wertebasiertes Verhandeln Ihre Ergebnisse transformiert.
          </p>
          <div className="cta-buttons">
            <Link to="/kontakt" className="btn btn-large">
              Beratungsgespräch vereinbaren
            </Link>
            <Link to="/seminare" className="btn-outline btn-large">
              Seminare entdecken
            </Link>
          </div>
          <p className="cta-note">
            "What did you learn today?" – Prof. Roger Fisher, Harvard
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;
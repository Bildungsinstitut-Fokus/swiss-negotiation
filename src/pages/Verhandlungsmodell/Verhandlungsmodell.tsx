import React from 'react';
import './Verhandlungsmodell.css';

const Verhandlungsmodell: React.FC = () => {
  return (
    <div className="verhandlungsmodell">
      <section className="model-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="model-hero-content">
            <span className="hero-label">Wissenschaftlich fundiert · Praxiserprobt</span>
            <h1>Das Zürcher Verhandlungsmodell®</h1>
            <p className="lead">
              Die Kunst, Mehrwert zu schaffen statt Positionen zu verteidigen
            </p>
            <div className="hero-features">
              <div className="hero-feature">
                <span className="feature-icon">✓</span>
                <span>4 Prozessebenen</span>
              </div>
              <div className="hero-feature">
                <span className="feature-icon">✓</span>
                <span>7 Grundwerte</span>
              </div>
              <div className="hero-feature">
                <span className="feature-icon">✓</span>
                <span>7 Verhandlungsstufen</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section model-intro">
        <div className="container">
          <div className="intro-content">
            <span className="section-label">Die Revolution im Verhandeln</span>
            <h2>"Integrität ist nicht verhandelbar"</h2>
            <p className="intro-quote">
              Ein gutes Geschäft ist nur dann ein gutes Geschäft, wenn beide zufrieden sind.
            </p>
            <p>
              Das Zürcher Verhandlungsmodell® revolutioniert die Art, wie wir Verhandlungen verstehen.
              Statt als Kampf um begrenzte Ressourcen betrachten wir sie als gemeinsamen
              Wertschöpfungsprozess. Der Kern: Ohne geteilte Werte kein Vertrauen, ohne Vertrauen
              keine funktionierende Zusammenarbeit, ohne Zusammenarbeit keine nachhaltigen Lösungen.
            </p>
            <p>
              <strong>Der entscheidende Unterschied:</strong> Während klassische Ansätze wie das
              Harvard-Konzept mit der Trennung von Person und Sache einen wichtigen Grundstein legten,
              geht das Zürcher Modell weiter. Es ergänzt die Sach- und Beziehungsebene um die
              Dimensionen <em>Werte</em> und <em>Persönlichkeit</em>. Diese vier Ebenen ermöglichen es,
              auch in scheinbar ausweglosen Situationen kreative Win-Win-Lösungen zu entwickeln.
            </p>
          </div>
        </div>
      </section>

      <section className="section model-author">
        <div className="container">
          <div className="author-content">
            <span className="section-label">Der Entwickler des Modells</span>
            <h2>Prof. Dr. Michael Bullinger</h2>
            <div className="author-grid">
              <div className="author-image">
                <div className="image-placeholder">
                  <span>Prof. Dr. Michael Bullinger</span>
                </div>
              </div>
              <div className="author-text">
                <p className="author-lead">
                  "Verhandlungen sind keine Schlachten, die es zu gewinnen gilt, sondern
                  Brücken, die es zu bauen gilt."
                </p>
                <p>
                  <strong>Professor Dr. Michael Bullinger</strong>, renommierter Verhandlungsexperte und
                  Gründer des Bullinger Instituts für Verhandlungsprozesse in Zürich, hat mit dem
                  Zürcher Verhandlungsmodell® einen Paradigmenwechsel in der Verhandlungsführung eingeleitet.
                </p>
                <p>
                  Nach jahrzehntelanger Forschung und praktischer Erfahrung in internationalen
                  Verhandlungen entwickelte er ein Modell, das weit über traditionelle Ansätze
                  hinausgeht. Seine Vision: Eine Welt, in der Verhandlungen nicht auf Kosten
                  des anderen, sondern zum Nutzen aller geführt werden.
                </p>
                <div className="author-achievements">
                  <div className="achievement">
                    <span className="achievement-icon">📚</span>
                    <div>
                      <h4>Wissenschaftliche Exzellenz</h4>
                      <p>Über 30 Jahre Forschung und Lehre an führenden Universitäten</p>
                    </div>
                  </div>
                  <div className="achievement">
                    <span className="achievement-icon">🌍</span>
                    <div>
                      <h4>Internationale Praxis</h4>
                      <p>Beratung von DAX-Konzernen und internationalen Organisationen</p>
                    </div>
                  </div>
                  <div className="achievement">
                    <span className="achievement-icon">🎓</span>
                    <div>
                      <h4>Bildungsrevolution</h4>
                      <p>Über 10.000 ausgebildete Verhandlungsexperten weltweit</p>
                    </div>
                  </div>
                </div>
                <p className="author-quote">
                  Das Zürcher Verhandlungsmodell® ist das Lebenswerk von Professor Bullinger –
                  ein Geschenk an alle, die Verhandlungen als Chance zur gemeinsamen
                  Wertschöpfung begreifen wollen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section model-principles">
        <div className="container">
          <h2>Die vier Prozessebenen</h2>
          <p className="principles-subtitle">
            Jede Verhandlung findet gleichzeitig auf vier Ebenen statt. Meisterschaft bedeutet,
            alle vier bewusst zu gestalten.
          </p>
          <div className="principles-grid">
            <div className="principle">
              <div className="principle-number">1</div>
              <h3>Persönlichkeit</h3>
              <p>
                <strong>Die Grundlage jeder Verhandlung:</strong> Ihre innere Haltung bestimmt den Erfolg.
                Wer integer handelt und authentisch bleibt, schafft die Basis für Vertrauen. Die Wahrung
                der eigenen und fremden Persönlichkeit ist der Schlüssel zu respektvollem Miteinander.
              </p>
            </div>
            <div className="principle">
              <div className="principle-number">2</div>
              <h3>Werte</h3>
              <p>
                <strong>Das unsichtbare Fundament:</strong> Gemeinsame Werte wie Respekt, Fairness und
                Transparenz bilden die Brücke zwischen Menschen. Erst wenn Werte geteilt werden, entsteht
                echtes Vertrauen – die Währung erfolgreicher Verhandlungen.
              </p>
            </div>
            <div className="principle">
              <div className="principle-number">3</div>
              <h3>Beziehung</h3>
              <p>
                <strong>Der Multiplikator:</strong> Eine positive Beziehung macht alles möglich. Investieren
                Sie bewusst in den Beziehungsaufbau – durch Empathie, aktives Zuhören und echtes Interesse
                am Gegenüber. Gute Beziehungen überdauern einzelne Verhandlungen.
              </p>
            </div>
            <div className="principle">
              <div className="principle-number">4</div>
              <h3>Sache</h3>
              <p>
                <strong>Das sichtbare Ergebnis:</strong> Die sachliche Ebene profitiert von den anderen drei.
                Wenn Persönlichkeit gewahrt, Werte geteilt und Beziehung gestärkt sind, werden sachliche
                Lösungen kreativ und nachhaltig. Der Kuchen wird grösser, bevor er geteilt wird.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section model-phases">
        <div className="container">
          <h2>Die 7 Stufen – Der Weg zum Erfolg</h2>
          <p className="phases-intro">
            Jede erfolgreiche Verhandlung durchläuft sieben Stufen. Diese bewusst zu gestalten
            macht den Unterschied zwischen Zufallserfolgen und systematischem Verhandlungserfolg.
          </p>
          <div className="phases-container">
            <div className="phase">
              <h3>1. Kontakt</h3>
              <p className="phase-subtitle">"Der erste Eindruck zählt"</p>
              <ul>
                <li>Positive Atmosphäre schaffen</li>
                <li>Vertrauen aufbauen durch Authentizität</li>
                <li>Gemeinsame Basis etablieren</li>
                <li>Persönliche Verbindung herstellen</li>
              </ul>
            </div>
            <div className="phase">
              <h3>2. Kontext</h3>
              <p className="phase-subtitle">"Den Rahmen setzen"</p>
              <ul>
                <li>Spielregeln vereinbaren</li>
                <li>Zeitrahmen und Ablauf klären</li>
                <li>Rollen und Kompetenzen definieren</li>
                <li>Vertraulichkeit besprechen</li>
              </ul>
            </div>
            <div className="phase">
              <h3>3. Interessen</h3>
              <p className="phase-subtitle">"Hinter die Kulissen schauen"</p>
              <ul>
                <li>Bedürfnisse hinter Positionen erkunden</li>
                <li>Motive und Ziele verstehen</li>
                <li>Prioritäten identifizieren</li>
                <li>Gemeinsame Interessen entdecken</li>
              </ul>
            </div>
            <div className="phase">
              <h3>4. Optionen</h3>
              <p className="phase-subtitle">"Den Kuchen vergrössern"</p>
              <ul>
                <li>Kreatives Brainstorming fördern</li>
                <li>Alle Möglichkeiten erkunden</li>
                <li>Win-Win-Potenziale identifizieren</li>
                <li>Innovative Lösungen entwickeln</li>
              </ul>
            </div>
            <div className="phase">
              <h3>5. Kriterien</h3>
              <p className="phase-subtitle">"Objektiv bewerten"</p>
              <ul>
                <li>Faire Bewertungsmassstäbe finden</li>
                <li>Marktstandards einbeziehen</li>
                <li>Objektive Referenzen nutzen</li>
                <li>Transparenz gewährleisten</li>
              </ul>
            </div>
            <div className="phase">
              <h3>6. Konklusion</h3>
              <p className="phase-subtitle">"Nägel mit Köpfen machen"</p>
              <ul>
                <li>Vereinbarungen präzise formulieren</li>
                <li>Details klären und dokumentieren</li>
                <li>Verbindlichkeit schaffen</li>
                <li>Umsetzung planen</li>
              </ul>
            </div>
            <div className="phase">
              <h3>7. Kontinuität</h3>
              <p className="phase-subtitle">"Die Beziehung pflegen"</p>
              <ul>
                <li>Follow-up sicherstellen</li>
                <li>Beziehung weiter pflegen</li>
                <li>Aus Erfahrungen lernen</li>
                <li>Türen für Zukunft offenhalten</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section model-tools">
        <div className="container">
          <h2>Die 7 Grundwerte – Ihr innerer Kompass</h2>
          <p className="tools-intro">
            Diese sieben Werte bilden das ethische Fundament jeder erfolgreichen Verhandlung.
            Sie sind nicht nur Techniken, sondern eine Haltung, die Vertrauen schafft und
            nachhaltige Erfolge ermöglicht.
          </p>
          <div className="tools-grid">
            <div className="tool">
              <h3>Respekt</h3>
              <p>
                <strong>Die Basis allen Miteinanders:</strong> Wertschätzung für die Person, unabhängig
                von ihrer Position. Respekt bedeutet, den anderen ernst zu nehmen, zuzuhören und
                seine Perspektive zu würdigen.
              </p>
            </div>
            <div className="tool">
              <h3>Empathie</h3>
              <p>
                <strong>Die Brücke zum anderen:</strong> Sich in die Lage des Gegenübers versetzen,
                seine Gefühle und Bedürfnisse verstehen. Empathie öffnet Türen, die Argumente
                nicht öffnen können.
              </p>
            </div>
            <div className="tool">
              <h3>Partnerschaft</h3>
              <p>
                <strong>Gemeinsam statt gegeneinander:</strong> Den anderen als Partner sehen, nicht
                als Gegner. Zusammen Lösungen entwickeln, die für beide Seiten Mehrwert schaffen.
              </p>
            </div>
            <div className="tool">
              <h3>Kreativität</h3>
              <p>
                <strong>Neue Wege entdecken:</strong> Über den Tellerrand schauen, unkonventionelle
                Lösungen finden. Kreativität macht aus einem Nullsummenspiel eine Win-Win-Situation.
              </p>
            </div>
            <div className="tool">
              <h3>Fairness</h3>
              <p>
                <strong>Der Massstab für Nachhaltigkeit:</strong> Gerechte Lösungen finden, die
                beide Seiten als fair empfinden. Fairness schafft Zufriedenheit und dauerhafte
                Geschäftsbeziehungen.
              </p>
            </div>
            <div className="tool">
              <h3>Logik</h3>
              <p>
                <strong>Die rationale Basis:</strong> Nachvollziehbare Argumente, transparente
                Kriterien, objektive Bewertungen. Logik schafft Verständnis und Akzeptanz.
              </p>
            </div>
            <div className="tool">
              <h3>Nachhaltigkeit</h3>
              <p>
                <strong>Der lange Atem:</strong> Lösungen entwickeln, die dauerhaft funktionieren.
                Nicht nur an heute denken, sondern Beziehungen und Vereinbarungen für die Zukunft
                gestalten.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section model-benefits">
        <div className="container">
          <h2>Ihre Vorteile mit dem Zürcher Verhandlungsmodell®</h2>
          <div className="benefits-container">
            <div className="benefit-card">
              <h3>Strukturierte Herangehensweise</h3>
              <p>
                Ein klarer Rahmen gibt Sicherheit und ermöglicht systematisches Vorgehen auch in
                komplexen Verhandlungssituationen.
              </p>
            </div>
            <div className="benefit-card">
              <h3>Universelle Anwendbarkeit</h3>
              <p>
                Das Modell funktioniert branchenübergreifend und kulturübergreifend – von lokalen
                bis zu internationalen Verhandlungen.
              </p>
            </div>
            <div className="benefit-card">
              <h3>Nachhaltige Ergebnisse</h3>
              <p>
                Durch den Fokus auf Win-Win-Lösungen entstehen tragfähige Vereinbarungen, die
                langfristig Bestand haben.
              </p>
            </div>
            <div className="benefit-card">
              <h3>Messbare Erfolge</h3>
              <p>
                Tausende erfolgreiche Anwender bestätigen die Wirksamkeit des Modells in der
                täglichen Praxis.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section model-cta">
        <div className="container text-center">
          <div className="model-cta-content">
            <h2>Werden Sie zum Verhandlungsprofi</h2>
            <p className="cta-text">
              Lernen Sie das Zürcher Verhandlungsmodell® in unseren Seminaren kennen und
              transformieren Sie Ihre Verhandlungskompetenz.
            </p>
            <div className="cta-buttons">
              <a href="/seminare" className="btn">Zu unseren Seminaren</a>
              <a href="/kontakt" className="btn-outline">Beratung anfragen</a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Verhandlungsmodell;
## MODIFIED Requirements

### Requirement: Ebenen-Auswahl
Die Weltkarte SHALL eine Ebenen-Auswahl als Abschnitt „Ebenen“ der Kartenoptionen anbieten (siehe `map-options`). Sie SHALL zwei Ebenen zum Zu- und Abschalten enthalten: „Tektonische Platten“ und „Pazifischer Feuerring“ (englisch: „Tectonic plates“, „Pacific Ring of Fire“). Die Ebenen SHALL sich unabhängig voneinander und in beliebiger Kombination zuschalten lassen. Beim ersten Öffnen der Karte in einer Sitzung SHALL keine Ebene zugeschaltet sein. Die gewählten Ebenen SHALL für die Dauer der Sitzung erhalten bleiben, auch nach einem Wechsel in einen anderen Tab, und SHALL sichtbar bleiben, wenn das Panel der Kartenoptionen geschlossen wird. Jede Ebene in der Auswahl SHALL ein kleines Musterbild tragen, das ihrer Darstellung auf der Karte entspricht.

#### Scenario: Ebene zuschalten
- **WHEN** der Nutzer die Kartenoptionen öffnet und „Pazifischer Feuerring“ einschaltet
- **THEN** erscheint der Feuerring auf der Karte, und die Auswahl zeigt „Pazifischer Feuerring“ als eingeschaltet

#### Scenario: Mehrere Ebenen zugleich
- **WHEN** der Nutzer „Tektonische Platten“ und „Pazifischer Feuerring“ einschaltet
- **THEN** sind beide Ebenen gleichzeitig zu sehen

#### Scenario: Gleich breit wie die Legende
- **WHEN** der Nutzer die Kartenoptionen öffnet
- **THEN** stehen die Ebenen-Auswahl und die Legende im selben Panel untereinander und sind gleich breit

#### Scenario: Ebene bleibt nach dem Schließen
- **WHEN** der Nutzer „Tektonische Platten“ einschaltet und das Panel der Kartenoptionen schließt
- **THEN** sind die Plattengrenzen weiterhin auf der Karte zu sehen

#### Scenario: Start ohne Ebenen
- **WHEN** der Nutzer die Weltkarte zum ersten Mal in der Sitzung öffnet
- **THEN** ist keine Ebene zugeschaltet

#### Scenario: Auswahl bleibt in der Sitzung
- **WHEN** der Nutzer eine Ebene einschaltet, in den Tab „Einstellungen“ wechselt und zur Weltkarte zurückkehrt
- **THEN** ist die Ebene weiterhin eingeschaltet

# map-options Specification

## Purpose

Ein einziger runder Button bündelt die Kartenoptionen (Ansicht, Ebenen, Legende) in einem Panel, damit die Karte frei bleibt.

## Requirements

### Requirement: Kartenoptionen
Die Weltkarte SHALL oben links einen einzigen runden Button „Kartenoptionen“ (englisch: „Map options“) zeigen, der nur ein Regler-Symbol trägt. Weitere Panels für Legende, Ebenen oder Ansicht SHALL die Karte nicht zeigen. Der Button SHALL ein Panel öffnen und schließen, das untereinander die Abschnitte „Ansicht“ (siehe `volcano-display-mode`), „Ebenen“ (siehe `map-layers`) und „Legende“ (siehe `volcano-markers`) enthält, jeweils mit Überschrift. Beim Öffnen der Karte SHALL das Panel geschlossen sein. Escape, ein Klick oder Tippen auf die Karte und ein erneutes Auslösen des Buttons SHALL das Panel schließen. Schließt es per Escape oder Button, SHALL der Fokus auf dem Button liegen. Solange „Alle Vulkane“ oder mindestens eine Ebene eingeschaltet ist, SHALL der Button eine kleine Markierung tragen, die nicht nur über die Farbe erkennbar ist. Das Panel SHALL vollständig im Bildschirm liegen und bei wenig Höhe in sich scrollen.

#### Scenario: Freie Karte beim Start
- **WHEN** der Nutzer die Weltkarte öffnet
- **THEN** sieht er oben links nur den runden Button mit Regler-Symbol und keine Legende, Ebenen-Auswahl oder Schalter

#### Scenario: Panel öffnen
- **WHEN** der Nutzer auf den Button tippt
- **THEN** öffnet sich das Panel mit den Abschnitten „Ansicht“, „Ebenen“ und „Legende“

#### Scenario: Panel schließen
- **WHEN** das Panel offen ist und der Nutzer Escape drückt
- **THEN** schließt sich das Panel, und der Fokus liegt auf dem Button

#### Scenario: Klick auf die Karte
- **WHEN** das Panel offen ist und der Nutzer auf eine freie Stelle der Karte klickt
- **THEN** schließt sich das Panel

#### Scenario: Markierung bei aktiven Optionen
- **WHEN** der Nutzer „Pazifischer Feuerring“ einschaltet und das Panel schließt
- **THEN** trägt der Button eine Markierung; schaltet er alle Ebenen aus und „Alle Vulkane“ ist aus, verschwindet sie

#### Scenario: Smartphone
- **WHEN** der Nutzer das Panel auf einem Bildschirm mit 375 × 667 px öffnet
- **THEN** liegt das Panel vollständig im Bildschirm, und alle Abschnitte lassen sich erreichen

### Requirement: Kartenoptionen barrierefrei bedienbar
Der Button SHALL per Tastatur erreichbar und per Enter oder Leertaste auslösbar sein, eine Zielfläche von mindestens 44 × 44 CSS-Pixeln haben und einen sprachabhängigen zugänglichen Namen tragen. Er SHALL seinen Zustand (offen/geschlossen) für Screenreader nennen. Trägt er die Markierung, SHALL der zugängliche Name das nennen (z. B. „Kartenoptionen, Anpassungen aktiv“). Button und Panel SHALL sich vom Kartenhintergrund mit einem Kontrast von mindestens 3:1 abheben. Im offenen Panel SHALL die Tabulatortaste nach dem Button zuerst die Elemente des Panels erreichen.

#### Scenario: Per Tastatur öffnen
- **WHEN** der Nutzer den Button mit der Tabulatortaste fokussiert und Enter drückt
- **THEN** öffnet sich das Panel, ein Screenreader nennt den Button als geöffnet, und die nächste Tabulatortaste erreicht den Schalter „Alle Vulkane“

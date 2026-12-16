## ADDED Requirements

### Requirement: Laden der Vulkandaten
Die Karte SHALL bedienbar sein, bevor die Vulkandaten geladen sind. Solange sie laden, SHALL ein für Screenreader angekündigter Hinweis „Vulkane werden geladen …“ (englisch: „Loading volcanoes …“) erscheinen. Lassen sich die Daten nicht laden, SHALL die Karte die Vulkane der Startauswahl zeigen und einen unaufdringlichen Hinweis anzeigen, dass im Moment nicht alle Vulkane geladen werden konnten.

#### Scenario: Langsames Netz
- **WHEN** die Vulkandaten noch laden
- **THEN** lässt sich die Karte bereits drehen und zoomen, und der Hinweis „Vulkane werden geladen …“ ist zu sehen

#### Scenario: Daten nicht erreichbar
- **WHEN** die Vulkandaten nicht geladen werden können
- **THEN** zeigt die Karte die Vulkane der Startauswahl und den Hinweis, dass nicht alle Vulkane geladen werden konnten

## MODIFIED Requirements

### Requirement: Vollbildkarte als Startseite
Die Weltkarte SHALL den gesamten verfügbaren Bereich zwischen Kopfbereich und Navigation ausfüllen und Landmassen und Ozeane der ganzen Erde zeigen. Ozeane SHALL in tiefem Blau, Landmassen in einem erdigen Grau-/Braunton dargestellt werden. Die Karte SHALL alle Vulkane zeigen, je nach Zoomstufe als einzelne Marker (siehe `volcano-markers`) oder zu Gruppen zusammengefasst (siehe `volcano-clusters`).

#### Scenario: Karte beim Start
- **WHEN** der Nutzer die Anwendung öffnet
- **THEN** füllt die Karte den Inhaltsbereich aus und zeigt Kontinente, Ozeane sowie Vulkane als Gruppen oder Marker

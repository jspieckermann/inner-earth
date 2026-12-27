## MODIFIED Requirements

### Requirement: Seitenwechsel beginnt oben
Folgt der Nutzer einem Link auf eine andere Seite der Anwendung, SHALL die neue Seite an ihrem Anfang gezeigt werden, unabhängig davon, wie weit die vorherige Seite gescrollt war. Zeigt der Link auf einen vorhandenen Abschnitt eines Kapitels, SHALL stattdessen dieser Abschnitt zu sehen sein (siehe `volcano-knowledge`).

#### Scenario: Aus der Mitte einer Seite in ein Kapitel
- **WHEN** der Nutzer auf der Detailseite des Chimborazo nach unten scrollt und dort dem Link in das Kapitel „Die Erde von innen“ folgt
- **THEN** ist der Anfang des Kapitels mit seiner Hauptüberschrift zu sehen

#### Scenario: Aus der Mitte einer Seite in einen Abschnitt
- **WHEN** der Nutzer auf der Detailseite des Yellowstone nach unten scrollt und dort dem Link der Brücke „Hotspots“ folgt
- **THEN** ist der Abschnitt „Über einem Hotspot“ mit seiner Überschrift zu sehen

### Requirement: Grundgestaltung und Barrierefreiheit
Die Anwendung SHALL einen dunklen, erdigen Grundton mit Akzenten in Lava-Orange verwenden. Alle Texte und Bedienelemente SHALL die WCAG-AA-Kontrastanforderungen erfüllen, und jede Seite SHALL ohne Verstöße durch eine automatisierte axe-Prüfung (WCAG 2.1 A/AA) laufen. Jede Seite SHALL genau eine Hauptüberschrift (`h1`) und Landmarken für Kopfbereich, Navigation und Hauptinhalt haben.

#### Scenario: Automatisierte Barrierefreiheitsprüfung
- **WHEN** eine axe-Prüfung auf Weltkarte, Vulkanwissen, den Kapiteln „Die Erde von innen“ und „Wie entsteht ein Vulkan?“, Entdecken & Spielen, Einstellungen, Detail-Platzhalter, Detailseite Santorin und „nicht gefunden“ läuft
- **THEN** meldet sie keine Verstöße der Stufen WCAG 2.1 A und AA

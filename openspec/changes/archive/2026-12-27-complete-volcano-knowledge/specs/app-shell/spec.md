## MODIFIED Requirements

### Requirement: Grundgestaltung und Barrierefreiheit
Die Anwendung SHALL einen dunklen, erdigen Grundton mit Akzenten in Lava-Orange verwenden. Alle Texte und Bedienelemente SHALL die WCAG-AA-Kontrastanforderungen erfüllen, und jede Seite SHALL ohne Verstöße durch eine automatisierte axe-Prüfung (WCAG 2.1 A/AA) laufen. Jede Seite SHALL genau eine Hauptüberschrift (`h1`) und Landmarken für Kopfbereich, Navigation und Hauptinhalt haben.

#### Scenario: Automatisierte Barrierefreiheitsprüfung
- **WHEN** eine axe-Prüfung auf Weltkarte, Weltkarte mit Typfilter, Vulkanwissen, allen sieben Kapiteln, Glossar, einer offenen Begriffserklärung, Entdecken & Spielen, Einstellungen, Detail-Platzhalter, Detailseite Santorin und „nicht gefunden“ läuft
- **THEN** meldet sie keine Verstöße der Stufen WCAG 2.1 A und AA

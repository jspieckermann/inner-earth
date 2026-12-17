## MODIFIED Requirements

### Requirement: Platzhalter für noch nicht umgesetzte Bereiche
Die Bereiche Vulkanwissen und Entdecken & Spielen SHALL vorerst eine Platzhalterseite zeigen. Dasselbe gilt für die Detailseite jedes Vulkans, dessen Detailseite noch nicht fertig ist (siehe `volcano-detail-page`). Die Platzhalterseite SHALL den Namen des Bereichs als Überschrift und einen Hinweis „Dieser Bereich entsteht gerade.“ (bzw. englische Entsprechung) enthalten. Die Platzhalter-Detailseite SHALL einen Link zurück zur Weltkarte anbieten.

#### Scenario: Platzhalter Vulkanwissen
- **WHEN** der Nutzer den Bereich Vulkanwissen öffnet
- **THEN** sieht er die Überschrift „Vulkanwissen“ und den Hinweis, dass der Bereich gerade entsteht

#### Scenario: Platzhalter Detailseite
- **WHEN** der Nutzer `/volcano/vesuvius` öffnet
- **THEN** sieht er eine Platzhalterseite mit einem Link „Zurück zur Weltkarte“, und kein Navigationseintrag ist als aktiv markiert

#### Scenario: Fertige Detailseite statt Platzhalter
- **WHEN** der Nutzer `/volcano/santorini` öffnet
- **THEN** sieht er die Detailseite von Santorin statt der Platzhalterseite, und kein Navigationseintrag ist als aktiv markiert

### Requirement: Seitentitel im Browser
Der Titel des Browser-Tabs SHALL den aktuellen Bereich und „Inside Earth“ nennen (z. B. „Vulkanwissen · Inside Earth“) und der gewählten Sprache folgen. Auf einer fertigen Vulkan-Detailseite SHALL statt des Bereichs der Name des Vulkans in der aktuellen Sprache stehen.

#### Scenario: Titel nach Navigation
- **WHEN** der Nutzer zum Bereich Einstellungen wechselt
- **THEN** lautet der Titel des Browser-Tabs „Einstellungen · Inside Earth“

#### Scenario: Titel der Detailseite
- **WHEN** der Nutzer die Detailseite von Santorin öffnet und danach die Sprache auf Englisch stellt
- **THEN** lautet der Titel zuerst „Santorin · Inside Earth“ und danach „Santorini · Inside Earth“

### Requirement: Grundgestaltung und Barrierefreiheit
Die Anwendung SHALL einen dunklen, erdigen Grundton mit Akzenten in Lava-Orange verwenden. Alle Texte und Bedienelemente SHALL die WCAG-AA-Kontrastanforderungen erfüllen, und jede Seite SHALL ohne Verstöße durch eine automatisierte axe-Prüfung (WCAG 2.1 A/AA) laufen. Jede Seite SHALL genau eine Hauptüberschrift (`h1`) und Landmarken für Kopfbereich, Navigation und Hauptinhalt haben.

#### Scenario: Automatisierte Barrierefreiheitsprüfung
- **WHEN** eine axe-Prüfung auf Weltkarte, Vulkanwissen, Entdecken & Spielen, Einstellungen, Detail-Platzhalter, Detailseite Santorin und „nicht gefunden“ läuft
- **THEN** meldet sie keine Verstöße der Stufen WCAG 2.1 A und AA

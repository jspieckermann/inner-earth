## ADDED Requirements

### Requirement: Seitenwechsel beginnt oben
Folgt der Nutzer einem Link auf eine andere Seite der Anwendung, SHALL die neue Seite an ihrem Anfang gezeigt werden, unabhängig davon, wie weit die vorherige Seite gescrollt war.

#### Scenario: Aus der Mitte einer Seite in ein Kapitel
- **WHEN** der Nutzer auf der Detailseite des Chimborazo nach unten scrollt und dort dem Link in das Kapitel „Die Erde von innen“ folgt
- **THEN** ist der Anfang des Kapitels mit seiner Hauptüberschrift zu sehen

### Requirement: Platzhalter für unfertige Bereiche und Detailseiten
Der Bereich Entdecken & Spielen SHALL vorerst eine Platzhalterseite zeigen. Dasselbe gilt für die Detailseite jedes Vulkans, dessen Detailseite noch nicht fertig ist (siehe `volcano-detail-page`). Die Platzhalterseite SHALL den Namen des Bereichs als Überschrift und einen Hinweis „Dieser Bereich entsteht gerade.“ (bzw. englische Entsprechung) enthalten. Die Platzhalter-Detailseite SHALL einen Link zurück zur Weltkarte anbieten.

#### Scenario: Platzhalter Entdecken & Spielen
- **WHEN** der Nutzer den Bereich Entdecken & Spielen öffnet
- **THEN** sieht er die Überschrift „Entdecken & Spielen“ und den Hinweis, dass der Bereich gerade entsteht

#### Scenario: Platzhalter Detailseite
- **WHEN** der Nutzer `/volcano/shasta` öffnet, die Adresse eines Vulkans ohne fertige Detailseite,
- **THEN** sieht er eine Platzhalterseite mit einem Link „Zurück zur Weltkarte“, und kein Navigationseintrag ist als aktiv markiert

#### Scenario: Fertige Detailseite statt Platzhalter
- **WHEN** der Nutzer `/volcano/santorini` öffnet
- **THEN** sieht er die Detailseite von Santorin statt der Platzhalterseite, und kein Navigationseintrag ist als aktiv markiert

## MODIFIED Requirements

### Requirement: Adressen der Bereiche
Jeder Bereich SHALL über eine eigene, sprachunabhängige Adresse direkt aufrufbar sein: Weltkarte `/map`, Vulkanwissen `/knowledge`, ein Kapitel des Vulkanwissens `/knowledge/<kapitel>`, Entdecken & Spielen `/discover`, Einstellungen `/settings`, Vulkan-Detailseite `/volcano/<kennung>`. Die Startadresse `/` SHALL zur Weltkarte weiterleiten.

#### Scenario: Aufruf der Startadresse
- **WHEN** der Nutzer die Startadresse `/` öffnet
- **THEN** wird die Weltkarte unter `/map` angezeigt

#### Scenario: Direktaufruf eines Bereichs
- **WHEN** der Nutzer `/discover` direkt im Browser öffnet
- **THEN** wird der Bereich „Entdecken & Spielen“ angezeigt und in der Navigation als aktiv markiert

#### Scenario: Direktaufruf eines Kapitels
- **WHEN** der Nutzer `/knowledge/inside-the-earth` direkt im Browser öffnet
- **THEN** wird das Kapitel „Die Erde von innen“ angezeigt, und in der Navigation ist „Vulkanwissen“ als aktiv markiert

### Requirement: Seitentitel im Browser
Der Titel des Browser-Tabs SHALL den aktuellen Bereich und „Inside Earth“ nennen (z. B. „Vulkanwissen · Inside Earth“) und der gewählten Sprache folgen. Auf einer fertigen Vulkan-Detailseite SHALL statt des Bereichs der Name des Vulkans in der aktuellen Sprache stehen, in einem Kapitel des Vulkanwissens der Titel des Kapitels.

#### Scenario: Titel nach Navigation
- **WHEN** der Nutzer zum Bereich Einstellungen wechselt
- **THEN** lautet der Titel des Browser-Tabs „Einstellungen · Inside Earth“

#### Scenario: Titel der Detailseite
- **WHEN** der Nutzer die Detailseite von Santorin öffnet und danach die Sprache auf Englisch stellt
- **THEN** lautet der Titel zuerst „Santorin · Inside Earth“ und danach „Santorini · Inside Earth“

#### Scenario: Titel eines Kapitels
- **WHEN** der Nutzer das Kapitel „Die Erde von innen“ öffnet und danach zur Kapitelübersicht zurückkehrt
- **THEN** lautet der Titel zuerst „Die Erde von innen · Inside Earth“ und danach „Vulkanwissen · Inside Earth“

### Requirement: Grundgestaltung und Barrierefreiheit
Die Anwendung SHALL einen dunklen, erdigen Grundton mit Akzenten in Lava-Orange verwenden. Alle Texte und Bedienelemente SHALL die WCAG-AA-Kontrastanforderungen erfüllen, und jede Seite SHALL ohne Verstöße durch eine automatisierte axe-Prüfung (WCAG 2.1 A/AA) laufen. Jede Seite SHALL genau eine Hauptüberschrift (`h1`) und Landmarken für Kopfbereich, Navigation und Hauptinhalt haben.

#### Scenario: Automatisierte Barrierefreiheitsprüfung
- **WHEN** eine axe-Prüfung auf Weltkarte, Vulkanwissen, Kapitel „Die Erde von innen“, Entdecken & Spielen, Einstellungen, Detail-Platzhalter, Detailseite Santorin und „nicht gefunden“ läuft
- **THEN** meldet sie keine Verstöße der Stufen WCAG 2.1 A und AA

## REMOVED Requirements

### Requirement: Platzhalter für noch nicht umgesetzte Bereiche
**Reason**: Der Bereich Vulkanwissen ist kein Platzhalter mehr.
**Migration**: Ersetzt durch „Platzhalter für unfertige Bereiche und Detailseiten“ mit gleichem Verhalten für Entdecken & Spielen und unfertige Detailseiten; Vulkanwissen beschreibt `volcano-knowledge`.

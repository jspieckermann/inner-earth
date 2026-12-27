# app-shell Specification

## Purpose

Der Rahmen von Inside Earth: Kopfbereich, Hauptnavigation zwischen den Tabs, Seitenstruktur und Grundgestaltung, in die alle Bereiche der Anwendung eingebettet werden.

## Requirements

### Requirement: Kopfbereich mit Titel
Die Anwendung SHALL auf jeder Seite einen Kopfbereich mit dem Titel „Inside Earth“ anzeigen. Ein Klick auf den Titel SHALL zur Weltkarte führen.

#### Scenario: Titel führt zur Karte
- **WHEN** der Nutzer auf einer beliebigen Seite auf den Titel „Inside Earth“ klickt
- **THEN** wird die Weltkarte angezeigt

### Requirement: Hauptnavigation mit vier Tabs
Die Anwendung SHALL eine Hauptnavigation mit genau diesen Einträgen in dieser Reihenfolge anbieten: „Weltkarte“, „Vulkanwissen“, „Entdecken & Spielen“, „Einstellungen“. Jeder Eintrag SHALL neben dem Text ein Symbol tragen. Der aktive Eintrag SHALL visuell hervorgehoben und für Screenreader als aktuelle Seite gekennzeichnet sein. Die Vulkan-Detailseite SHALL kein eigener Navigationseintrag sein.

#### Scenario: Wechsel zwischen Tabs
- **WHEN** der Nutzer in der Navigation auf „Vulkanwissen“ klickt
- **THEN** wird der Bereich Vulkanwissen angezeigt und der Eintrag „Vulkanwissen“ ist als aktuelle Seite markiert

#### Scenario: Aktiver Eintrag nicht nur über Farbe erkennbar
- **WHEN** ein Tab aktiv ist
- **THEN** unterscheidet sich sein Navigationseintrag zusätzlich zur Farbe durch ein weiteres Merkmal (z. B. Unterstreichung oder Gewicht)

### Requirement: Responsives Navigationslayout
Die Navigation SHALL auf schmalen Bildschirmen (Smartphone) als Leiste am unteren Bildschirmrand und auf breiteren Bildschirmen (ab Tablet) im Kopfbereich erscheinen. Alle Bedienelemente SHALL auf Touch-Geräten eine Zielgröße von mindestens 44 × 44 CSS-Pixeln haben.

#### Scenario: Smartphone-Ansicht
- **WHEN** die Anwendung in einem Fenster mit 375 px Breite geöffnet wird
- **THEN** befindet sich die Hauptnavigation am unteren Bildschirmrand und alle vier Einträge sind ohne Scrollen sichtbar

#### Scenario: Desktop-Ansicht
- **WHEN** die Anwendung in einem Fenster mit 1280 px Breite geöffnet wird
- **THEN** befindet sich die Hauptnavigation im Kopfbereich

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

### Requirement: Seite „nicht gefunden“
Bei einer unbekannten Adresse SHALL die Anwendung eine Seite „Seite nicht gefunden“ mit einem Link zur Weltkarte anzeigen.

#### Scenario: Unbekannte Adresse
- **WHEN** der Nutzer `/gibt-es-nicht` öffnet
- **THEN** sieht er die Meldung „Seite nicht gefunden“ und einen Link zur Weltkarte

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

### Requirement: Tastaturbedienung und Fokusführung
Die Anwendung SHALL vollständig per Tastatur bedienbar sein. Als erstes fokussierbares Element SHALL ein Sprunglink „Zum Inhalt springen“ erscheinen, sobald er Fokus erhält. Nach einem Seitenwechsel SHALL der Fokus auf den Hauptinhalt bzw. dessen Überschrift gesetzt werden. Fokussierte Elemente SHALL einen deutlich sichtbaren Fokusrahmen haben.

#### Scenario: Sprunglink
- **WHEN** der Nutzer auf einer frisch geladenen Seite einmal die Tabulatortaste drückt
- **THEN** erscheint der Link „Zum Inhalt springen“, und seine Aktivierung setzt den Fokus in den Hauptinhalt

#### Scenario: Fokus nach Seitenwechsel
- **WHEN** der Nutzer per Tastatur in der Navigation „Einstellungen“ aktiviert
- **THEN** liegt der Fokus anschließend im Hauptinhalt der Einstellungsseite

### Requirement: Grundgestaltung und Barrierefreiheit
Die Anwendung SHALL einen dunklen, erdigen Grundton mit Akzenten in Lava-Orange verwenden. Alle Texte und Bedienelemente SHALL die WCAG-AA-Kontrastanforderungen erfüllen, und jede Seite SHALL ohne Verstöße durch eine automatisierte axe-Prüfung (WCAG 2.1 A/AA) laufen. Jede Seite SHALL genau eine Hauptüberschrift (`h1`) und Landmarken für Kopfbereich, Navigation und Hauptinhalt haben.

#### Scenario: Automatisierte Barrierefreiheitsprüfung
- **WHEN** eine axe-Prüfung auf Weltkarte, Vulkanwissen, den Kapiteln „Die Erde von innen“, „Wie entsteht ein Vulkan?“, „Vulkantypen“ und „Wie ein Vulkan ausbricht“, Entdecken & Spielen, Einstellungen, Detail-Platzhalter, Detailseite Santorin und „nicht gefunden“ läuft
- **THEN** meldet sie keine Verstöße der Stufen WCAG 2.1 A und AA

### Requirement: Seitenwechsel beginnt oben
Folgt der Nutzer einem Link auf eine andere Seite der Anwendung, SHALL die neue Seite an ihrem Anfang gezeigt werden, unabhängig davon, wie weit die vorherige Seite gescrollt war. Zeigt der Link auf einen vorhandenen Abschnitt eines Kapitels, SHALL stattdessen dieser Abschnitt zu sehen sein (siehe `volcano-knowledge`).

#### Scenario: Aus der Mitte einer Seite in ein Kapitel
- **WHEN** der Nutzer auf der Detailseite des Chimborazo nach unten scrollt und dort dem Link in das Kapitel „Die Erde von innen“ folgt
- **THEN** ist der Anfang des Kapitels mit seiner Hauptüberschrift zu sehen

#### Scenario: Aus der Mitte einer Seite in einen Abschnitt
- **WHEN** der Nutzer auf der Detailseite des Yellowstone nach unten scrollt und dort dem Link der Brücke „Hotspots“ folgt
- **THEN** ist der Abschnitt „Über einem Hotspot“ mit seiner Überschrift zu sehen

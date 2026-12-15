# localization Specification

## Purpose

Inside Earth ist von Anfang an zweisprachig. Diese Fähigkeit legt fest, wie Deutsch und Englisch angeboten, gewechselt und gemerkt werden.

## Requirements

### Requirement: Unterstützte Sprachen und Startsprache
Die Anwendung SHALL alle Oberflächentexte auf Deutsch und Englisch anbieten. Beim ersten Aufruf ohne gespeicherte Wahl SHALL die Anwendung unabhängig von der Browsersprache auf Deutsch starten.

#### Scenario: Erster Aufruf
- **WHEN** ein Nutzer die Anwendung zum ersten Mal öffnet, auch mit englischsprachigem Browser
- **THEN** werden alle Texte auf Deutsch angezeigt

### Requirement: Sprache zur Laufzeit wechseln
Der Nutzer SHALL die Sprache in den Einstellungen wechseln können. Der Wechsel SHALL sofort und ohne Neuladen der Seite alle sichtbaren Texte einschließlich Navigation, Seitentitel und Beschriftungen der Kartenbedienelemente umstellen. Die aktuelle Seite und der Kartenausschnitt SHALL dabei erhalten bleiben.

#### Scenario: Wechsel auf Englisch
- **WHEN** der Nutzer in den Einstellungen „English“ wählt
- **THEN** zeigt die Navigation „World map“, „Volcano knowledge“, „Discover & play“ und „Settings“, und die Einstellungsseite bleibt geöffnet

### Requirement: Sprachwahl merken
Die gewählte Sprache SHALL auf dem Gerät gespeichert und beim nächsten Aufruf wiederhergestellt werden. Ist der Speicher nicht verfügbar, SHALL die Anwendung mit Deutsch weiterarbeiten, ohne Fehler anzuzeigen.

#### Scenario: Wiederkehrender Nutzer
- **WHEN** der Nutzer Englisch gewählt hat und die Anwendung später erneut öffnet
- **THEN** werden die Texte auf Englisch angezeigt

#### Scenario: Speicher nicht verfügbar
- **WHEN** der Gerätespeicher blockiert ist
- **THEN** startet die Anwendung auf Deutsch und der Sprachwechsel funktioniert für die laufende Sitzung

### Requirement: Dokumentsprache
Das `lang`-Attribut des Dokuments SHALL stets der angezeigten Sprache entsprechen (`de` bzw. `en`), damit Screenreader korrekt vorlesen.

#### Scenario: lang-Attribut nach Wechsel
- **WHEN** der Nutzer auf Englisch umschaltet
- **THEN** hat das Dokument das Attribut `lang="en"`

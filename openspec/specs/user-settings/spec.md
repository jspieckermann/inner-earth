# user-settings Specification

## Purpose

Der Tab „Einstellungen / Über / Quellen“ bündelt persönliche Einstellungen, Informationen zur Anwendung und die Nachweise der genutzten Quellen. Diese erste Ausbaustufe umfasst Sprache, „Über“ und „Quellen“.

## Requirements

### Requirement: Spracheinstellung
Die Einstellungsseite SHALL eine Auswahl der Sprache mit den Optionen „Deutsch“ und „English“ anbieten, die die aktuell aktive Sprache anzeigt. Jede Option SHALL in ihrer eigenen Sprache beschriftet sein.

#### Scenario: Aktuelle Sprache vorausgewählt
- **WHEN** der Nutzer die Einstellungen auf Deutsch öffnet
- **THEN** ist die Option „Deutsch“ ausgewählt

### Requirement: Reduzierte Bewegung nach Systemeinstellung
Die Einstellungsseite SHALL keinen eigenen Schalter für Animationen anbieten. Hat das Gerät „Bewegung reduzieren“ aktiviert, SHALL die Anwendung auf Übergangs- und Kamerabewegungsanimationen verzichten.

#### Scenario: Kein Animationsschalter
- **WHEN** der Nutzer die Einstellungsseite öffnet
- **THEN** gibt es keinen Schalter „Animationen abschalten“

#### Scenario: Systemeinstellung wird befolgt
- **WHEN** das Gerät „Bewegung reduzieren“ aktiviert hat und der Nutzer auf der Karte zoomt
- **THEN** ändert sich der Kartenausschnitt sofort ohne animierte Kamerafahrt

### Requirement: Abschnitt „Über Inside Earth“
Die Einstellungsseite SHALL einen Abschnitt „Über Inside Earth“ enthalten, der die Vision in wenigen Sätzen und den Leitsatz „Erst staunen, dann verstehen.“ (englisch: „First marvel, then understand.“) nennt.

#### Scenario: Leitsatz sichtbar
- **WHEN** der Nutzer die Einstellungsseite öffnet
- **THEN** sieht er den Abschnitt „Über Inside Earth“ mit dem Leitsatz

### Requirement: Abschnitt „Quellen“
Die Einstellungsseite SHALL einen Abschnitt „Quellen“ enthalten, der mindestens die Herkunft und Lizenz der Kartengrundlage, der Höhen- und Tiefendaten, der Satellitenfarben, der eingesetzten Kartensoftware, der Vulkandaten und der Daten der Kartenebenen (Plattengrenzen) nennt und auf die Quellen verlinkt. Bei den Vulkandaten SHALL zusätzlich die Version der Datenbank und das Datum des Datenstands stehen. Externe Links SHALL in einem neuen Tab öffnen und dies für Screenreader ankündigen.

#### Scenario: Nachweis der Kartengrundlage
- **WHEN** der Nutzer den Abschnitt „Quellen“ ansieht
- **THEN** findet er den Namen der Kartengrundlage, ihre Lizenz und einen Link zur Quelle

#### Scenario: Nachweis des Reliefs
- **WHEN** der Nutzer den Abschnitt „Quellen“ ansieht
- **THEN** findet er die Quellen der Höhen- und Tiefendaten und der Satellitenfarben mit Lizenz und Link

#### Scenario: Nachweis der Vulkandaten
- **WHEN** der Nutzer den Abschnitt „Quellen“ ansieht
- **THEN** findet er das Smithsonian Global Volcanism Program als Quelle der Vulkandaten mit Nutzungsbedingungen, Link, Version der Datenbank und Datum des Datenstands

#### Scenario: Nachweis der Ebenendaten
- **WHEN** der Nutzer den Abschnitt „Quellen“ ansieht
- **THEN** findet er die Quelle der Plattengrenzen mit Urheber, Lizenz und Link

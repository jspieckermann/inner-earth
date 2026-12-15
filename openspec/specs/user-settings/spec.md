# user-settings Specification

## Purpose

Der Tab „Einstellungen / Über / Quellen“ bündelt persönliche Einstellungen, Informationen zur Anwendung und die Nachweise der genutzten Quellen. Diese erste Ausbaustufe umfasst Sprache, Animationen, „Über“ und „Quellen“.

## Requirements

### Requirement: Spracheinstellung
Die Einstellungsseite SHALL eine Auswahl der Sprache mit den Optionen „Deutsch“ und „English“ anbieten, die die aktuell aktive Sprache anzeigt. Jede Option SHALL in ihrer eigenen Sprache beschriftet sein.

#### Scenario: Aktuelle Sprache vorausgewählt
- **WHEN** der Nutzer die Einstellungen auf Deutsch öffnet
- **THEN** ist die Option „Deutsch“ ausgewählt

### Requirement: Animationen abschalten
Die Einstellungsseite SHALL einen Schalter „Animationen abschalten“ anbieten. Ohne gespeicherte Wahl SHALL der Schalter der Systemeinstellung „Bewegung reduzieren“ des Geräts folgen. Die Wahl SHALL auf dem Gerät gespeichert werden. Bei abgeschalteten Animationen SHALL die Anwendung auf Übergangs- und Kamerabewegungsanimationen verzichten.

#### Scenario: Systemeinstellung wird übernommen
- **WHEN** das Gerät „Bewegung reduzieren“ aktiviert hat und der Nutzer noch keine eigene Wahl getroffen hat
- **THEN** ist der Schalter „Animationen abschalten“ eingeschaltet

#### Scenario: Wahl wird gemerkt
- **WHEN** der Nutzer Animationen abschaltet und die Anwendung später erneut öffnet
- **THEN** sind Animationen weiterhin abgeschaltet

#### Scenario: Kartenbewegung ohne Animation
- **WHEN** Animationen abgeschaltet sind und der Nutzer auf der Karte zwischen Globus und flacher Karte wechselt
- **THEN** wechselt die Darstellung sofort ohne animierte Kamerafahrt

### Requirement: Abschnitt „Über Inside Earth“
Die Einstellungsseite SHALL einen Abschnitt „Über Inside Earth“ enthalten, der die Vision in wenigen Sätzen und den Leitsatz „Erst staunen, dann verstehen.“ (englisch: „First marvel, then understand.“) nennt.

#### Scenario: Leitsatz sichtbar
- **WHEN** der Nutzer die Einstellungsseite öffnet
- **THEN** sieht er den Abschnitt „Über Inside Earth“ mit dem Leitsatz

### Requirement: Abschnitt „Quellen“
Die Einstellungsseite SHALL einen Abschnitt „Quellen“ enthalten, der mindestens die Herkunft und Lizenz der Kartengrundlage sowie der eingesetzten Kartensoftware nennt und auf die Quellen verlinkt. Externe Links SHALL in einem neuen Tab öffnen und dies für Screenreader ankündigen.

#### Scenario: Nachweis der Kartengrundlage
- **WHEN** der Nutzer den Abschnitt „Quellen“ ansieht
- **THEN** findet er den Namen der Kartengrundlage, ihre Lizenz und einen Link zur Quelle

## MODIFIED Requirements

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

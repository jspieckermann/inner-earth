## MODIFIED Requirements

### Requirement: Fertige Detailseite
Ein Vulkan SHALL genau dann als Vulkan mit Detailseite gelten, wenn seine Detailseite vollständig vorliegt und alle Prüfungen bestanden hat. Es SHALL dafür eine einzige, maßgebliche Liste geben. Hervorhebung auf der Karte, „Mehr erfahren“ in der Vorschau-Karte und die Detailseite selbst SHALL dieser Liste folgen. Vulkane, die nicht auf der Liste stehen, SHALL weiterhin den Platzhalter zeigen.

#### Scenario: Neue Seite wird sichtbar
- **WHEN** die Detailseite eines weiteren Vulkans fertig eingetragen wird
- **THEN** ist sein Marker hervorgehoben, seine Vorschau-Karte bietet „Mehr erfahren“ an, und unter seiner Adresse erscheint die Detailseite statt des Platzhalters

#### Scenario: Startauswahl ohne fertige Seite
- **WHEN** ein Vulkan der Startauswahl oder ein anderer Vulkan noch keine fertige Detailseite hat
- **THEN** ist sein Marker nicht hervorgehoben, und seine Vorschau-Karte bietet kein „Mehr erfahren“ an

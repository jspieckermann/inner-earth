# map-type-filter Specification

## Purpose

Die Weltkarte kann sich auf einen Vulkantyp beschränken, damit ein Kapitel zeigen kann, wo es solche Vulkane auf der Erde gibt.

## Requirements

### Requirement: Karte mit Typfilter öffnen
Unter `/map?type=<typ>` SHALL die Weltkarte nur Vulkane des genannten Typs zeigen. Dabei SHALL sie „Alle Vulkane“ einschalten und die Daten nach den Regeln von `volcano-display-mode` laden. Marker, Gruppen und deren Anzahlen SHALL sich nur auf die Vulkane des Typs beziehen. Schaltet der Nutzer „Alle Vulkane“ aus oder lassen sich die Daten nicht laden, SHALL die Karte die Vulkane dieses Typs unter den 50 bekanntesten zeigen. Ein unbekannter Typ SHALL keinen Filter setzen.

#### Scenario: Alle Schildvulkane
- **WHEN** der Nutzer `/map?type=shield` öffnet und die Daten geladen sind
- **THEN** zeigt die Karte nur Schildvulkane, und die Summe aller Anzahlen der Gruppen und der einzelnen Marker entspricht der genannten Anzahl

#### Scenario: Daten nicht erreichbar
- **WHEN** der Nutzer `/map?type=shield` öffnet und die Daten aller Vulkane nicht geladen werden können
- **THEN** erscheint der Hinweis zum Laden, und die Karte zeigt die Schildvulkane unter den bekanntesten Vulkanen

#### Scenario: Unbekannter Typ
- **WHEN** der Nutzer `/map?type=gibt-es-nicht` öffnet
- **THEN** zeigt die Karte die 50 bekanntesten Vulkane ohne Filter

### Requirement: Filter sichtbar und aufhebbar
Solange ein Typfilter gilt, SHALL die Karte ihn in einer Leiste nennen, mit dem Namen des Typs und der Anzahl der gezeigten Vulkane (z. B. „Nur Schildvulkane: 106“). Die Leiste SHALL einen Knopf zum Aufheben mit einer Zielfläche von mindestens 44 × 44 CSS-Pixeln und sprachabhängigem zugänglichem Namen enthalten. Nach dem Aufheben SHALL die Karte im selben Ausschnitt alle Vulkane des eingestellten Modus zeigen, die Adresse SHALL keinen Typ mehr nennen, und der Fokus SHALL auf der Karte liegen. Der Filter SHALL enden, wenn der Nutzer die Weltkarte über die Navigation neu öffnet. Der Browser-Schritt zurück von einer Detailseite SHALL ihn wiederherstellen. Die Leiste SHALL bei 375 px Breite keine Bedienelemente der Karte verdecken, und der Willkommenstext SHALL bei einem gesetzten Filter nicht erscheinen.

#### Scenario: Filter aufheben
- **WHEN** der Nutzer bei gesetztem Filter den Knopf zum Aufheben auslöst
- **THEN** verschwindet die Leiste, die Karte zeigt alle Vulkane, und Mittelpunkt und Zoom bleiben gleich

#### Scenario: Zurück von der Detailseite
- **WHEN** der Nutzer bei gesetztem Filter eine Detailseite öffnet und im Browser zurückgeht
- **THEN** zeigt die Karte wieder nur Vulkane dieses Typs

#### Scenario: Filter wird angesagt
- **WHEN** die Karte mit Filter geöffnet wird und die Daten geladen sind
- **THEN** sagt ein Screenreader den Typ und die Anzahl an

### Requirement: Vorschau bei gesetztem Filter
Zeigt die Karte einen Vulkan wegen des Filters nicht mehr, SHALL eine offene Vorschau-Karte dieses Vulkans schließen.

#### Scenario: Offene Vorschau passt nicht zum Filter
- **WHEN** die Vorschau des Fuji offen war und der Nutzer die Karte mit dem Filter „Schildvulkane“ öffnet
- **THEN** ist keine Vorschau-Karte offen

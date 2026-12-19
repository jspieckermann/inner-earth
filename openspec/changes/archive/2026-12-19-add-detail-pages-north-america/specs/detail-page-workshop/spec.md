## MODIFIED Requirements

### Requirement: Kartenausschnitt für jede Region
Die Mini-Karte jedes Vulkans SHALL aus denselben Geodaten und nach denselben Regeln entstehen wie die Mini-Karte von Santorin: Küsten, Plattengrenzen, gegebenenfalls Subduktionszone mit Richtung (Zacken zur oberen Platte, angegeben als Seite oder, bei gekrümmten Grenzen, als Punkt auf der oberen Platte), gegebenenfalls ein Rücken, an dem Platten auseinanderdriften (Pfeile zu beiden Seiten der Grenze, weg von ihr, auf Wunsch nur auf einem Abschnitt der Grenze), gegebenenfalls ein Hotspot (Kennzeichnung an seiner Lage, auf Wunsch mit seiner Spur aus älteren Vulkanen), Vulkanbogen, Vulkan und Nachbarvulkane, Maßstab und Nordpfeil. Für einen neuen Vulkan SHALL dafür ein kurzer Eintrag mit Ausschnitt und den darzustellenden Elementen genügen. Den Hauptvulkan SHALL die Karte auch dann zeigen, wenn er in den Vulkandaten unter anderer Kennung steht oder dort fehlt; dann gilt seine Lage aus der Startauswahl. Fehlt einer der genannten Nachbarvulkane in den Vulkandaten, fehlt bei einer Subduktionszone die Richtung oder liegt ein Hotspot außerhalb des Ausschnitts, SHALL das Erzeugen der Karte mit einer Meldung abbrechen. Der Hotspot SHALL sich nicht nur über die Farbe von Vulkanen und Plattengrenzen unterscheiden, und die Bildunterschrift SHALL ihn in Worten erklären.

#### Scenario: Unbekannter Nachbarvulkan
- **WHEN** ein Karteneintrag einen Vulkan nennt, den es in den Vulkandaten nicht gibt
- **THEN** bricht das Erzeugen ab und nennt die unbekannte Kennung

#### Scenario: Santorin unverändert
- **WHEN** die Mini-Karte von Santorin neu erzeugt wird
- **THEN** zeigt sie dieselbe Region, dieselben Elemente und dieselben Vulkane wie zuvor

#### Scenario: Gekrümmte Subduktionszone
- **WHEN** die Karte des Ätna mit der Subduktionszone vor Kalabrien erzeugt wird
- **THEN** zeigen die Zacken zur oberen Platte, also nach Nordwesten zu Kalabrien und den Liparischen Inseln

#### Scenario: Richtung fehlt
- **WHEN** ein Karteneintrag eine Subduktionszone ohne Seite und ohne Punkt der oberen Platte nennt
- **THEN** bricht das Erzeugen ab und meldet die fehlende Richtung

#### Scenario: Platten driften auseinander
- **WHEN** ein Karteneintrag einen Rücken nennt, an dem Platten auseinanderdriften
- **THEN** zeigt die Karte an der nächstgelegenen Plattengrenze Pfeile, die zu beiden Seiten von der Grenze wegweisen, und die Legende bzw. Bildunterschrift erklärt sie in Worten

#### Scenario: Pfeile nur auf dem Rücken
- **WHEN** die Grenze im Kartenausschnitt aus einem Rücken und einer Transformstörung besteht, wie in Südisland, und der Eintrag den Abschnitt des Rückens nennt
- **THEN** liegen alle Pfeilpaare auf diesem Abschnitt, und die ganze Grenze ist als Linie zu sehen

#### Scenario: Hauptvulkan außerhalb der Vulkandaten
- **WHEN** die Karte des Laacher See erzeugt wird, den die Vulkandaten nicht enthalten
- **THEN** zeigt sie den Laacher See an seiner Lage aus der Startauswahl, und das Erzeugen bricht nicht ab

#### Scenario: Hotspot mit Spur
- **WHEN** ein Karteneintrag einen Hotspot mit Lage und Spur nennt, wie auf Hawaii
- **THEN** zeigt die Karte den Hotspot an seiner Lage mit einer Kennzeichnung, die sich in Form oder Muster von den Vulkanen unterscheidet, und die Spur als Linie von den älteren Vulkanen zum Hotspot

#### Scenario: Hotspot außerhalb des Ausschnitts
- **WHEN** ein Karteneintrag einen Hotspot nennt, dessen Lage außerhalb des Kartenausschnitts liegt
- **THEN** bricht das Erzeugen ab und meldet die Lage des Hotspots

#### Scenario: Bestehende Karten unverändert
- **WHEN** die Mini-Karten der zwölf bestehenden Detailseiten nach der Erweiterung neu erzeugt werden
- **THEN** sind sie unverändert, und keine zeigt einen Hotspot

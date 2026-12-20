## MODIFIED Requirements

### Requirement: Kartenausschnitt für jede Region
Die Mini-Karte jedes Vulkans SHALL aus denselben Geodaten und nach denselben Regeln entstehen wie die Mini-Karte von Santorin: Küsten, Plattengrenzen, gegebenenfalls eine oder mehrere Subduktionszonen, jede mit eigener Richtung (Zacken zur oberen Platte, angegeben als Seite oder, bei gekrümmten Grenzen, als Punkt auf der oberen Platte), gegebenenfalls ein Rücken, an dem Platten auseinanderdriften (Pfeile zu beiden Seiten der Grenze, weg von ihr, auf Wunsch nur auf einem Abschnitt der Grenze), gegebenenfalls ein Hotspot (Kennzeichnung an seiner Lage, auf Wunsch mit seiner Spur aus älteren Vulkanen), Vulkanbogen, Vulkan und Nachbarvulkane, Maßstab und Nordpfeil. Für einen neuen Vulkan SHALL dafür ein kurzer Eintrag mit Ausschnitt und den darzustellenden Elementen genügen. Den Hauptvulkan SHALL die Karte auch dann zeigen, wenn er in den Vulkandaten unter anderer Kennung steht oder dort fehlt; dann gilt seine Lage aus der Startauswahl. Fehlt einer der genannten Nachbarvulkane in den Vulkandaten, fehlt bei einer der Subduktionszonen die Richtung, nennen zwei Subduktionszonen dieselbe Plattengrenze oder liegt ein Hotspot außerhalb des Ausschnitts, SHALL das Erzeugen der Karte mit einer Meldung abbrechen. Der Hotspot SHALL sich nicht nur über die Farbe von Vulkanen und Plattengrenzen unterscheiden, und die Bildunterschrift SHALL ihn in Worten erklären.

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
- **WHEN** ein Karteneintrag eine Subduktionszone ohne Seite und ohne Punkt der oberen Platte nennt, auch als eine von mehreren
- **THEN** bricht das Erzeugen ab und meldet die fehlende Richtung

#### Scenario: Zwei Subduktionszonen mit entgegengesetzter Richtung
- **WHEN** die Karte von Luzon mit dem Manilagraben im Westen und dem Philippinengraben im Osten erzeugt wird
- **THEN** zeigt sie beide Gräben als Linien mit Zacken, die Zacken des Manilagrabens zeigen nach Osten und die des Philippinengrabens nach Westen, also beide zur Insel hin, und die Legende nennt die Subduktionszone einmal

#### Scenario: Zweimal dieselbe Grenze
- **WHEN** ein Karteneintrag zwei Subduktionszonen nennt, deren nächstgelegene Plattengrenze dieselbe ist
- **THEN** bricht das Erzeugen ab und nennt beide Einträge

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
- **WHEN** die Mini-Karten der neunzehn bestehenden Detailseiten nach der Erweiterung neu erzeugt werden
- **THEN** zeigen sie dieselben Küsten, Plattengrenzen, Subduktionszonen mit denselben Zacken, Rücken, Hotspots und Vulkane wie zuvor

### Requirement: Querschnitt-Vorlagen je Vulkantyp
Für die Vulkantypen Schichtvulkan, Schildvulkan, Caldera, Lavadom, „Vulkanfeld, Kegel oder Spalte“ und Unterseevulkan SHALL es je eine Querschnitt-Vorlage geben. Jede Vorlage SHALL die typischen Teile des Typs mit zweisprachigen Erklärungen mitbringen, mindestens Magmakammer und Schlot, und sich je Vulkan anpassen lassen: Höhe, Kraterbreite, Lage des Meeresspiegels, zusätzliche oder umbenannte Teile und eigene Texte. Zusätzliche Teile SHALL auch aus Eis bestehen können, etwa ein Gletscher; Eis SHALL sich von Wasser und Gestein nicht nur über die Farbe unterscheiden. Ein Querschnitt aus einer Vorlage SHALL alle Anforderungen des beschrifteten Querschnitts der Detailseite erfüllen. Vulkankomplexe SHALL die Vorlage ihres vorherrschenden Typs nutzen. Die Beschriftung des Meeresspiegels SHALL über Wasser stehen, nicht auf Gestein. Ist das Wasser kein Meer, etwa ein See in einer Caldera, SHALL sich die Beschriftung der Wasseroberfläche je Vulkan zweisprachig ersetzen lassen; ohne eigene Beschriftung SHALL sie „Meeresspiegel“ lauten.

#### Scenario: Vorlage Schichtvulkan
- **WHEN** ein Querschnitt aus der Vorlage Schichtvulkan entsteht
- **THEN** enthält er mindestens Magmakammer, Schlot, Krater und Lava- und Ascheschichten, jeweils mit deutscher und englischer Erklärung

#### Scenario: Santorin aus der Caldera-Vorlage
- **WHEN** der Querschnitt von Santorin angezeigt wird
- **THEN** beruht er auf der Caldera-Vorlage und zeigt weiterhin Magmakammer, Caldera, Calderawand, Kameni-Inseln und Meer

#### Scenario: Meeresspiegel über Wasser beschriftet
- **WHEN** ein Querschnitt aus der Caldera-Vorlage entsteht, bei dem das Meer nur im Inneren der Caldera liegt
- **THEN** steht die Beschriftung „Meeresspiegel“ über dieser Wasserfläche und nicht über Land

#### Scenario: See statt Meer
- **WHEN** ein Querschnitt aus der Caldera-Vorlage mit Wasser in der Caldera und der eigenen Beschriftung „Seespiegel“ (englisch „Lake level“) entsteht
- **THEN** steht über der Wasserfläche „Seespiegel“ bzw. auf Englisch „Lake level“, und das Wort „Meeresspiegel“ erscheint im Querschnitt nicht

#### Scenario: Gletscher aus Eis
- **WHEN** ein Querschnitt einen zusätzlichen Teil aus Eis enthält
- **THEN** erscheint dieser Teil mit eigener Füllung und eigenem Muster, unterscheidbar von Wasser und Gestein, und lässt sich wie jeder Teil auswählen

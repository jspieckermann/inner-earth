# detail-page-workshop Specification

## Purpose

Die Werkstatt für Detailseiten legt fest, wie neue Vulkan-Detailseiten entstehen und wann eine Seite fertig ist. Mit ihr bekommt jeder weitere Vulkan eine vollständige Seite in derselben Qualität wie Santorin, ohne Karte, Querschnitt und Bild jedes Mal neu zu bauen.

## Requirements

### Requirement: Fertige Detailseite
Ein Vulkan SHALL genau dann als Vulkan mit Detailseite gelten, wenn seine Detailseite vollständig vorliegt und alle Prüfungen bestanden hat. Es SHALL dafür eine einzige, maßgebliche Liste geben. Hervorhebung auf der Karte, „Mehr erfahren“ in der Vorschau-Karte und die Detailseite selbst SHALL dieser Liste folgen. Vulkane, die nicht auf der Liste stehen, SHALL weiterhin den Platzhalter zeigen.

#### Scenario: Neue Seite wird sichtbar
- **WHEN** die Detailseite eines weiteren Vulkans fertig eingetragen wird
- **THEN** ist sein Marker hervorgehoben, seine Vorschau-Karte bietet „Mehr erfahren“ an, und unter seiner Adresse erscheint die Detailseite statt des Platzhalters

#### Scenario: Startauswahl ohne fertige Seite
- **WHEN** ein Vulkan der Startauswahl wie der Fuji noch keine fertige Detailseite hat
- **THEN** ist sein Marker nicht hervorgehoben, und seine Vorschau-Karte bietet kein „Mehr erfahren“ an

### Requirement: Qualitätsprüfung jeder Detailseite
Jede fertige Detailseite SHALL eine automatische Prüfung bestehen, bevor sie erscheint. Die Prüfung SHALL mindestens verlangen:
- alle Abschnitte des festen Aufbaus sind gefüllt
- jeder Text liegt auf Deutsch und Englisch vor
- „Das Wichtigste in 30 Sekunden“ hat 3–5 und „Wusstest du?“ 2–3 Einträge
- die Kurzbeschreibung im Kopfbereich ist höchstens 160 Zeichen lang
- es gibt mindestens zwei Wissens-Brücken
- die Zeitleiste ist zeitlich geordnet und endet mit dem letzten bekannten Ausbruch
- Steckbrief und Mini-Karte passen zu den Vulkandaten
- jede Quelle hat einen Titel und eine Herkunft (Link oder „Eigene Illustration, Inside Earth“); übernommene Bilder und Kartendaten haben zusätzlich eine Lizenz (zitierte Fachliteratur braucht keine)
- Kopfbild, Kartengrundlage und Vulkandaten sind unter den Quellen genannt
- „zuletzt geprüft“ und „Stand“ sind gültige Daten, die nicht in der Zukunft liegen

Besteht eine Seite die Prüfung nicht, SHALL die Prüfung jeden Mangel einzeln mit dem Vulkan nennen.

#### Scenario: Fehlende Übersetzung
- **WHEN** in einer Detailseite ein Text nur auf Deutsch vorliegt
- **THEN** schlägt die Prüfung fehl und nennt den Vulkan und den Mangel „Text ohne Englisch“

#### Scenario: Alle fertigen Seiten bestehen
- **WHEN** die Prüfung über alle fertigen Detailseiten läuft
- **THEN** meldet sie für Santorin keinen Mangel

### Requirement: Kartenausschnitt für jede Region
Die Mini-Karte jedes Vulkans SHALL aus denselben Geodaten und nach denselben Regeln entstehen wie die Mini-Karte von Santorin: Küsten, Plattengrenzen, gegebenenfalls Subduktionszone mit Richtung (Zacken zur oberen Platte, angegeben als Seite oder, bei gekrümmten Grenzen, als Punkt auf der oberen Platte), Vulkanbogen, Vulkan und Nachbarvulkane, Maßstab und Nordpfeil. Für einen neuen Vulkan SHALL dafür ein kurzer Eintrag mit Ausschnitt und den darzustellenden Elementen genügen. Fehlt einer der genannten Nachbarvulkane in den Vulkandaten oder fehlt bei einer Subduktionszone die Richtung, SHALL das Erzeugen der Karte mit einer Meldung abbrechen.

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

### Requirement: Querschnitt-Vorlagen je Vulkantyp
Für die Vulkantypen Schichtvulkan, Schildvulkan, Caldera, Lavadom, „Vulkanfeld, Kegel oder Spalte“ und Unterseevulkan SHALL es je eine Querschnitt-Vorlage geben. Jede Vorlage SHALL die typischen Teile des Typs mit zweisprachigen Erklärungen mitbringen, mindestens Magmakammer und Schlot, und sich je Vulkan anpassen lassen: Höhe, Kraterbreite, Lage des Meeresspiegels, zusätzliche oder umbenannte Teile und eigene Texte. Ein Querschnitt aus einer Vorlage SHALL alle Anforderungen des beschrifteten Querschnitts der Detailseite erfüllen. Vulkankomplexe SHALL die Vorlage ihres vorherrschenden Typs nutzen. Die Beschriftung des Meeresspiegels SHALL über Wasser stehen, nicht auf Gestein.

#### Scenario: Vorlage Schichtvulkan
- **WHEN** ein Querschnitt aus der Vorlage Schichtvulkan entsteht
- **THEN** enthält er mindestens Magmakammer, Schlot, Krater und Lava- und Ascheschichten, jeweils mit deutscher und englischer Erklärung

#### Scenario: Santorin aus der Caldera-Vorlage
- **WHEN** der Querschnitt von Santorin angezeigt wird
- **THEN** beruht er auf der Caldera-Vorlage und zeigt weiterhin Magmakammer, Caldera, Calderawand, Kameni-Inseln und Meer

#### Scenario: Meeresspiegel über Wasser beschriftet
- **WHEN** ein Querschnitt aus der Caldera-Vorlage entsteht, bei dem das Meer nur im Inneren der Caldera liegt
- **THEN** steht die Beschriftung „Meeresspiegel“ über dieser Wasserfläche und nicht über Land

### Requirement: Kopfbild mit geprüfter Lizenz
Das Kopfbild jeder Detailseite SHALL aus einer Quelle mit freier Lizenz stammen: gemeinfrei, CC0, CC BY oder CC BY-SA. Beim Übernehmen eines Bildes SHALL der Bildnachweis mit Urheber, Lizenz und Herkunft automatisch entstehen und unter „Quellen“ erscheinen. Bei CC-Lizenzen SHALL er auf den Lizenztext verlinken. Verlangt die Lizenz Namensnennung, SHALL er nennen, dass das Bild zugeschnitten wurde, und bei CC BY-SA, dass die Bearbeitung unter derselben Lizenz steht. Ein Bild mit anderer oder unbekannter Lizenz SHALL abgelehnt werden. Jedes Kopfbild SHALL in einer Größe für Smartphones und einer für große Bildschirme vorliegen.

#### Scenario: Unfreie Lizenz
- **WHEN** ein Bild mit der Lizenz CC BY-NC übernommen werden soll
- **THEN** wird es abgelehnt, mit dem Hinweis auf die nicht zugelassene Lizenz

#### Scenario: Freies Bild
- **WHEN** ein Bild unter CC BY-SA 4.0 übernommen wird
- **THEN** liegen beide Bildgrößen vor, und der Bildnachweis nennt Urheber, „CC BY-SA 4.0“ mit Link zum Lizenztext, den Zuschnitt, die Weitergabe unter derselben Lizenz und die Herkunft

### Requirement: Redaktioneller Ablauf
Neue Detailseiten SHALL in Paketen von höchstens acht Vulkanen entstehen, gruppiert nach Region. Jede Seite eines Pakets SHALL vor dem Erscheinen nacheinander:
1. als Entwurf nach dem Konzept der Detailseiten geschrieben werden
2. von der fachlichen Prüfung (Vulkanologie) ohne offene Beanstandung als „falsch“ oder „widersprüchlich“ freigegeben werden
3. von der Rechteprüfung für Bild und Daten ohne offenen kritischen Befund freigegeben werden
4. die Qualitätsprüfung und alle Tests bestehen

Die Startauswahl SHALL bei der Reihenfolge der Pakete Vorrang haben.

#### Scenario: Paket mit offenem Fachfehler
- **WHEN** die fachliche Prüfung eine Aussage einer Seite als „falsch“ einstuft
- **THEN** erscheint diese Seite nicht, bis die Aussage korrigiert und erneut geprüft ist

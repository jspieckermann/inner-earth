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
- **WHEN** ein Vulkan der Startauswahl oder ein anderer Vulkan noch keine fertige Detailseite hat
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

### Requirement: Browserprüfung jeder Detailseite
Jede fertige Detailseite SHALL automatisch im Browser geprüft werden, ohne dass für eine neue Seite neuer Testcode nötig ist.
- Auf dem Desktop SHALL jede Seite per Direktaufruf ihre Hauptüberschrift zeigen, ohne Konsolenfehler laden, die axe-Prüfung (WCAG 2.1 A/AA) ohne Verstöße bestehen und ohne waagrechtes Scrollen bleiben.
- Auf dem Smartphone (375 px Breite) SHALL jede Seite per Direktaufruf ihre Hauptüberschrift zeigen, ohne Konsolenfehler laden und ohne waagrechtes Scrollen bleiben.
- Auf Smartphone und Tablet SHALL zusätzlich eine feste Stichprobe von Seiten die axe-Prüfung ohne Verstöße bestehen; auf dem Tablet SHALL die Stichprobe außerdem ohne waagrechtes Scrollen bleiben. Die Stichprobe SHALL jede Querschnitt-Vorlage, die eine fertige Seite nutzt, und jedes Material eines Querschnitts mindestens einmal enthalten.
- Jede Seite der Stichprobe SHALL eine fertige Detailseite sein.

#### Scenario: Neue Seite ohne neuen Testcode
- **WHEN** eine neue Detailseite in die Liste der fertigen Seiten kommt
- **THEN** wird sie auf dem Desktop vollständig und auf dem Smartphone ohne axe-Prüfung geprüft, ohne dass ein Test geändert wird

#### Scenario: Waagrechtes Scrollen auf dem Smartphone
- **WHEN** eine fertige Detailseite, die nicht zur Stichprobe gehört, bei 375 px Breite breiter als das Fenster ist
- **THEN** schlägt die Prüfung fehl und nennt die Seite

#### Scenario: Stichprobe auf Tablet und Smartphone
- **WHEN** die Prüfung auf Tablet und Smartphone läuft
- **THEN** besteht jede Seite der Stichprobe die axe-Prüfung, und die Stichprobe enthält eine Seite mit Caldera, eine mit Schichtvulkan und Eis und eine mit Vulkanfeld

#### Scenario: Seite aus der Stichprobe entfernt
- **WHEN** die Stichprobe eine Seite nennt, die keine fertige Detailseite ist
- **THEN** schlägt die Prüfung fehl und nennt die Kennung

### Requirement: Realistische Bilder aus den Daten der Seite
Das Bild des Querschnitts und das Relief der Mini-Karte SHALL für jede Detailseite automatisch aus deren vorhandenen Daten entstehen: aus Umrissen und Materialien des Querschnitts bzw. aus dem Kartenausschnitt. Für einen neuen Vulkan SHALL dafür keine eigene Zeichnung nötig sein. Bild und darüberliegende Umrisse, Linien und Beschriftungen SHALL deckungsgleich sein. Jedes Bild SHALL in einer Größe für Smartphones und einer für große Bildschirme vorliegen. Beim Anzeigen einer Detailseite SHALL die Anwendung keine Höhen- oder Satellitendaten von fremden Servern laden.

#### Scenario: Neuer Vulkan
- **WHEN** für einen neuen Vulkan Querschnitt und Kartenausschnitt eingetragen sind und die Bilder erzeugt werden
- **THEN** liegen beide Bilder in beiden Größen vor, ohne dass etwas von Hand gezeichnet wurde

#### Scenario: Bild und Umriss passen zusammen
- **WHEN** ein Teil eines Querschnitts ausgewählt wird
- **THEN** liegt sein Umriss genau auf der Grenze des gezeichneten Materials

### Requirement: Fehlende und veraltete Bilder
Eine automatische Prüfung SHALL jede fertige Detailseite melden, deren Querschnittsbild oder Kartenrelief fehlt oder nicht mehr zu den Daten der Seite passt. Sie SHALL den Vulkan und das betroffene Bild nennen und ohne Netzverbindung laufen.

#### Scenario: Umriss geändert
- **WHEN** sich im Querschnitt eines Vulkans ein Umriss ändert, ohne dass das Bild neu erzeugt wird
- **THEN** schlägt die Prüfung fehl und nennt den Vulkan und den Querschnitt

#### Scenario: Bild fehlt
- **WHEN** eine Seite in die Liste der fertigen Detailseiten kommt, für die kein Kartenrelief erzeugt wurde
- **THEN** schlägt die Prüfung fehl und nennt den Vulkan und die Mini-Karte

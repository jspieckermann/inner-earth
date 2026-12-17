# volcano-clusters Specification

## Purpose

Fasst dicht beieinanderliegende Vulkane abhängig von der Zoomstufe zu Gruppen mit Anzahl zusammen. So bleibt die Karte mit allen Vulkanen der Erde übersichtlich und lädt zum Hineinzoomen ein.

## Requirements

### Requirement: Zoomabhängige Gruppenbildung
Die Karte SHALL im Modus „Alle Vulkane“ (siehe `volcano-display-mode`) Vulkane, deren Marker sich auf dem Bildschirm überdecken oder sehr dicht beieinanderliegen würden, zu einer Gruppe zusammenfassen. Im Modus „Bekannteste Vulkane“ SHALL die Karte keine Gruppen bilden. Eine Gruppe SHALL als Kreis mit der Anzahl der enthaltenen Vulkane erscheinen. Beim Hineinzoomen SHALL eine Gruppe schrittweise in kleinere Gruppen und schließlich in einzelne Vulkane zerfallen. Beim Herauszoomen SHALL sie sich wieder zusammenfügen. Jeder Vulkan SHALL zu jedem Zeitpunkt genau einmal vertreten sein, entweder als einzelner Marker oder in genau einer Gruppe. Auf der Zoomstufe „Welt“ SHALL die Karte überwiegend Gruppen zeigen. Auf der Zoomstufe „Nah“ SHALL sie alle Vulkane einzeln zeigen, ausgenommen Vulkane mit nahezu gleicher Position (siehe Auffächern).

#### Scenario: Weltansicht
- **WHEN** der Nutzer im Modus „Alle Vulkane“ die Weltansicht betrachtet
- **THEN** sieht er Gruppen mit Anzahl, z. B. über Indonesien, Japan und den Anden, und die Summe aller Anzahlen und einzelnen Marker entspricht der Gesamtzahl der Vulkane

#### Scenario: Gruppe zerfällt beim Hineinzoomen
- **WHEN** der Nutzer im Modus „Alle Vulkane“ auf Italien hineinzoomt, bis die Karte flach ist
- **THEN** zerfällt die Gruppe Italiens in kleinere Gruppen oder einzelne Marker, und spätestens auf der Zoomstufe „Nah“ sind Vesuv, Campi Flegrei und Ischia einzeln zu sehen

#### Scenario: Zusammenfügen beim Herauszoomen
- **WHEN** der Nutzer anschließend wieder auf die Weltansicht herauszoomt
- **THEN** zeigt die Karte wieder dieselben Gruppen wie vor dem Hineinzoomen

#### Scenario: Keine Gruppen bei den bekanntesten Vulkanen
- **WHEN** die Karte im Modus „Bekannteste Vulkane“ die Weltansicht zeigt
- **THEN** ist keine Gruppe zu sehen

### Requirement: Darstellung einer Gruppe
Die Größe des Kreises SHALL in vier Stufen mit der Anzahl wachsen: bis 10, bis 50, bis 200, mehr als 200 Vulkane. Enthält eine Gruppe mindestens einen aktiven Vulkan, SHALL sie einen roten Ring tragen. Gruppen ohne aktiven Vulkan SHALL keinen solchen Ring haben. Der Ring SHALL auch ohne Farbwahrnehmung als zusätzlicher Ring erkennbar sein. Die Anzahl SHALL im Zahlenformat der aktuellen Sprache erscheinen. Kreis und Anzahl SHALL sich vom Kartenhintergrund mit einem Kontrast von mindestens 3:1 bzw. 4,5:1 abheben. Gruppen auf der abgewandten Seite des Globus SHALL nicht sichtbar sein.

#### Scenario: Größenstufen
- **WHEN** eine Gruppe mit 8 und eine Gruppe mit 120 Vulkanen nebeneinander zu sehen sind
- **THEN** ist der Kreis der Gruppe mit 120 Vulkanen sichtbar größer

#### Scenario: Aktive Region aus der Ferne erkennbar
- **WHEN** eine Gruppe in der Weltansicht mindestens einen aktiven Vulkan enthält
- **THEN** trägt sie einen roten Ring, eine Gruppe nur mit schlummernden und schlafenden Vulkanen dagegen nicht

### Requirement: Vorschau einer Gruppe
Beim Überfahren mit der Maus, beim langen Drücken auf Touch-Geräten und bei Tastaturfokus SHALL eine Gruppe eine kurze Vorschau zeigen: Anzahl der Vulkane, Anzahl der aktiven Vulkane und, falls die Gruppe einen Vulkan der Startauswahl enthält, den bekanntesten davon (z. B. „127 Vulkane · davon 18 aktiv · bekanntester: Krakatau“). Die Vorschau SHALL die Karte nicht verlassen, SHALL beim Verlassen bzw. Fokusverlust verschwinden und SHALL sich mit Escape schließen lassen, ohne dass der Fokus wandert.

#### Scenario: Überfahren einer Gruppe
- **WHEN** der Nutzer mit der Maus über die Gruppe Indonesiens fährt
- **THEN** erscheint eine Vorschau mit der Anzahl der Vulkane, der Anzahl der aktiven und „bekanntester: Krakatau“ oder einem anderen Vulkan der Startauswahl in dieser Gruppe

#### Scenario: Gruppe ohne Vulkan der Startauswahl
- **WHEN** der Nutzer über eine Gruppe fährt, die keinen Vulkan der Startauswahl enthält
- **THEN** nennt die Vorschau nur die Anzahl der Vulkane und der aktiven, ohne „bekanntester“

### Requirement: Gruppe per Klick auflösen
Ein Klick, Tippen oder Auslösen per Tastatur auf eine Gruppe SHALL die Karte auf die Gruppe ausrichten und so weit hineinzoomen, dass sich die Gruppe in kleinere Gruppen oder einzelne Vulkane auflöst. Hat das Gerät „Bewegung reduzieren“ aktiviert, SHALL dies ohne animierte Kamerafahrt geschehen. Wurde die Gruppe per Tastatur ausgelöst, SHALL der Fokus danach auf dem westlichsten Marker bzw. der westlichsten Gruppe liegen, die aus ihr hervorgegangen ist. Ein Klick auf eine Gruppe SHALL eine offene Vorschau-Karte nicht schließen.

#### Scenario: Gruppe antippen
- **WHEN** der Nutzer auf die Gruppe Islands tippt
- **THEN** zoomt die Karte auf Island, und an der Stelle der Gruppe erscheinen mehrere kleinere Gruppen oder einzelne Vulkane

#### Scenario: Auflösen per Tastatur
- **WHEN** der Nutzer eine Gruppe per Tabulatortaste fokussiert und Enter drückt
- **THEN** zoomt die Karte hinein, und der Fokus liegt auf einem Marker oder einer Gruppe, die aus der ausgelösten Gruppe hervorgegangen ist

### Requirement: Auffächern übereinanderliegender Vulkane
Vulkane, die auch auf der größten Zoomstufe noch als Gruppe zusammenliegen, SHALL beim Auslösen der Gruppe strahlenförmig um ihre Position aufgefächert werden, sodass jeder einzeln erreichbar ist. Feine Linien SHALL die aufgefächerten Marker mit der gemeinsamen Position verbinden. Das Auffächern SHALL sich durch Escape, durch einen Klick auf eine freie Stelle der Karte oder durch Zoomen wieder schließen.

#### Scenario: Auffächern
- **WHEN** der Nutzer auf der größten Zoomstufe eine Gruppe auslöst, deren Vulkane nahezu dieselbe Position haben
- **THEN** werden ihre Vulkane kreisförmig um die Position einzeln angezeigt, und ein Klick auf einen davon öffnet dessen Vorschau-Karte

### Requirement: Gruppen barrierefrei bedienbar
Jede sichtbare Gruppe SHALL per Tastatur erreichbar und per Enter oder Leertaste auslösbar sein. Ihre Zielfläche SHALL mindestens 24 × 24 CSS-Pixel groß sein. Sie SHALL einen sprachabhängigen zugänglichen Namen tragen, der Anzahl, Anzahl der aktiven Vulkane und die Aktion nennt (z. B. „Gruppe mit 127 Vulkanen, davon 18 aktiv. Hineinzoomen“). Gruppen und einzelne Marker SHALL in der Tab-Reihenfolge von West nach Ost erscheinen. Erhält eine Gruppe auf der abgewandten Seite des Globus den Tastaturfokus, SHALL sich die Karte so ausrichten, dass die Gruppe sichtbar wird.

#### Scenario: Screenreader-Name einer Gruppe
- **WHEN** ein Screenreader eine Gruppe vorliest
- **THEN** nennt er die Anzahl der Vulkane, die Anzahl der aktiven und dass ein Auslösen hineinzoomt

#### Scenario: Sprachwechsel
- **WHEN** der Nutzer die Sprache auf Englisch stellt
- **THEN** lauten die zugänglichen Namen und Vorschauen der Gruppen auf Englisch, z. B. „Group of 127 volcanoes, 18 of them active. Zoom in“

### Requirement: Flüssige Darstellung
Zoomen, Verschieben und das Auflösen der Gruppen SHALL auch bei allen Vulkanen flüssig bleiben. Die Gruppen SHALL spätestens nach dem Ende einer Kamerabewegung zur neuen Zoomstufe passen.

#### Scenario: Zoomen auf einem Smartphone
- **WHEN** der Nutzer auf einem Smartphone-Bildschirm (375 px Breite) von der Weltansicht bis auf die Zoomstufe „Nah“ hineinzoomt
- **THEN** reagiert die Karte ohne spürbares Stocken, und nach dem Ende der Bewegung passen die Gruppen zur neuen Zoomstufe

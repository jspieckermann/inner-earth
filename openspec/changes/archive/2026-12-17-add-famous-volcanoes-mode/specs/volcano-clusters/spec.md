## MODIFIED Requirements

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

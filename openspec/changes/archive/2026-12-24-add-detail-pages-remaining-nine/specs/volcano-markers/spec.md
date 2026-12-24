## MODIFIED Requirements

### Requirement: Vulkan-Marker
Die Weltkarte SHALL jeden Vulkan, der gerade nicht Teil einer Gruppe ist (siehe `volcano-clusters`), als Marker an seiner geografischen Position zeigen. Die Farbe des Markers SHALL den Aktivitätsstatus zeigen: Rot = Aktiv (Ausbruch dauert an oder endete in den letzten 10 Jahren), Orange = Schlummernd (letzter Ausbruch vor weniger als 500 Jahren), Grau = Schlafend (seit über 500 Jahren kein Ausbruch). Der Status SHALL zusätzlich zur Farbe an der Form des Markers erkennbar sein. Jeder Marker SHALL ein kleines Symbol für den Vulkantyp tragen. Marker von Vulkanen mit fertiger Detailseite (siehe `detail-page-workshop`) SHALL etwas größer sein und einen kräftigeren hellen Rand tragen als die übrigen. Marker SHALL sich vom Kartenhintergrund mit einem Kontrast von mindestens 3:1 abheben. Marker auf der abgewandten Seite des Globus SHALL nicht sichtbar sein.

#### Scenario: Marker an der richtigen Stelle
- **WHEN** der Nutzer auf Italien hineinzoomt, bis keine Gruppen mehr zu sehen sind
- **THEN** sieht er Marker für Vesuv, Ätna und Stromboli an ihren Positionen

#### Scenario: Status nicht nur über Farbe
- **WHEN** ein aktiver und ein schlafender Vulkan nebeneinander angezeigt werden
- **THEN** unterscheiden sich ihre Marker in Farbe und Form

#### Scenario: Vulkan mit Detailseite hervorgehoben
- **WHEN** die Marker des Vesuv (Detailseite fertig) und eines Vulkans ohne fertige Detailseite, z. B. der Ischia, zu sehen sind
- **THEN** ist der Marker des Vesuv etwas größer und hat einen kräftigeren hellen Rand, der Marker des anderen Vulkans nicht

#### Scenario: Rückseite des Globus
- **WHEN** ein Vulkan auf der vom Betrachter abgewandten Seite des Globus liegt
- **THEN** ist sein Marker nicht zu sehen

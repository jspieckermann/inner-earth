# volcano-markers Specification

## Purpose

Startauswahl von rund 25 bekannten Vulkanen mit Kurz-Steckbrief und ihre Darstellung als Marker auf der Weltkarte. Sie ist der erste Schritt zur Karte mit allen Vulkanen der Erde.

## Requirements

### Requirement: Startauswahl der Vulkane
Die Anwendung SHALL eine kuratierte Startauswahl von 20 bis 30 Vulkanen enthalten. Die Auswahl SHALL Vulkane auf allen Kontinenten einschließlich der Antarktis umfassen und mindestens die Vulkantypen Schichtvulkan, Schildvulkan und Caldera abdecken. Jeder Vulkan SHALL einen Kurz-Steckbrief haben: Name, Land bzw. Region, Vulkantyp, Höhe in Metern, Aktivitätsstatus, letzter bekannter Ausbruch und einen kurzen, allgemein verständlichen Satz. Texte SHALL auf Deutsch und Englisch vorliegen. Jeder Vulkan SHALL eine dauerhafte, sprachunabhängige Kennung haben, die auch in der Adresse seiner Detailseite steht.

#### Scenario: Abdeckung der Startauswahl
- **WHEN** die Startauswahl geladen ist
- **THEN** enthält sie zwischen 20 und 30 Vulkane, mindestens einen auf jedem Kontinent einschließlich der Antarktis und mindestens je einen Schichtvulkan, Schildvulkan und eine Caldera

#### Scenario: Steckbrief in beiden Sprachen
- **WHEN** die Sprache auf Englisch gestellt ist
- **THEN** erscheinen Land, Vulkantyp und Status jedes Vulkans auf Englisch

### Requirement: Vulkan-Marker
Die Weltkarte SHALL jeden Vulkan der Startauswahl als Marker an seiner geografischen Position zeigen. Die Farbe des Markers SHALL den Aktivitätsstatus zeigen: Rot = Aktiv (Ausbruch dauert an oder endete in den letzten 10 Jahren), Orange = Schlummernd (letzter Ausbruch vor weniger als 500 Jahren), Grau = Schlafend (seit über 500 Jahren kein Ausbruch). Der Status SHALL zusätzlich zur Farbe an der Form des Markers erkennbar sein. Jeder Marker SHALL ein kleines Symbol für den Vulkantyp tragen. Marker SHALL sich vom Kartenhintergrund mit einem Kontrast von mindestens 3:1 abheben. Marker auf der abgewandten Seite des Globus SHALL nicht sichtbar sein.

#### Scenario: Marker an der richtigen Stelle
- **WHEN** der Nutzer die Weltkarte öffnet und auf Italien blickt
- **THEN** sieht er Marker für Vesuv, Ätna und Stromboli an ihren Positionen

#### Scenario: Status nicht nur über Farbe
- **WHEN** ein aktiver und ein schlafender Vulkan nebeneinander angezeigt werden
- **THEN** unterscheiden sich ihre Marker in Farbe und Form

#### Scenario: Rückseite des Globus
- **WHEN** ein Vulkan auf der vom Betrachter abgewandten Seite des Globus liegt
- **THEN** ist sein Marker nicht zu sehen

### Requirement: Legende
Die Weltkarte SHALL eine Legende anbieten, die die drei Aktivitätsstufen und die Typsymbole erklärt. Zu jeder Aktivitätsstufe SHALL die Legende in einem kurzen Satz nennen, wann ein Vulkan sie erhält. Die Legende SHALL sich auf- und zuklappen lassen und die Karte im zugeklappten Zustand kaum verdecken.

#### Scenario: Legende öffnen
- **WHEN** der Nutzer die Legende aufklappt
- **THEN** sieht er die Bedeutung von Rot, Orange und Grau mit der jeweiligen Markerform sowie die Symbole für Schichtvulkan, Schildvulkan und Caldera

### Requirement: Marker barrierefrei bedienbar
Jeder Marker SHALL per Tastatur erreichbar und per Enter oder Leertaste auslösbar sein. Er SHALL einen sprachabhängigen zugänglichen Namen tragen, der Name, Land, Typ und Status nennt (z. B. „Vesuv, Italien, Schichtvulkan, Schlummernd“). Die Zielfläche eines Markers SHALL mindestens 24 × 24 CSS-Pixel groß sein. Erhält ein Marker auf der abgewandten Seite des Globus den Tastaturfokus, SHALL sich die Karte so ausrichten, dass der Marker sichtbar wird.

#### Scenario: Marker per Tastatur öffnen
- **WHEN** der Nutzer mit der Tabulatortaste einen Marker fokussiert und Enter drückt
- **THEN** öffnet sich die Vorschau-Karte dieses Vulkans

#### Scenario: Screenreader-Name
- **WHEN** ein Screenreader den Marker des Fuji vorliest
- **THEN** nennt er Name, Land, Vulkantyp und Aktivitätsstatus

#### Scenario: Fokus auf verdeckten Marker
- **WHEN** der Nutzer per Tastatur einen Marker fokussiert, der auf der abgewandten Seite des Globus liegt
- **THEN** dreht sich die Karte so, dass der fokussierte Marker sichtbar ist

## MODIFIED Requirements

### Requirement: Startauswahl der Vulkane
Die Anwendung SHALL eine kuratierte Startauswahl von 20 bis 30 Vulkanen enthalten, die als Erste eine vollständige Detailseite erhalten. Ob ein Vulkan der Startauswahl schon eine Detailseite hat, SHALL sich allein danach richten, ob seine Seite fertig ist (siehe `detail-page-workshop`). Die Auswahl SHALL Vulkane auf allen Kontinenten einschließlich der Antarktis umfassen und mindestens die Vulkantypen Schichtvulkan, Schildvulkan und Caldera abdecken. Jeder Vulkan der Startauswahl SHALL zusätzlich zum Kurz-Steckbrief einen kurzen, allgemein verständlichen Satz haben. Name und Texte SHALL auf Deutsch und Englisch vorliegen; der Name SHALL dabei die in der jeweiligen Sprache übliche Form haben (z. B. „Vesuv“ bzw. „Vesuvius“). Jeder Vulkan SHALL eine dauerhafte, sprachunabhängige Kennung haben, die auch in der Adresse seiner Detailseite steht.

#### Scenario: Abdeckung der Startauswahl
- **WHEN** die Startauswahl geladen ist
- **THEN** enthält sie zwischen 20 und 30 Vulkane, mindestens einen auf jedem Kontinent einschließlich der Antarktis und mindestens je einen Schichtvulkan, Schildvulkan und eine Caldera

#### Scenario: Steckbrief in beiden Sprachen
- **WHEN** die Sprache auf Englisch gestellt ist
- **THEN** erscheinen Land, Vulkantyp und Status jedes Vulkans auf Englisch

### Requirement: Vulkan-Marker
Die Weltkarte SHALL jeden Vulkan, der gerade nicht Teil einer Gruppe ist (siehe `volcano-clusters`), als Marker an seiner geografischen Position zeigen. Die Farbe des Markers SHALL den Aktivitätsstatus zeigen: Rot = Aktiv (Ausbruch dauert an oder endete in den letzten 10 Jahren), Orange = Schlummernd (letzter Ausbruch vor weniger als 500 Jahren), Grau = Schlafend (seit über 500 Jahren kein Ausbruch). Der Status SHALL zusätzlich zur Farbe an der Form des Markers erkennbar sein. Jeder Marker SHALL ein kleines Symbol für den Vulkantyp tragen. Marker von Vulkanen mit fertiger Detailseite (siehe `detail-page-workshop`) SHALL etwas größer sein und einen kräftigeren hellen Rand tragen als die übrigen. Marker SHALL sich vom Kartenhintergrund mit einem Kontrast von mindestens 3:1 abheben. Marker auf der abgewandten Seite des Globus SHALL nicht sichtbar sein.

#### Scenario: Marker an der richtigen Stelle
- **WHEN** der Nutzer auf Italien hineinzoomt, bis keine Gruppen mehr zu sehen sind
- **THEN** sieht er Marker für Vesuv, Ätna und Stromboli an ihren Positionen

#### Scenario: Status nicht nur über Farbe
- **WHEN** ein aktiver und ein schlafender Vulkan nebeneinander angezeigt werden
- **THEN** unterscheiden sich ihre Marker in Farbe und Form

#### Scenario: Vulkan mit Detailseite hervorgehoben
- **WHEN** die Marker von Santorin (Detailseite fertig) und Vesuv (Startauswahl, Detailseite noch nicht fertig) zu sehen sind
- **THEN** ist der Marker von Santorin etwas größer und hat einen kräftigeren hellen Rand, der Marker des Vesuv nicht

#### Scenario: Rückseite des Globus
- **WHEN** ein Vulkan auf der vom Betrachter abgewandten Seite des Globus liegt
- **THEN** ist sein Marker nicht zu sehen

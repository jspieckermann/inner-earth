# volcano-markers Specification

## Purpose

Startauswahl von rund 25 bekannten Vulkanen mit Kurz-Steckbrief und ihre Darstellung als Marker auf der Weltkarte. Sie ist der erste Schritt zur Karte mit allen Vulkanen der Erde.

## Requirements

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
- **WHEN** die Marker des Vesuv (Detailseite fertig) und eines Vulkans ohne fertige Detailseite, z. B. der Ischia, zu sehen sind
- **THEN** ist der Marker des Vesuv etwas größer und hat einen kräftigeren hellen Rand, der Marker des anderen Vulkans nicht

#### Scenario: Rückseite des Globus
- **WHEN** ein Vulkan auf der vom Betrachter abgewandten Seite des Globus liegt
- **THEN** ist sein Marker nicht zu sehen

### Requirement: Legende
Die Weltkarte SHALL eine Legende als Abschnitt „Legende“ der Kartenoptionen anbieten (siehe `map-options`). Sie SHALL sofort die drei Aktivitätsstufen mit Farbe und Markerform und die Hervorhebung der Vulkane mit vollständiger Detailseite erklären. Zu jeder Aktivitätsstufe SHALL sie in einem kurzen Satz nennen, wann ein Vulkan sie erhält. Die Symbole aller Vulkantypen SHALL sich über „Alle Symbole“ (englisch: „All symbols“) an derselben Stelle auf- und wieder zuklappen lassen. Im Modus „Alle Vulkane“ (siehe `volcano-display-mode`) SHALL die Legende zusätzlich die Darstellung einer Gruppe (Kreis mit Anzahl, roter Ring bei mindestens einem aktiven Vulkan) erklären; im Modus „Bekannteste Vulkane“ SHALL dieser Eintrag fehlen.

#### Scenario: Legende öffnen
- **WHEN** der Nutzer im Modus „Alle Vulkane“ die Kartenoptionen öffnet und „Alle Symbole“ aufklappt
- **THEN** sieht er die Bedeutung von Rot, Orange und Grau mit der jeweiligen Markerform, die Symbole für Schichtvulkan, Schildvulkan, Caldera, Lavadom, „Vulkanfeld, Kegel oder Spalte“, Unterseevulkan und Vulkankomplex, den hervorgehobenen Marker für „Mit Detailseite“ und eine Beispielgruppe mit Erklärung

#### Scenario: Legende bei den bekanntesten Vulkanen
- **WHEN** der Nutzer im Modus „Bekannteste Vulkane“ die Kartenoptionen öffnet
- **THEN** sieht er die Aktivitätsstufen und „Mit Detailseite“, aber keine Beispielgruppe, und die Typsymbole sind zugeklappt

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

### Requirement: Alle Vulkane des Holozäns
Die Anwendung SHALL alle Vulkane enthalten, die im Smithsonian Global Volcanism Program (GVP) als in den letzten rund 10.000 Jahren (Holozän) aktiv erfasst sind, einschließlich der erfassten Unterseevulkane. Jeder Vulkan SHALL einen Kurz-Steckbrief haben: Name, Land bzw. Region, Vulkantyp, Höhe, Aktivitätsstatus und letzter bekannter Ausbruch. Der Aktivitätsstatus SHALL nach denselben Kriterien wie bei der Startauswahl aus dem letzten bekannten Ausbruch abgeleitet werden. Ist kein Ausbruchsjahr bekannt, SHALL der Vulkan als „Schlafend“ mit letztem Ausbruch „unbekannt“ gelten; die Erklärung zu „Schlafend“ SHALL daher „kein Ausbruch in den letzten 500 Jahren bekannt“ lauten und nennen, dass er wieder erwachen kann. Land bzw. Region, Typ und Status SHALL in beiden Sprachen vorliegen. Für Vulkane außerhalb der Startauswahl SHALL der Name in beiden Sprachen der GVP-Bezeichnung entsprechen. Jeder Vulkan SHALL eine dauerhafte, sprachunabhängige Kennung haben. Die Kennungen der Startauswahl SHALL unverändert bleiben.

#### Scenario: Umfang der Daten
- **WHEN** die Vulkandaten geladen sind
- **THEN** enthalten sie mehr als 1.000 Vulkane, darunter alle 25 der Startauswahl mit unveränderter Kennung (auch solche, die das GVP nicht zum Holozän zählt), und jeder Vulkan hat Name, Land, Typ, Status und letzten Ausbruch

#### Scenario: Vulkan außerhalb der Startauswahl
- **WHEN** der Nutzer den Marker des Villarrica öffnet
- **THEN** sieht er dessen Kurz-Steckbrief mit Land, Typ, Höhe, Status und letztem Ausbruch in der aktuellen Sprache

### Requirement: Weitere Vulkantypen
Jeder Vulkan SHALL genau einem dieser Typen zugeordnet sein: Schichtvulkan, Schildvulkan, Caldera, Lavadom, „Vulkanfeld, Kegel oder Spalte“, Unterseevulkan oder Vulkankomplex. Liegt der Gipfel im Meer unter dem Meeresspiegel, SHALL der Vulkan als Unterseevulkan gelten; Vulkane an Land in einer Senke unter dem Meeresspiegel (z. B. Dallol) behalten ihren Typ. Jeder Typ SHALL ein eigenes, unterscheidbares Symbol haben und in beiden Sprachen benannt sein. Schlackenkegel, Maare und Spaltenvulkane SHALL zur Gruppe „Vulkanfeld, Kegel oder Spalte“ gehören, sofern das GVP sie nicht einem anderen der genannten Typen zuordnet.

#### Scenario: Lavadom
- **WHEN** der Nutzer die Vorschau-Karte eines Vulkans öffnet, den das GVP als Lavadom führt
- **THEN** steht dort als Vulkantyp „Lavadom“ (englisch: „Lava dome“), und der Marker trägt das Lavadom-Symbol

### Requirement: Namen auf der Zoomstufe „Nah“
Auf der Zoomstufe „Nah“ SHALL jeder einzeln angezeigte Vulkan seinen Namen in der aktuellen Sprache neben dem Marker tragen. Auf den anderen Zoomstufen SHALL kein Name angezeigt werden. Die Namen SHALL sich mit einem Kontrast von mindestens 4,5:1 vom Kartenhintergrund abheben. Screenreader SHALL den Namen nicht doppelt vorlesen.

#### Scenario: Namen am Golf von Neapel
- **WHEN** der Nutzer auf den Golf von Neapel bis zur Zoomstufe „Nah“ hineinzoomt
- **THEN** stehen neben den Markern die Namen „Vesuv“, „Campi Flegrei“ und „Ischia“

#### Scenario: Keine Namen in der Weltansicht
- **WHEN** die Karte die Zoomstufe „Welt“ zeigt
- **THEN** sind neben einzelnen Markern keine Namen zu sehen

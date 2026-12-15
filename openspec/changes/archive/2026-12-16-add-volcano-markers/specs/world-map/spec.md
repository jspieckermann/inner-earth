## MODIFIED Requirements

### Requirement: Vollbildkarte als Startseite
Die Weltkarte SHALL den gesamten verfügbaren Bereich zwischen Kopfbereich und Navigation ausfüllen und Landmassen und Ozeane der ganzen Erde zeigen. Ozeane SHALL in tiefem Blau, Landmassen in einem erdigen Grau-/Braunton dargestellt werden. Die Karte SHALL die Vulkane der Startauswahl als Marker zeigen (siehe `volcano-markers`).

#### Scenario: Karte beim Start
- **WHEN** der Nutzer die Anwendung öffnet
- **THEN** füllt die Karte den Inhaltsbereich aus und zeigt Kontinente, Ozeane und Vulkan-Marker

### Requirement: Willkommenstext
Beim Öffnen der Weltkarte SHALL ein kurzer Willkommenstext erscheinen: „Auf der Erde gibt es weit über tausend Vulkane, die in den letzten rund 10.000 Jahren aktiv waren. Finde sie!“ (bzw. englische Entsprechung). Darunter SHALL der unaufdringliche Hinweis „Tippe auf einen Vulkan“ (englisch: „Tap a volcano“) stehen. Der Text SHALL die Karte nur wenig verdecken und SHALL sich per Schaltfläche schließen lassen. Nach dem Schließen SHALL er in derselben Sitzung nicht erneut erscheinen.

#### Scenario: Willkommenstext schließen
- **WHEN** der Nutzer den Willkommenstext schließt und später innerhalb der Sitzung zur Weltkarte zurückkehrt
- **THEN** erscheint der Willkommenstext nicht erneut

#### Scenario: Hinweis auf die Marker
- **WHEN** der Nutzer die Weltkarte zum ersten Mal in der Sitzung öffnet
- **THEN** enthält der Willkommenstext den Hinweis „Tippe auf einen Vulkan“

### Requirement: 3D-Globus
Die Karte SHALL als 3D-Globus starten, der die ganze Erde im Überblick zeigt. Beim ersten Öffnen SHALL der Globus 90 % der kürzeren Seite der Karte füllen, aber nicht kleiner erscheinen als bei der bisherigen Startzoomstufe. Ändert sich die Größe der Karte (z. B. durch Ändern der Fenstergröße), SHALL der Globus sich erneut so anpassen, solange der Nutzer nicht selbst gezoomt hat. Danach SHALL eine Größenänderung seine Zoomstufe nicht verändern. Die Karte SHALL keinen Umschalter auf eine durchgehend flache Karte anbieten.

#### Scenario: Start mit Globus
- **WHEN** der Nutzer die Weltkarte öffnet
- **THEN** wird die Erde als Globus dargestellt, und es gibt keine Option „Flache Karte“

#### Scenario: Globus füllt den Platz
- **WHEN** der Nutzer die Weltkarte zum ersten Mal auf einem Desktop-Bildschirm öffnet
- **THEN** ist der Globus etwa 90 % so hoch wie die Karte und steht in ihrer Mitte

#### Scenario: Fenstergröße ändern
- **WHEN** der Nutzer das Fenster verkleinert, ohne vorher gezoomt zu haben
- **THEN** wird der Globus kleiner und füllt wieder etwa 90 % der kürzeren Kartenseite

#### Scenario: Fenstergröße ändern nach eigenem Zoomen
- **WHEN** der Nutzer hineingezoomt hat und danach das Fenster verkleinert
- **THEN** bleibt seine Zoomstufe erhalten

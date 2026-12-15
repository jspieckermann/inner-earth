# world-map Specification

## Purpose

Die Weltkarte ist Startseite und Einstiegspunkt von Inside Earth. Diese erste Ausbaustufe liefert die interaktive Karte als 3D-Globus und flache Karte, auf der später Vulkan-Marker, Ebenen und Filter aufsetzen.

## Requirements

### Requirement: Vollbildkarte als Startseite
Die Weltkarte SHALL den gesamten verfügbaren Bereich zwischen Kopfbereich und Navigation ausfüllen und Landmassen und Ozeane der ganzen Erde zeigen. Ozeane SHALL in tiefem Blau, Landmassen in einem erdigen Grau-/Braunton dargestellt werden. Die Karte SHALL in dieser Ausbaustufe keine Vulkan-Marker zeigen.

#### Scenario: Karte beim Start
- **WHEN** der Nutzer die Anwendung öffnet
- **THEN** füllt die Karte den Inhaltsbereich aus und zeigt Kontinente und Ozeane

### Requirement: 3D-Globus als Standard
Bei eingeschalteten Animationen SHALL die Karte als 3D-Globus starten, der die ganze Erde im Überblick zeigt.

#### Scenario: Start mit Globus
- **WHEN** der Nutzer die Weltkarte mit eingeschalteten Animationen öffnet
- **THEN** wird die Erde als Globus dargestellt und der Umschalter steht auf „3D-Globus“

### Requirement: Start mit flacher Karte bei abgeschalteten Animationen
Sind Animationen abgeschaltet (eigene Einstellung oder Systemeinstellung „Bewegung reduzieren“), SHALL die Karte als flache Karte starten.

#### Scenario: Reduzierte Bewegung
- **WHEN** Animationen abgeschaltet sind und der Nutzer die Weltkarte öffnet
- **THEN** wird die flache Karte angezeigt und der Umschalter steht auf „Flache Karte“

### Requirement: Umschalter „3D-Globus | Flache Karte“
Die Karte SHALL einen jederzeit sichtbaren Umschalter mit den Optionen „3D-Globus“ und „Flache Karte“ anbieten. Die aktive Option SHALL für Screenreader als ausgewählt gekennzeichnet sein. Beim Wechsel SHALL der aktuelle Kartenmittelpunkt erhalten bleiben. Die Wahl SHALL beim Wechsel zwischen Tabs innerhalb der Sitzung erhalten bleiben.

#### Scenario: Wechsel zur flachen Karte
- **WHEN** der Nutzer im Globus-Modus „Flache Karte“ wählt
- **THEN** wird die Erde als flache Karte um denselben Mittelpunkt dargestellt und „Flache Karte“ ist als ausgewählt gekennzeichnet

#### Scenario: Wahl bleibt beim Tabwechsel erhalten
- **WHEN** der Nutzer „Flache Karte“ gewählt hat, zu „Vulkanwissen“ wechselt und zurück zur Weltkarte geht
- **THEN** wird weiterhin die flache Karte angezeigt

### Requirement: Fließender Übergang vom Globus zur flachen Karte
Im Globus-Modus SHALL die Darstellung beim Hineinzoomen ab der Zoomstufe „Land / Gebiet“ fließend in die flache Karte übergehen und beim Herauszoomen wieder zum Globus werden. Auf den Zoomstufen „Welt“ und „Kontinent / Region“ SHALL der Globus gezeigt werden. Im Modus „Flache Karte“ SHALL auf allen Zoomstufen die flache Karte gezeigt werden.

#### Scenario: Hineinzoomen auf ein Land
- **WHEN** der Nutzer im Globus-Modus auf ein einzelnes Land (z. B. Italien) hineinzoomt
- **THEN** geht der Globus ohne Sprung in die flache Darstellung über

#### Scenario: Herauszoomen auf die Welt
- **WHEN** der Nutzer anschließend wieder auf die ganze Welt herauszoomt
- **THEN** wird die Erde wieder als Globus dargestellt

### Requirement: Kartenbedienung
Die Karte SHALL per Maus (Ziehen, Mausrad), per Touch (Wischen, Zwei-Finger-Zoom) und per Tastatur (Pfeiltasten zum Verschieben, Plus/Minus zum Zoomen) bedienbar sein, sobald sie den Fokus hat. Zusätzlich SHALL sie sichtbare Schaltflächen „Hineinzoomen“ und „Herauszoomen“ mit sprachabhängigen, für Screenreader zugänglichen Beschriftungen anbieten. Die Karte SHALL einen zugänglichen Namen tragen (z. B. „Interaktive Weltkarte“).

#### Scenario: Zoom per Schaltfläche
- **WHEN** der Nutzer auf „Hineinzoomen“ klickt
- **THEN** vergrößert sich der Kartenausschnitt um eine Stufe

#### Scenario: Bedienung per Tastatur
- **WHEN** der Nutzer die Karte per Tabulatortaste fokussiert und die Taste „+“ drückt
- **THEN** zoomt die Karte hinein, und der Fokus ist an einem sichtbaren Fokusrahmen erkennbar

### Requirement: Willkommenstext
Beim Öffnen der Weltkarte SHALL ein kurzer Willkommenstext erscheinen: „Auf der Erde gibt es weit über tausend Vulkane, die in den letzten rund 10.000 Jahren aktiv waren. Finde sie!“ (bzw. englische Entsprechung). Der Text SHALL die Karte nur wenig verdecken und SHALL sich per Schaltfläche schließen lassen. Nach dem Schließen SHALL er in derselben Sitzung nicht erneut erscheinen.

#### Scenario: Willkommenstext schließen
- **WHEN** der Nutzer den Willkommenstext schließt und später innerhalb der Sitzung zur Weltkarte zurückkehrt
- **THEN** erscheint der Willkommenstext nicht erneut

### Requirement: Quellenangabe auf der Karte
Die Karte SHALL eine dauerhaft erreichbare Quellenangabe für die Kartengrundlage anzeigen.

#### Scenario: Quellenangabe sichtbar
- **WHEN** die Weltkarte angezeigt wird
- **THEN** ist eine Quellenangabe der Kartengrundlage auf der Karte erreichbar

### Requirement: Verhalten ohne Kartenunterstützung
Kann das Gerät die interaktive Karte nicht darstellen (z. B. fehlende Grafikunterstützung) oder lässt sich die Kartengrundlage nicht laden, SHALL statt der Karte ein verständlicher Hinweis erscheinen; die übrige Anwendung SHALL bedienbar bleiben.

#### Scenario: Keine Grafikunterstützung
- **WHEN** der Browser keine Grafikunterstützung für die Karte bietet
- **THEN** sieht der Nutzer den Hinweis, dass die Karte auf diesem Gerät nicht angezeigt werden kann, und kann weiterhin alle Tabs nutzen

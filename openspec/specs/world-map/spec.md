# world-map Specification

## Purpose

Die Weltkarte ist Startseite und Einstiegspunkt von Inside Earth. Diese erste Ausbaustufe liefert die interaktive Karte als 3D-Globus, auf dem später Vulkan-Marker, Ebenen und Filter aufsetzen.

## Requirements

### Requirement: Vollbildkarte als Startseite
Die Weltkarte SHALL den gesamten verfügbaren Bereich zwischen Kopfbereich und Navigation ausfüllen und Landmassen und Ozeane der ganzen Erde zeigen. Ozeane SHALL in Blautönen, die mit der Tiefe dunkler werden, und Landmassen in gedämpften natürlichen Farben dargestellt werden. Die Karte SHALL alle Vulkane zeigen, je nach Zoomstufe als einzelne Marker (siehe `volcano-markers`) oder zu Gruppen zusammengefasst (siehe `volcano-clusters`).

#### Scenario: Karte beim Start
- **WHEN** der Nutzer die Anwendung öffnet
- **THEN** füllt die Karte den Inhaltsbereich aus und zeigt Kontinente, Ozeane sowie Vulkane als Gruppen oder Marker

### Requirement: 3D-Globus
Die Karte SHALL als 3D-Globus starten, der die ganze Erde im Überblick zeigt. Beim ersten Öffnen SHALL der Globus 90 % der kürzeren Seite der Karte füllen, aber nicht kleiner erscheinen als bei der bisherigen Startzoomstufe. Ändert sich die Größe der Karte (z. B. durch Ändern der Fenstergröße), SHALL der Globus sich erneut so anpassen, solange der Nutzer nicht selbst gezoomt hat, unabhängig davon, wohin er den Globus gedreht hat. Danach SHALL eine Größenänderung seine Zoomstufe nicht verändern, außer der Globus wäre sonst kleiner als die Mindestgröße. Beim Herauszoomen SHALL der Globus höchstens auf ein Drittel der Größe schrumpfen, die er beim ersten Öffnen auf einer Karte dieser Größe hat. Diese Mindestgröße SHALL überall auf dem Globus gelten, auch an den Polen. Die Karte SHALL keinen Umschalter auf eine durchgehend flache Karte anbieten.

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

#### Scenario: Fenstergröße ändern am Pol
- **WHEN** der Nutzer den Globus bis zu einem Pol dreht, ohne zu zoomen, und danach die Fenstergröße ändert
- **THEN** passt sich der Globus an die neue Größe an und füllt wieder denselben Anteil der Karte

#### Scenario: Ganz herauszoomen
- **WHEN** der Nutzer so weit wie möglich herauszoomt
- **THEN** ist der Globus noch ein Drittel so groß wie beim ersten Öffnen und wird nicht kleiner

#### Scenario: Fenster vergrößern nach ganz Herauszoomen
- **WHEN** der Nutzer ganz herausgezoomt hat und danach das Fenster vergrößert
- **THEN** wächst der Globus auf die Mindestgröße der neuen Kartengröße

### Requirement: Fließender Übergang vom Globus zur flachen Darstellung
Die Darstellung SHALL beim Hineinzoomen ab der Zoomstufe „Land / Gebiet“ fließend in eine flache Darstellung übergehen und beim Herauszoomen wieder zum Globus werden. Auf den Zoomstufen „Welt“ und „Kontinent / Region“ SHALL der Globus gezeigt werden.

#### Scenario: Hineinzoomen auf ein Land
- **WHEN** der Nutzer auf ein einzelnes Land (z. B. Italien) hineinzoomt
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
Beim Öffnen der Weltkarte SHALL ein kurzer Willkommenstext erscheinen: „Auf der Erde gibt es weit über tausend Vulkane, die in den letzten rund 10.000 Jahren aktiv waren. Finde sie!“ (bzw. englische Entsprechung). Darunter SHALL der unaufdringliche Hinweis „Tippe auf einen Vulkan“ (englisch: „Tap a volcano“) stehen. Der Text SHALL die Karte nur wenig verdecken und SHALL sich per Schaltfläche schließen lassen. Nach dem Schließen SHALL er in derselben Sitzung nicht erneut erscheinen.

#### Scenario: Willkommenstext schließen
- **WHEN** der Nutzer den Willkommenstext schließt und später innerhalb der Sitzung zur Weltkarte zurückkehrt
- **THEN** erscheint der Willkommenstext nicht erneut

#### Scenario: Hinweis auf die Marker
- **WHEN** der Nutzer die Weltkarte zum ersten Mal in der Sitzung öffnet
- **THEN** enthält der Willkommenstext den Hinweis „Tippe auf einen Vulkan“

### Requirement: Quellenangabe auf der Karte
Die Karte SHALL eine dauerhaft erreichbare Quellenangabe für die Kartengrundlage anzeigen. Sie SHALL die Quellen der Küstenlinien, der Höhen- und Tiefendaten und der Satellitenfarben nennen, sobald diese zu sehen sind. Auf Smartphones SHALL sie weder Bedienelemente noch den Globus wesentlich verdecken.

#### Scenario: Quellenangabe sichtbar
- **WHEN** die Weltkarte angezeigt wird
- **THEN** ist eine Quellenangabe der Kartengrundlage auf der Karte erreichbar

#### Scenario: Quellen des Reliefs
- **WHEN** das Relief geladen ist
- **THEN** nennt die Quellenangabe zusätzlich die Quellen der Höhendaten und der Satellitenfarben

### Requirement: Verhalten ohne Kartenunterstützung
Kann das Gerät die interaktive Karte nicht darstellen (z. B. fehlende Grafikunterstützung) oder lässt sich die Kartengrundlage nicht laden, SHALL statt der Karte ein verständlicher Hinweis erscheinen; die übrige Anwendung SHALL bedienbar bleiben.

#### Scenario: Keine Grafikunterstützung
- **WHEN** der Browser keine Grafikunterstützung für die Karte bietet
- **THEN** sieht der Nutzer den Hinweis, dass die Karte auf diesem Gerät nicht angezeigt werden kann, und kann weiterhin alle Tabs nutzen

### Requirement: Laden der Vulkandaten
Die Karte SHALL ohne die Daten aller Vulkane bedienbar sein; sie lädt sie erst, wenn der Nutzer „Alle Vulkane“ einschaltet (siehe `volcano-display-mode`). Solange sie laden, SHALL ein für Screenreader angekündigter Hinweis „Vulkane werden geladen …“ (englisch: „Loading volcanoes …“) erscheinen, und die Karte SHALL weiter die 50 bekanntesten Vulkane zeigen. Lassen sich die Daten nicht laden, SHALL die Karte die 50 bekanntesten Vulkane zeigen und einen unaufdringlichen Hinweis anzeigen, dass im Moment nicht alle Vulkane geladen werden konnten.

#### Scenario: Langsames Netz
- **WHEN** der Nutzer „Alle Vulkane“ eingeschaltet hat und die Vulkandaten noch laden
- **THEN** lässt sich die Karte bereits drehen und zoomen, und der Hinweis „Vulkane werden geladen …“ ist zu sehen

#### Scenario: Daten nicht erreichbar
- **WHEN** die Vulkandaten nicht geladen werden können
- **THEN** zeigt die Karte die 50 bekanntesten Vulkane und den Hinweis, dass nicht alle Vulkane geladen werden konnten

### Requirement: Realistische Erdoberfläche
Die Karte SHALL Land und Meeresboden als schattiertes Relief in natürlichen Farben zeigen, das auf echten Höhen-, Tiefen- und Satellitendaten beruht. Gebirge, Wüsten, Wälder, große Seen und Eisflächen sowie Schelfe, Rücken und Tiefseegräben SHALL erkennbar sein. Land unter dem Meeresspiegel, das nicht mit dem Meer verbunden ist, SHALL als Land erscheinen. Das Relief SHALL auf allen Zoomstufen zu Küstenlinien und Markern passen. Jenseits der feinsten vorhandenen Auflösung darf es weicher werden, SHALL aber sichtbar bleiben. Die Pole SHALL ohne auffällige Verzerrung erscheinen. Beim Anzeigen der Karte SHALL die Anwendung keine Höhen- oder Satellitendaten von fremden Servern laden.

#### Scenario: Gebirge und Tiefseegraben
- **WHEN** der Nutzer den Globus zur Westküste Südamerikas dreht
- **THEN** sieht er die Anden als schattiertes Gebirge und davor den Atacamagraben als dunklere Rinne im Meeresboden

#### Scenario: Eis an den Polen
- **WHEN** der Nutzer den Globus zur Antarktis dreht
- **THEN** erscheint sie als Eisfläche ohne strahlenförmige Streifen am Pol

#### Scenario: Senke unter dem Meeresspiegel
- **WHEN** der Nutzer auf die Danakil-Senke im Norden der Afar-Region (Äthiopien) hineinzoomt
- **THEN** erscheint sie als Land und nicht als Meer

#### Scenario: Ganz nah
- **WHEN** der Nutzer bis zur größten Zoomstufe auf einen Vulkan hineinzoomt
- **THEN** ist das Relief weicher, aber weiterhin zu sehen, und Küstenlinien und Marker sind scharf

### Requirement: Atmosphäre und Sternenhintergrund
Der Globus SHALL am Rand einen feinen Schein der Atmosphäre haben und vor einem dunklen, ruhigen Sternenhintergrund stehen. Beim Übergang zur flachen Darstellung SHALL der Schein verschwinden. Schein und Sterne SHALL sich nicht von selbst bewegen, für Screenreader unsichtbar sein und weder Marker noch Bedienelemente überdecken.

#### Scenario: Globus im Überblick
- **WHEN** der Nutzer die Weltkarte öffnet
- **THEN** steht der Globus mit einem feinen hellen Rand vor einem dunklen Sternenhintergrund

#### Scenario: Flache Darstellung
- **WHEN** der Nutzer auf ein Land hineinzoomt, bis die Karte flach ist
- **THEN** ist kein Schein der Atmosphäre mehr zu sehen

### Requirement: Lesbarkeit auf dem Relief
Marker, Gruppen, Vulkannamen, Plattengrenzen, Plattennamen und der Feuerring SHALL auf jeder Stelle des Reliefs und des Atmosphärenscheins lesbar bleiben: Linien und Symbole mit einem Kontrast von mindestens 3:1, Texte mit mindestens 4,5:1. Küstenlinien und Ländergrenzen SHALL erkennbar sein, aber hinter Markern und Kartenebenen zurücktreten.

#### Scenario: Plattengrenzen über hellen Flächen
- **WHEN** der Nutzer die Ebene mit den Plattengrenzen einschaltet und zur Sahara, zu einem flachen Schelfmeer und zur Antarktis dreht
- **THEN** sind Linien und Plattennamen überall klar zu erkennen

### Requirement: Relief lädt nach
Die Karte SHALL schon bedienbar sein und Kontinente, Ozeane und Vulkane zeigen, bevor das Relief geladen ist. Das Relief SHALL danach ohne Umbau der Ansicht erscheinen. Lässt es sich ganz oder teilweise nicht laden, SHALL die Karte an diesen Stellen Meer und Land einfarbig zeigen und ohne Fehlermeldung voll bedienbar bleiben.

#### Scenario: Langsames Netz
- **WHEN** der Nutzer die Weltkarte bei langsamer Verbindung öffnet
- **THEN** kann er den Globus mit einfarbigen Kontinenten bereits drehen und Vulkane antippen, und das Relief erscheint danach

#### Scenario: Relief nicht erreichbar
- **WHEN** die Bilder des Reliefs nicht geladen werden können
- **THEN** zeigt die Karte Meer und Land einfarbig, und alle Funktionen der Karte bleiben nutzbar

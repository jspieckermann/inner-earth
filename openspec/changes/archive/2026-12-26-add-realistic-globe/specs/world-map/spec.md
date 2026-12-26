## ADDED Requirements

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

## MODIFIED Requirements

### Requirement: Vollbildkarte als Startseite
Die Weltkarte SHALL den gesamten verfügbaren Bereich zwischen Kopfbereich und Navigation ausfüllen und Landmassen und Ozeane der ganzen Erde zeigen. Ozeane SHALL in Blautönen, die mit der Tiefe dunkler werden, und Landmassen in gedämpften natürlichen Farben dargestellt werden. Die Karte SHALL alle Vulkane zeigen, je nach Zoomstufe als einzelne Marker (siehe `volcano-markers`) oder zu Gruppen zusammengefasst (siehe `volcano-clusters`).

#### Scenario: Karte beim Start
- **WHEN** der Nutzer die Anwendung öffnet
- **THEN** füllt die Karte den Inhaltsbereich aus und zeigt Kontinente, Ozeane sowie Vulkane als Gruppen oder Marker

### Requirement: Quellenangabe auf der Karte
Die Karte SHALL eine dauerhaft erreichbare Quellenangabe für die Kartengrundlage anzeigen. Sie SHALL die Quellen der Küstenlinien, der Höhen- und Tiefendaten und der Satellitenfarben nennen, sobald diese zu sehen sind. Auf Smartphones SHALL sie weder Bedienelemente noch den Globus wesentlich verdecken.

#### Scenario: Quellenangabe sichtbar
- **WHEN** die Weltkarte angezeigt wird
- **THEN** ist eine Quellenangabe der Kartengrundlage auf der Karte erreichbar

#### Scenario: Quellen des Reliefs
- **WHEN** das Relief geladen ist
- **THEN** nennt die Quellenangabe zusätzlich die Quellen der Höhendaten und der Satellitenfarben

# map-layers Specification

## Purpose

Zuschaltbare Kartenebenen machen sichtbar, warum Vulkane dort liegen, wo sie liegen: Plattengrenzen und Pazifischer Feuerring, jeweils mit einer kurzen Erklärung für Laien.

## Requirements

### Requirement: Ebenen-Auswahl
Die Weltkarte SHALL eine Ebenen-Auswahl als Abschnitt „Ebenen“ der Kartenoptionen anbieten (siehe `map-options`). Sie SHALL zwei Ebenen zum Zu- und Abschalten enthalten: „Tektonische Platten“ und „Pazifischer Feuerring“ (englisch: „Tectonic plates“, „Pacific Ring of Fire“). Die Ebenen SHALL sich unabhängig voneinander und in beliebiger Kombination zuschalten lassen. Beim ersten Öffnen der Karte in einer Sitzung SHALL keine Ebene zugeschaltet sein. Die gewählten Ebenen SHALL für die Dauer der Sitzung erhalten bleiben, auch nach einem Wechsel in einen anderen Tab, und SHALL sichtbar bleiben, wenn das Panel der Kartenoptionen geschlossen wird. Jede Ebene in der Auswahl SHALL ein kleines Musterbild tragen, das ihrer Darstellung auf der Karte entspricht.

#### Scenario: Ebene zuschalten
- **WHEN** der Nutzer die Kartenoptionen öffnet und „Pazifischer Feuerring“ einschaltet
- **THEN** erscheint der Feuerring auf der Karte, und die Auswahl zeigt „Pazifischer Feuerring“ als eingeschaltet

#### Scenario: Mehrere Ebenen zugleich
- **WHEN** der Nutzer „Tektonische Platten“ und „Pazifischer Feuerring“ einschaltet
- **THEN** sind beide Ebenen gleichzeitig zu sehen

#### Scenario: Gleich breit wie die Legende
- **WHEN** der Nutzer die Kartenoptionen öffnet
- **THEN** stehen die Ebenen-Auswahl und die Legende im selben Panel untereinander und sind gleich breit

#### Scenario: Ebene bleibt nach dem Schließen
- **WHEN** der Nutzer „Tektonische Platten“ einschaltet und das Panel der Kartenoptionen schließt
- **THEN** sind die Plattengrenzen weiterhin auf der Karte zu sehen

#### Scenario: Start ohne Ebenen
- **WHEN** der Nutzer die Weltkarte zum ersten Mal in der Sitzung öffnet
- **THEN** ist keine Ebene zugeschaltet

#### Scenario: Auswahl bleibt in der Sitzung
- **WHEN** der Nutzer eine Ebene einschaltet, in den Tab „Einstellungen“ wechselt und zur Weltkarte zurückkehrt
- **THEN** ist die Ebene weiterhin eingeschaltet

### Requirement: Tektonische Platten und Plattengrenzen
Die Ebene „Tektonische Platten“ SHALL die Grenzen der tektonischen Platten auf dem Globus und auf der flachen Karte als Linien zeigen. Alle Plattengrenzen SHALL einheitlich dargestellt werden, ohne Unterscheidung nach der Art der Plattenbewegung. Die großen Platten SHALL mit ihrem Namen in der eingestellten Sprache beschriftet sein (z. B. „Pazifische Platte“ / „Pacific Plate“).

#### Scenario: Plattengrenze bei Island
- **WHEN** die Ebene eingeschaltet ist und der Nutzer auf Island blickt
- **THEN** verläuft eine Plattengrenze durch Island

#### Scenario: Plattengrenze vor Japan
- **WHEN** die Ebene eingeschaltet ist und der Nutzer auf Japan blickt
- **THEN** verläuft östlich von Japan eine Plattengrenze

#### Scenario: Plattennamen in der eingestellten Sprache
- **WHEN** die Ebene eingeschaltet ist und der Nutzer die Sprache auf Englisch stellt
- **THEN** lauten die Plattennamen auf Englisch, z. B. „Pacific Plate“

### Requirement: Pazifischer Feuerring
Die Ebene „Pazifischer Feuerring“ SHALL den Feuerring als hervorgehobenes, zusammenhängendes Band zeigen, das den Plattengrenzen rund um den Pazifik folgt, von Neuseeland über Indonesien, Japan und Alaska bis zu den Anden. Das Band SHALL die Vulkane darunter sichtbar und bedienbar lassen.

#### Scenario: Feuerring auf dem Globus
- **WHEN** der Nutzer die Ebene einschaltet und den Globus über den Pazifik dreht
- **THEN** umschließt das Band den Pazifik von Neuseeland bis zu den Anden

#### Scenario: Vulkane bleiben bedienbar
- **WHEN** die Ebene eingeschaltet ist und der Nutzer auf einen Vulkan oder eine Gruppe im Band tippt
- **THEN** öffnet sich die Vorschau des Vulkans bzw. löst sich die Gruppe auf wie ohne Ebene

### Requirement: Erklärung je Ebene
Jede Ebene in der Ebenen-Auswahl SHALL ein Info-Symbol tragen. Es SHALL eine kurze, allgemein verständliche Erklärung (höchstens drei Sätze) öffnen, warum dort Vulkane entstehen, sowie einen Link „Mehr im Bereich Vulkanwissen“ (englisch: „More in Volcano knowledge“). Der Link SHALL in das Kapitel „Wie entsteht ein Vulkan?“ führen: bei „Tektonische Platten“ zum Abschnitt „Das Puzzle der Erdoberfläche“, bei „Pazifischer Feuerring“ zum Abschnitt „Wo eine Platte abtaucht“. Die Erklärung SHALL per Maus, Touch und Tastatur zu öffnen und zu schließen sein (Escape schließt sie) und SHALL in der eingestellten Sprache erscheinen.

#### Scenario: Erklärung öffnen
- **WHEN** der Nutzer das Info-Symbol neben „Pazifischer Feuerring“ antippt
- **THEN** erscheint eine kurze Erklärung zum Feuerring mit dem Link „Mehr im Bereich Vulkanwissen“

#### Scenario: Von der Ebene ins Kapitel
- **WHEN** der Nutzer in der Erklärung zum Feuerring „Mehr im Bereich Vulkanwissen“ wählt
- **THEN** öffnet sich das Kapitel „Wie entsteht ein Vulkan?“ am Abschnitt „Wo eine Platte abtaucht“

#### Scenario: Erklärung per Tastatur schließen
- **WHEN** die Erklärung per Tastatur geöffnet wurde und der Nutzer Escape drückt
- **THEN** schließt sich die Erklärung, und der Fokus liegt wieder auf dem Info-Symbol

### Requirement: Ebenen barrierefrei bedienbar
Die Ebenen-Auswahl SHALL vollständig per Tastatur bedienbar sein. Jede Ebene SHALL als Schalter mit zugänglichem Namen und für Screenreader erkennbarem Zustand (ein/aus) umgesetzt sein. Das Info-Symbol SHALL einen zugänglichen Namen tragen, der die Ebene nennt (z. B. „Erklärung: Pazifischer Feuerring“). Linien, Bänder und Beschriftungen der Ebenen SHALL gegen den Ozean und gegen das Land einen Kontrast von mindestens 3:1 haben; Beschriftungen mit Text SHALL mindestens 4,5:1 erreichen. Die Ebenen SHALL die Tab-Reihenfolge der Karte nicht verändern.

#### Scenario: Ebene per Tastatur schalten
- **WHEN** der Nutzer mit der Tabulatortaste den Schalter „Tektonische Platten“ erreicht und die Leertaste drückt
- **THEN** wird die Ebene eingeschaltet, und ein Screenreader meldet den Zustand „eingeschaltet“

### Requirement: Laden der Ebenendaten
Die Daten der Ebenen SHALL erst geladen werden, wenn der Nutzer zum ersten Mal eine Ebene einschaltet; das Öffnen der Karte SHALL dadurch nicht langsamer werden. Während des Ladens SHALL der Schalter für Screenreader angekündigt anzeigen, dass die Ebene lädt. Lassen sich die Daten nicht laden, SHALL ein unaufdringlicher Hinweis erscheinen, dass die Ebene im Moment nicht angezeigt werden kann, und der Schalter SHALL wieder auf „aus“ stehen. Ein späteres Einschalten SHALL das Laden erneut versuchen.

#### Scenario: Erstes Einschalten
- **WHEN** der Nutzer zum ersten Mal eine Ebene einschaltet
- **THEN** erscheint die Ebene, sobald ihre Daten geladen sind, ohne dass die Karte neu aufgebaut wird

#### Scenario: Daten nicht erreichbar
- **WHEN** die Ebenendaten nicht geladen werden können
- **THEN** sieht der Nutzer den Hinweis, dass die Ebene im Moment nicht angezeigt werden kann, und der Schalter steht auf „aus“

### Requirement: Quellenangabe der Ebenen
Solange mindestens eine Ebene sichtbar ist, SHALL die Quellenangabe auf der Karte zusätzlich die Quelle der Ebenendaten nennen.

#### Scenario: Quelle bei sichtbarer Ebene
- **WHEN** der Nutzer die Ebene „Tektonische Platten“ einschaltet
- **THEN** nennt die Quellenangabe auf der Karte zusätzlich die Quelle der Plattendaten

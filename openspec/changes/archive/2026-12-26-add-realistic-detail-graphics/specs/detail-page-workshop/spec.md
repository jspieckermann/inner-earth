## ADDED Requirements

### Requirement: Realistische Bilder aus den Daten der Seite
Das Bild des Querschnitts und das Relief der Mini-Karte SHALL für jede Detailseite automatisch aus deren vorhandenen Daten entstehen: aus Umrissen und Materialien des Querschnitts bzw. aus dem Kartenausschnitt. Für einen neuen Vulkan SHALL dafür keine eigene Zeichnung nötig sein. Bild und darüberliegende Umrisse, Linien und Beschriftungen SHALL deckungsgleich sein. Jedes Bild SHALL in einer Größe für Smartphones und einer für große Bildschirme vorliegen. Beim Anzeigen einer Detailseite SHALL die Anwendung keine Höhen- oder Satellitendaten von fremden Servern laden.

#### Scenario: Neuer Vulkan
- **WHEN** für einen neuen Vulkan Querschnitt und Kartenausschnitt eingetragen sind und die Bilder erzeugt werden
- **THEN** liegen beide Bilder in beiden Größen vor, ohne dass etwas von Hand gezeichnet wurde

#### Scenario: Bild und Umriss passen zusammen
- **WHEN** ein Teil eines Querschnitts ausgewählt wird
- **THEN** liegt sein Umriss genau auf der Grenze des gezeichneten Materials

### Requirement: Fehlende und veraltete Bilder
Eine automatische Prüfung SHALL jede fertige Detailseite melden, deren Querschnittsbild oder Kartenrelief fehlt oder nicht mehr zu den Daten der Seite passt. Sie SHALL den Vulkan und das betroffene Bild nennen und ohne Netzverbindung laufen.

#### Scenario: Umriss geändert
- **WHEN** sich im Querschnitt eines Vulkans ein Umriss ändert, ohne dass das Bild neu erzeugt wird
- **THEN** schlägt die Prüfung fehl und nennt den Vulkan und den Querschnitt

#### Scenario: Bild fehlt
- **WHEN** eine Seite in die Liste der fertigen Detailseiten kommt, für die kein Kartenrelief erzeugt wurde
- **THEN** schlägt die Prüfung fehl und nennt den Vulkan und die Mini-Karte

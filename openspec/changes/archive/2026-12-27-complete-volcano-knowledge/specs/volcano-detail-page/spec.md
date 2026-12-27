## REMOVED Requirements

### Requirement: Wissens-Brücken
**Reason**: Alle Kapitel liegen vor. Brücken ohne Link und die Kennzeichnung „Artikel folgt“ gibt es nicht mehr.
**Migration**: Ersetzt durch „Verlinkte Wissens-Brücken“; alle übrigen Szenarien gelten dort weiter.

## ADDED Requirements

### Requirement: Verlinkte Wissens-Brücken
Eine Detailseite SHALL mindestens zwei Wissens-Brücken enthalten. Das sind hervorgehobene Kästen „Mehr verstehen“ (englisch: „Learn more“), die einen allgemeinen Begriff am konkreten Vulkan erklären und das zugehörige Grundlagenthema nennen. Jede Brücke SHALL auf das Kapitel im Bereich Vulkanwissen verlinken, das den Begriff erklärt. Erklärt ein einzelner Abschnitt des Kapitels den Begriff, SHALL der Link zu diesem Abschnitt führen. Dasselbe Thema SHALL auf allen Detailseiten gleich heißen.

#### Scenario: Brücke Caldera
- **WHEN** der Nutzer auf der Detailseite von Santorin im Kasten „Mehr verstehen“, der am Beispiel Santorin erklärt, was eine Caldera ist, das Thema „Vulkantypen“ wählt
- **THEN** öffnet sich das Kapitel „Vulkantypen“ am Abschnitt „Caldera und Supervulkan: der eingestürzte Riese“

#### Scenario: Brücke mit fertigem Kapitel
- **WHEN** der Nutzer auf der Detailseite des Chimborazo in der Brücke zum Äquator das Thema „Aufbau der Erde“ wählt
- **THEN** öffnet sich das Kapitel „Die Erde von innen“, das auch erklärt, warum die Erde am Äquator dicker ist

#### Scenario: Brücke in einen Abschnitt
- **WHEN** der Nutzer auf der Detailseite des Yellowstone in der Brücke „Hotspots“ das Thema „Plattentektonik“ wählt
- **THEN** öffnet sich das Kapitel „Wie entsteht ein Vulkan?“ am Abschnitt „Über einem Hotspot“

#### Scenario: Brücke zur Ausbruchsstärke
- **WHEN** der Nutzer auf der Detailseite des Taupō in der Brücke „Was ist ein Supervulkan?“ das Thema „Ausbruchsstärke“ wählt
- **THEN** öffnet sich das Kapitel „Wie ein Vulkan ausbricht“ am Abschnitt „Wie stark ist ein Ausbruch?“

#### Scenario: Keine offene Brücke zur Plattentektonik
- **WHEN** der Nutzer eine beliebige Detailseite mit einer Brücke zum Thema „Plattentektonik“ öffnet
- **THEN** ist das Thema verlinkt und nicht mit „Artikel folgt“ gekennzeichnet

#### Scenario: Keine offene Brücke zu Vulkantypen und Ausbrüchen
- **WHEN** der Nutzer eine beliebige Detailseite mit einer Brücke zum Thema „Vulkantypen“, „Ausbruchsarten“ oder „Ausbruchsstärke“ öffnet
- **THEN** ist das Thema verlinkt und nicht mit „Artikel folgt“ gekennzeichnet

#### Scenario: Brücke zur Überwachung
- **WHEN** der Nutzer auf der Detailseite des Agung in der Brücke „Wie man Vulkane überwacht“ das Thema „Vulkanüberwachung“ wählt
- **THEN** öffnet sich das Kapitel „Gefahren & Schutz“ am Abschnitt „Wie Vulkane überwacht werden“

#### Scenario: Keine Brücke ohne Link
- **WHEN** der Nutzer eine beliebige Detailseite öffnet
- **THEN** ist das Thema jeder Wissens-Brücke verlinkt

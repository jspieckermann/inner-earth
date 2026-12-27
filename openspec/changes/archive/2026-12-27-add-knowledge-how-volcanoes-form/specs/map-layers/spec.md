## MODIFIED Requirements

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

## MODIFIED Requirements

### Requirement: Wissens-Brücken
Eine Detailseite SHALL mindestens zwei Wissens-Brücken enthalten. Das sind hervorgehobene Kästen „Mehr verstehen“ (englisch: „Learn more“), die einen allgemeinen Begriff am konkreten Vulkan erklären und das zugehörige Grundlagenthema nennen. Liegt das Thema im Bereich Vulkanwissen als Kapitel vor, SHALL die Brücke dorthin verlinken. Solange das Thema noch nicht vorliegt, SHALL die Brücke keinen Link enthalten.

#### Scenario: Brücke Caldera
- **WHEN** der Nutzer die Detailseite von Santorin liest
- **THEN** findet er einen Kasten „Mehr verstehen“, der am Beispiel Santorin erklärt, was eine Caldera ist, und das Thema „Vulkantypen“ nennt

#### Scenario: Brücke mit fertigem Kapitel
- **WHEN** der Nutzer auf der Detailseite des Chimborazo in der Brücke zum Äquator das Thema „Aufbau der Erde“ wählt
- **THEN** öffnet sich das Kapitel „Die Erde von innen“, das auch erklärt, warum die Erde am Äquator dicker ist

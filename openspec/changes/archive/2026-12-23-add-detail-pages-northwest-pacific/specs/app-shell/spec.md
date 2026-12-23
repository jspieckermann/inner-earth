## MODIFIED Requirements

### Requirement: Platzhalter für noch nicht umgesetzte Bereiche
Die Bereiche Vulkanwissen und Entdecken & Spielen SHALL vorerst eine Platzhalterseite zeigen. Dasselbe gilt für die Detailseite jedes Vulkans, dessen Detailseite noch nicht fertig ist (siehe `volcano-detail-page`). Die Platzhalterseite SHALL den Namen des Bereichs als Überschrift und einen Hinweis „Dieser Bereich entsteht gerade.“ (bzw. englische Entsprechung) enthalten. Die Platzhalter-Detailseite SHALL einen Link zurück zur Weltkarte anbieten.

#### Scenario: Platzhalter Vulkanwissen
- **WHEN** der Nutzer den Bereich Vulkanwissen öffnet
- **THEN** sieht er die Überschrift „Vulkanwissen“ und den Hinweis, dass der Bereich gerade entsteht

#### Scenario: Platzhalter Detailseite
- **WHEN** der Nutzer `/volcano/shasta` öffnet, die Adresse eines Vulkans ohne fertige Detailseite,
- **THEN** sieht er eine Platzhalterseite mit einem Link „Zurück zur Weltkarte“, und kein Navigationseintrag ist als aktiv markiert

#### Scenario: Fertige Detailseite statt Platzhalter
- **WHEN** der Nutzer `/volcano/santorini` öffnet
- **THEN** sieht er die Detailseite von Santorin statt der Platzhalterseite, und kein Navigationseintrag ist als aktiv markiert

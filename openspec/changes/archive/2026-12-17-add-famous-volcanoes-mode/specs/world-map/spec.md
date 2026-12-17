## MODIFIED Requirements

### Requirement: Laden der Vulkandaten
Die Karte SHALL ohne die Daten aller Vulkane bedienbar sein; sie lädt sie erst, wenn der Nutzer „Alle Vulkane“ einschaltet (siehe `volcano-display-mode`). Solange sie laden, SHALL ein für Screenreader angekündigter Hinweis „Vulkane werden geladen …“ (englisch: „Loading volcanoes …“) erscheinen, und die Karte SHALL weiter die 50 bekanntesten Vulkane zeigen. Lassen sich die Daten nicht laden, SHALL die Karte die 50 bekanntesten Vulkane zeigen und einen unaufdringlichen Hinweis anzeigen, dass im Moment nicht alle Vulkane geladen werden konnten.

#### Scenario: Langsames Netz
- **WHEN** der Nutzer „Alle Vulkane“ eingeschaltet hat und die Vulkandaten noch laden
- **THEN** lässt sich die Karte bereits drehen und zoomen, und der Hinweis „Vulkane werden geladen …“ ist zu sehen

#### Scenario: Daten nicht erreichbar
- **WHEN** die Vulkandaten nicht geladen werden können
- **THEN** zeigt die Karte die 50 bekanntesten Vulkane und den Hinweis, dass nicht alle Vulkane geladen werden konnten

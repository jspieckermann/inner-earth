## MODIFIED Requirements

### Requirement: Legende
Die Weltkarte SHALL eine Legende als Abschnitt „Legende“ der Kartenoptionen anbieten (siehe `map-options`). Sie SHALL sofort die drei Aktivitätsstufen mit Farbe und Markerform und die Hervorhebung der Vulkane mit vollständiger Detailseite erklären. Zu jeder Aktivitätsstufe SHALL sie in einem kurzen Satz nennen, wann ein Vulkan sie erhält. Die Symbole aller Vulkantypen SHALL sich über „Alle Symbole“ (englisch: „All symbols“) an derselben Stelle auf- und wieder zuklappen lassen. Im Modus „Alle Vulkane“ (siehe `volcano-display-mode`) SHALL die Legende zusätzlich die Darstellung einer Gruppe (Kreis mit Anzahl, roter Ring bei mindestens einem aktiven Vulkan) erklären; im Modus „Bekannteste Vulkane“ SHALL dieser Eintrag fehlen.

#### Scenario: Legende öffnen
- **WHEN** der Nutzer im Modus „Alle Vulkane“ die Kartenoptionen öffnet und „Alle Symbole“ aufklappt
- **THEN** sieht er die Bedeutung von Rot, Orange und Grau mit der jeweiligen Markerform, die Symbole für Schichtvulkan, Schildvulkan, Caldera, Lavadom, „Vulkanfeld, Kegel oder Spalte“, Unterseevulkan und Vulkankomplex, den hervorgehobenen Marker für „Mit Detailseite“ und eine Beispielgruppe mit Erklärung

#### Scenario: Legende bei den bekanntesten Vulkanen
- **WHEN** der Nutzer im Modus „Bekannteste Vulkane“ die Kartenoptionen öffnet
- **THEN** sieht er die Aktivitätsstufen und „Mit Detailseite“, aber keine Beispielgruppe, und die Typsymbole sind zugeklappt

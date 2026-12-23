## MODIFIED Requirements

### Requirement: Inhalt der Vorschau-Karte
Die Vorschau-Karte SHALL Name, Land bzw. Region, Vulkantyp, Höhe, Aktivitätsstatus, und letzten bekannten Ausbruch des Vulkans in der aktuellen Sprache zeigen. Einen beschreibenden Text SHALL sie nicht enthalten; der gehört auf die Detailseite. Der Status SHALL als Text mit kurzer Erklärung (z. B. „Schlummernd – letzter Ausbruch vor weniger als 500 Jahren, kann jederzeit erwachen“) und zusätzlich mit derselben Farbe und Form wie der Marker erscheinen. Nur bei Vulkanen mit fertiger Detailseite (siehe `detail-page-workshop`) SHALL die Vorschau-Karte einen Link „Mehr erfahren“ zur Detailseite des Vulkans enthalten. Bei allen anderen Vulkanen SHALL sie nur den Kurz-Steckbrief zeigen. Höhen SHALL im Zahlenformat der aktuellen Sprache erscheinen (z. B. „1.281 m“ bzw. „1,281 m“). Liegt der Gipfel unter dem Meeresspiegel, SHALL die Höhe als Tiefe unter dem Meeresspiegel erscheinen (z. B. „1.200 m unter dem Meeresspiegel“). Ist keine Höhe bekannt, SHALL „unbekannt“ erscheinen.

#### Scenario: Steckbrief des Vesuv
- **WHEN** die Vorschau-Karte des Vesuv auf Deutsch offen ist
- **THEN** zeigt sie „Vesuv“, „Italien“, „Schichtvulkan“, die Höhe, den Status als Text und den letzten Ausbruch, aber keinen beschreibenden Text

#### Scenario: Zur Detailseite
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich die Detailseite von Santorin unter `/volcano/` mit seiner Kennung

#### Scenario: Zur Detailseite des Vesuv
- **WHEN** der Nutzer in der Vorschau-Karte des Vesuv „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/vesuvius` mit der Hauptüberschrift „Vesuv“

#### Scenario: Vulkan ohne Detailseite
- **WHEN** die Vorschau-Karte eines Vulkans außerhalb der Startauswahl ohne fertige Detailseite offen ist, z. B. des Ararat
- **THEN** zeigt sie den Kurz-Steckbrief, aber keinen Link „Mehr erfahren“

#### Scenario: Startauswahl ohne fertige Seite
- **WHEN** die Vorschau-Karte eines Vulkans der Startauswahl offen ist, dessen Detailseite noch nicht fertig ist
- **THEN** zeigt sie den Kurz-Steckbrief, aber keinen Link „Mehr erfahren“

#### Scenario: Unterseevulkan
- **WHEN** die Vorschau-Karte eines Unterseevulkans offen ist, dessen Gipfel unter dem Meeresspiegel liegt
- **THEN** erscheint seine Höhe als Tiefe unter dem Meeresspiegel

#### Scenario: Sprachwechsel bei offener Vorschau
- **WHEN** die Vorschau-Karte offen ist und der Nutzer die Sprache auf Englisch stellt
- **THEN** erscheinen die Inhalte der Vorschau-Karte auf Englisch

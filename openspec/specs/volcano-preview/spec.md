# volcano-preview Specification

## Purpose

Kompakte Vorschau-Karte mit dem Kurz-Steckbrief eines Vulkans. Sie öffnet sich beim Antippen eines Markers, ohne dass der Nutzer die Weltkarte verlässt, und führt zur Detailseite.

## Requirements

### Requirement: Vorschau-Karte öffnen
Ein Klick, Tippen oder Auslösen per Tastatur auf einen Marker SHALL eine Vorschau-Karte öffnen, ohne die Weltkarte zu verlassen. Auf breiten Bildschirmen SHALL sie am Rand erscheinen, auf dem Smartphone am unteren Rand. Der Globus SHALL sich dabei so drehen, dass der Vulkan neben bzw. über der Vorschau-Karte sichtbar ist. Der Globus selbst SHALL dabei in der Mitte der Karte bleiben und nicht zur Seite rücken. Ein bereits offener Willkommenstext SHALL dabei geschlossen werden. Ist bereits eine Vorschau-Karte offen, SHALL der Klick auf einen anderen Marker deren Inhalt durch den neuen Vulkan ersetzen.

#### Scenario: Marker antippen
- **WHEN** der Nutzer auf den Marker des Vesuv tippt
- **THEN** erscheint die Vorschau-Karte des Vesuv, die Weltkarte bleibt sichtbar, der Globus bleibt mittig und der Vesuv ist nicht verdeckt

#### Scenario: Anderen Vulkan wählen
- **WHEN** die Vorschau-Karte des Vesuv offen ist und der Nutzer auf den Marker des Ätna tippt
- **THEN** zeigt die Vorschau-Karte den Ätna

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
- **WHEN** die Vorschau-Karte eines Vulkans außerhalb der Startauswahl ohne fertige Detailseite offen ist, z. B. des Shasta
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

### Requirement: Vorschau-Karte schließen
Die Vorschau-Karte SHALL sich über eine beschriftete Schaltfläche, mit der Escape-Taste und durch einen Klick auf eine freie Stelle der Karte schließen lassen. Das Verschieben oder Zoomen der Karte SHALL sie nicht schließen.

#### Scenario: Schließen per Escape
- **WHEN** die Vorschau-Karte offen ist und der Nutzer Escape drückt
- **THEN** schließt sich die Vorschau-Karte

#### Scenario: Klick ins Leere
- **WHEN** die Vorschau-Karte offen ist und der Nutzer auf eine Stelle der Karte ohne Marker klickt
- **THEN** schließt sich die Vorschau-Karte

### Requirement: Fokusführung der Vorschau-Karte
Beim Öffnen per Tastatur SHALL der Fokus in die Vorschau-Karte wechseln. Die Vorschau-Karte SHALL eine Überschrift mit dem Vulkannamen haben und für Screenreader als benannter Bereich erkennbar sein. Beim Schließen SHALL der Fokus auf den Marker zurückkehren, von dem aus sie geöffnet wurde.

#### Scenario: Fokus beim Öffnen und Schließen
- **WHEN** der Nutzer die Vorschau-Karte per Tastatur über einen Marker öffnet und sie mit Escape schließt
- **THEN** liegt der Fokus nach dem Öffnen in der Vorschau-Karte und nach dem Schließen wieder auf dem Marker

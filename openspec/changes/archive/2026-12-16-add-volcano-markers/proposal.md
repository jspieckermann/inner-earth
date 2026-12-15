## Why

Die Weltkarte zeigt bisher nur Kontinente und Ozeane. Sie ist aber als Herzstück gedacht, das sofort beeindruckt und zum Erkunden einlädt. Als ersten Schritt zu „alle Vulkane der Erde“ bekommt sie eine kuratierte Startauswahl von rund 25 bekannten Vulkanen, die man antippen kann.

## What Changes

- **Vulkandaten (Startauswahl)**: rund 25 Vulkane aus der Startauswahl des Detailseiten-Konzepts, verteilt über alle Kontinente und die wichtigsten Vulkantypen. Je Vulkan ein Kurz-Steckbrief (Name, Land, Typ, Höhe, Status, letzter bekannter Ausbruch, ein kurzer Satz), auf Deutsch und Englisch. Die Daten liegen lokal in der Anwendung.
- **Vulkan-Marker auf der Karte**: Die Farbe zeigt die Aktivität (Rot = Aktiv, Orange = Schlummernd, Grau = Schlafend). Ein kleines Symbol zeigt den Vulkantyp (Schichtvulkan, Schildvulkan, Caldera). Die Aktivität ist nicht allein an der Farbe erkennbar, und eine kleine Legende erklärt die Marker. Die Marker sind per Tastatur und Screenreader bedienbar.
- **Vorschau-Karte**: Ein Klick auf einen Marker öffnet einen kompakten Steckbrief am Rand (mobil unten), ohne die Weltkarte zu verlassen. „Mehr erfahren“ führt zur Detailseite (`/volcano/:id`, vorerst Platzhalter).
- **Hinweis „Tippe auf einen Vulkan“** im Willkommenstext.
- **Quellen**: Die Einstellungsseite nennt zusätzlich die Herkunft der Vulkandaten (Smithsonian Global Volcanism Program).

Bewusst **nicht** Teil dieser Änderung: alle Vulkane laut GVP und Cluster/Gruppen, Kartenebenen, Filter und Suche, „Überrasch mich“, „Vulkan des Tages“, die Kamerafahrt beim ersten Start mit aufleuchtendem Feuerring, eine automatische Drehung des Globus, Bilder in der Vorschau-Karte, die Unterscheidung „vollständige Detailseite vorhanden“ (alle 25 gehören zur Startauswahl) und die Inhalte der Detailseiten.

## Capabilities

### New Capabilities

- `volcano-markers`: Startauswahl der Vulkane mit Kurz-Steckbrief und ihre Darstellung als Marker auf der Weltkarte: Aktivitätsfarbe, Typsymbol, Legende, Bedienung per Tastatur und Screenreader.
- `volcano-preview`: Vorschau-Karte beim Antippen eines Markers: Inhalte, Öffnen und Schließen, Fokusführung, Weg zur Detailseite.

### Modified Capabilities

- `world-map`: Die Karte zeigt jetzt Vulkan-Marker (bisher ausdrücklich ohne). Neu ist der Hinweis „Tippe auf einen Vulkan“ im Willkommenstext.
- `user-settings`: Der Abschnitt „Quellen“ nennt zusätzlich die Herkunft der Vulkandaten.

## Impact

- **Code**: `src/app/features/map/` wird erweitert (Marker, Legende, Vorschau-Karte, Zustand für den ausgewählten Vulkan). Neuer Ordner für die Vulkandaten und ihr Modell. `map-factory.ts` bekommt Marker- und Kamerafunktionen sowie den Klick auf die Karte. Die Wörterbücher `de.ts`/`en.ts` und die Einstellungsseite (Quellen) werden ergänzt.
- **Daten**: rund 25 Vulkan-Datensätze mit redaktionellen Kurztexten in zwei Sprachen. Die Fakten (Höhe, Status, letzter Ausbruch) müssen fachlich geprüft werden, die Nutzungsbedingungen der GVP-Daten rechtlich.
- **Abhängigkeiten**: keine neuen. MapLibre bringt Marker und Kamerasteuerung mit.
- **Bundle**: Die Daten sind klein (wenige kB) und liegen im lazy geladenen Kartenbereich.

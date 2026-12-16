## Why

Die Weltkarte zeigt bisher nur die 25 Vulkane der Startauswahl. Laut Konzept zeigt sie aber **alle Vulkane der Erde**. Erst dann kann man sie wirklich erkunden und sieht, dass sich Vulkane am Feuerring und an den Plattengrenzen häufen. Bei weit über tausend Vulkanen wird die Karte ohne Gruppen unlesbar. Deshalb gehören beide Schritte zusammen: alle Vulkane und ihre zoomabhängige Darstellung als Gruppen.

## What Changes

- **Alle Vulkane**: Die Karte zeigt alle im Smithsonian Global Volcanism Program (GVP) erfassten Vulkane der letzten rund 10.000 Jahre (Holozän, rund 1.300). Jeder Vulkan bekommt einen Kurz-Steckbrief (Name, Land, Typ, Höhe, Status, letzter bekannter Ausbruch). Die 25 Vulkane der Startauswahl behalten ihre deutschen Namen und Kurztexte und gelten als Vulkane mit vollständiger Detailseite.
- **Mehr Vulkantypen**: Neben Schichtvulkan, Schildvulkan und Caldera gibt es Lavadom, „Vulkanfeld, Kegel oder Spalte“, Unterseevulkan und Vulkankomplex, jeweils mit eigenem Symbol und Eintrag in der Legende.
- **Gruppen (Cluster)**: Liegen viele Vulkane dicht beieinander, zeigt die Karte statt einzelner Marker einen Kreis mit der Anzahl. Beim Hineinzoomen zerfallen die Gruppen schrittweise bis zu einzelnen Vulkanen. Größe in Stufen nach Anzahl, roter Ring, wenn ein aktiver Vulkan dabei ist. Eine Vorschau beim Überfahren oder langen Drücken zeigt Anzahl, Anzahl aktiver Vulkane und den bekanntesten Vulkan. Ein Klick zoomt so weit hinein, dass sich die Gruppe auflöst. Vulkane, die auch bei größter Zoomstufe übereinanderliegen, werden strahlenförmig aufgefächert.
- **Marker für Vulkane mit Detailseite**: Sie sind etwas größer und haben einen kräftigeren hellen Rand.
- **Namen auf der Zoomstufe „Nah“**: Einzelne Vulkane tragen dort ihren Namen neben dem Marker.
- **Vorschau-Karte**: „Mehr erfahren“ erscheint nur bei Vulkanen mit vollständiger Detailseite. Alle anderen zeigen nur den Kurz-Steckbrief.
- **Quellen**: Die Einstellungsseite nennt zusätzlich Version und Stand der verwendeten GVP-Daten.

Bewusst **nicht** Teil dieser Änderung: ältere Vulkane (Pleistozän), „Leuchttürme“ (berühmte Vulkane bleiben auch herausgezoomt einzeln sichtbar), Filter und Suche (also auch „Filter wirken auf Gruppen“), Flug zu einem Vulkan bei Suchtreffern und „Überrasch mich“, Kartenebenen, der „Wusstest du?“-Hinweis zu unentdeckten Unterseevulkanen sowie deutsche Namen und Kurztexte für Vulkane außerhalb der Startauswahl.

## Capabilities

### New Capabilities

- `volcano-clusters`: zoomabhängige Zusammenfassung der Vulkane zu Gruppen. Dazu gehören Darstellung der Gruppen (Anzahl, Größenstufen, Aktiv-Ring), Vorschau beim Überfahren, Auflösen per Klick, Auffächern übereinanderliegender Vulkane sowie Bedienung per Tastatur und Screenreader.

### Modified Capabilities

- `volcano-markers`: Statt nur der Startauswahl zeigt die Karte jetzt alle GVP-Vulkane des Holozäns. Hinzu kommen mehr Vulkantypen mit Symbolen und Legende, eine eigene Markerdarstellung für Vulkane mit vollständiger Detailseite und Namen auf der Zoomstufe „Nah“. Die Startauswahl bleibt als Auswahl der Vulkane mit Detailseite bestehen.
- `volcano-preview`: Der Link „Mehr erfahren“ gibt es nur noch bei Vulkanen mit vollständiger Detailseite.
- `world-map`: Die Karte zeigt alle Vulkane, einzeln oder als Gruppen, statt nur der Startauswahl. Solange die Vulkandaten laden oder wenn sie sich nicht laden lassen, bleibt die Karte bedienbar.
- `user-settings`: Unter „Quellen“ stehen zusätzlich Version und Stand der GVP-Daten.

## Impact

- **Daten**: Ein neues Skript `scripts/prepare-volcano-data.mjs` erzeugt aus dem GVP-Export eine kompakte Datei `public/data/volcanoes.json`, ähnlich wie bei der Kartengrundlage. Typen und Länder werden übersetzt, der Status wird aus dem letzten Ausbruch abgeleitet. Die Fakten der Startauswahl bleiben in `volcanoes.ts`. Die Typzuordnung und die Statusableitung prüft mr-blue fachlich, die Nutzungsbedingungen für die vollständige Datenübernahme prüft mr-white rechtlich.
- **Code**: Das Modell in `src/app/core/volcanoes/` wird erweitert (mehr Typen, Detailseite ja/nein, Kurztext optional), dazu kommt ein Dienst zum Laden der Daten. In `src/app/features/map/` werden die Marker zu einer Ebene, die abhängig vom Zoom Gruppen und einzelne Marker zeigt. Neu sind die Gruppen-Komponente, die Gruppen-Vorschau und das Auffächern. Der Karten-Adapter meldet Bewegungen und kann zu einem Kartenausschnitt zoomen. Legende, Vorschau-Karte, Wörterbücher und Einstellungsseite werden angepasst.
- **Abhängigkeiten**: neu `supercluster` (ISC-Lizenz) für die Gruppenbildung. Die Prüfung der Lizenz übernimmt mr-white.
- **Bundle/Leistung**: Die Vulkandaten (geschätzt 40–60 kB gzip) werden erst mit der Karte geladen und gehen nicht ins Initial-Bundle. Es liegen nur die gerade sichtbaren Gruppen und Marker im DOM.

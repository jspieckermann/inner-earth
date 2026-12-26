## Why

Die Weltkugel ist das Erste, was Nutzer sehen, und zeigt bisher nur einfarbiges Meer, einfarbiges Land und Linien. Vulkanwissen und Detailseiten haben inzwischen realistische Bilder. Ein Relief mit Meeresboden macht die Kugel nicht nur schöner: Tiefseegräben, Rücken und Gebirge zeigen auf den ersten Blick, warum Vulkane dort liegen, wo sie liegen.

Vergleich in der echten App (oben Startansicht, unten Pazifik; links bisher, rechts Muster): `vorher-nachher.webp`

## What Changes

- **Erdoberfläche:** Land in natürlichen Satellitenfarben mit schattierten Gebirgen, Meeresboden als Relief mit Schelfen, Rücken und Gräben, dazu große Seen und Eisflächen. Das ersetzt das einfarbige Tiefblau und Graubraun.
- **Umgebung:** feiner heller Schein der Atmosphäre am Rand der Kugel und ein ruhiger Sternenhintergrund. Beides verschwindet beim Übergang zur flachen Karte.
- **Linien:** Küsten und Ländergrenzen bleiben, werden aber zurückhaltender.
- **Laden:** Die Karte ist sofort mit den bisherigen Farben bedienbar, das Relief blendet sich darüber ein. Fehlt es, bleibt die Karte so nutzbar wie heute.
- **Quellen:** Quellenangabe auf der Karte und der Abschnitt „Quellen“ nennen zusätzlich Höhendaten und Satellitenfarben.
- **Konzept:** Die geplante zuschaltbare Ebene „Satellit / Gelände“ entfällt, weil die Karte immer so aussieht.

Unverändert: Marker, Gruppen, Feuerring, Plattengrenzen, Zoomstufen und Bedienung.

Nicht enthalten: Wolken, Tag-Nacht-Grenze, echte 3D-Berge, Kamerafahrt beim Start und ein Umschalter zwischen alter und neuer Darstellung.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

- `world-map`: realistische Erdoberfläche statt einfarbiger Flächen, Atmosphäre und Sterne, Lesbarkeit auf dem Relief, Verhalten bei fehlendem Relief, erweiterte Quellenangabe.
- `user-settings`: Der Abschnitt „Quellen“ nennt Höhendaten und Satellitenfarben.

## Impact

- **Code:** `src/app/features/map/` (`map-style.ts`, `map-factory.ts`, `world-map.ts`), `src/app/features/settings/settings-page.ts`, Übersetzungen
- **Skripte:** neues Skript für die Kacheln der Kugel, nutzt `scripts/lib/map-relief.mjs`
- **Assets:** rund 1.400 Kacheln unter `public/`, nach einer Stichprobe zusammen etwa 14 MB im Repo. Die ganze Erde in der Auflösung der Startansicht eines normalen Desktops wiegt rund 1 MB.
- **Externe Daten, nur beim Erzeugen:** Terrain Tiles auf AWS und NASA Blue Marble, dieselben Quellen wie bei den Mini-Karten. Die App selbst ruft nichts davon ab.
- **Abhängigkeiten:** keine neuen
- **Konzept:** `concepts/01-weltkarte.md`

## Why

Die Karte zeigt jetzt alle Vulkane, erklärt aber noch nicht, **warum** sie dort liegen, wo sie liegen. Zuschaltbare Ebenen mit Plattengrenzen und Feuerring machen diesen Zusammenhang sichtbar. Das ist laut Konzept der wichtigste Aha-Moment für Laien. Auf der fertigen Vulkanebene lässt sich das jetzt aufsetzen.

## What Changes

- Neue **Ebenen-Auswahl** auf der Weltkarte. Sie lässt sich auf- und zuklappen, wie die Legende, ist gleich breit wie sie und enthält zwei zuschaltbare Ebenen. Beim Öffnen der Karte sind alle Ebenen aus. Die Auswahl gilt für die Sitzung.
- **Tektonische Platten und Plattengrenzen:**
  - Die Grenzen sind als einheitliche Linien gezeichnet, ohne Unterscheidung nach der Art der Plattenbewegung.
  - Die großen Platten sind mit Namen beschriftet.
- **Pazifischer Feuerring:** ein hervorgehobenes, zusammenhängendes Band entlang der Plattengrenzen rund um den Pazifik.
- Jede Ebene hat ein **Info-Symbol**. Es öffnet eine kurze, allgemein verständliche Erklärung mit einem Link in den Bereich „Vulkanwissen“.
- Die Ebenendaten werden erst beim ersten Zuschalten geladen. Lassen sie sich nicht laden, erscheint ein Hinweis, und die Ebene bleibt aus.
- Die **Quellen** der Ebenendaten erscheinen auf der Karte, solange eine Ebene sichtbar ist, und dauerhaft auf der Einstellungsseite.
- Ein Skript bereitet die Plattendaten auf: Es verbindet die Abschnitte zu Linien, vereinfacht sie und rundet die Koordinaten.

**Nicht Teil dieser Änderung:**
- Die Ebenen „Hotspots“ und „Mittelozeanische Rücken“. Sie wurden nach der ersten Umsetzung von der Produktverantwortung gestrichen.
- Die Ebene „Satellit / Gelände“. Sie braucht eine externe Kachelquelle und folgt in einer eigenen Änderung.
- Die Kamerafahrt beim ersten Start, bei der der Feuerring aufleuchtet.
- Die Artikel im Bereich „Vulkanwissen“. Die Info-Links führen zunächst auf den Bereich.

## Capabilities

### New Capabilities
- `map-layers`: Zuschaltbare Kartenebenen (Plattengrenzen mit Plattennamen, Pazifischer Feuerring), Ebenen-Auswahl, Info-Symbole, Laden der Ebenendaten und Quellenangabe auf der Karte.

### Modified Capabilities
- `user-settings`: Der Abschnitt „Quellen“ nennt zusätzlich die Herkunft und Lizenz der Ebenendaten (Plattengrenzen).

## Impact

- **Code:**
  - `src/app/features/map/`: neue Ebenen-Auswahl, Ebenen als MapLibre-Layer hinter dem Adapter `WorldMapInstance`, Session-Zustand der Ebenen im `MapStateService`
  - Wörterbücher `de.ts`/`en.ts`
  - Einstellungsseite
- **Daten:**
  - neue Datei `public/data/plates.json` mit Plattengrenzen, Plattennamen und Feuerring, Ziel unter 150 kB, gzip deutlich weniger
  - Aufbereitungsskript unter `scripts/`
- **Lizenzen:** Plattendaten nach Bird (2003), „PB2002“, in einer frei lizenzierten GeoJSON-Fassung. Die Lizenz und die Pflichten zur Quellenangabe werden vor der Übernahme geprüft.
- **Fachlich:** Der Verlauf des Feuerrings, die Plattennamen und die Erklärtexte werden fachlich geprüft.
- **Bundle:** Die Ebenendaten gehen nicht ins Initial-Bundle und auch nicht in den Kartenchunk. Sie werden erst beim ersten Zuschalten geladen.

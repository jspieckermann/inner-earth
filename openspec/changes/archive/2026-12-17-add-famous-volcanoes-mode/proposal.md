## Why

Beim Öffnen zeigt die Karte heute alle rund 1.200 Vulkane, fast nur als Gruppen mit Zahlen. Laien finden darin nicht sofort Bekanntes wie Vesuv, Fuji oder Kilimandscharo. Das Konzept hatte dafür „Leuchttürme“ als offene Idee notiert. Eine übersichtliche Startansicht mit den bekanntesten Vulkanen, jeder einzeln, macht den Einstieg leichter („Erst staunen, dann verstehen“). Alle Vulkane bleiben auf Wunsch erreichbar.

## What Changes

- **Zwei Anzeigemodi auf der Weltkarte:**
  - **„Bekannteste Vulkane“** (Start): Die Karte zeigt die 50 bekanntesten Vulkane der Erde, jeden als einzelnen Marker. Es gibt keine Gruppen, auf keiner Zoomstufe.
  - **„Alle Vulkane“**: Die Karte zeigt alle Vulkane mit den heutigen Gruppen (Gruppenbildung, Vorschau, Auflösen, Auffächern).
- Ein **Schalter „Alle Vulkane“** wechselt zwischen den Modi. Der Modus bleibt für die Sitzung erhalten. Jede neue Sitzung beginnt mit „Bekannteste Vulkane“.
- **Kartenoptionen:** Legende, Ebenen-Auswahl und der Schalter „Alle Vulkane“ liegen gemeinsam hinter einem einzigen runden Button mit Regler-Symbol. Der Grund: Drei Panels übereinander machen den Bildschirm zu voll, vor allem auf dem Smartphone. Der Button öffnet ein Panel mit den Abschnitten „Ansicht“, „Ebenen“ und „Legende“. Beim Öffnen der Karte ist es zugeklappt. Ein Punkt am Button zeigt, dass „Alle Vulkane“ oder eine Ebene eingeschaltet ist.
- Die Legende zeigt im Panel die Aktivitätsstufen und „Mit Detailseite“ sofort. Die Symbole der Vulkantypen klappen über „Alle Symbole“ auf.
- **Kuratierte Liste der 50 bekanntesten Vulkane:** die 25 Vulkane der Startauswahl (mit Detailseite) und 25 weitere bekannte Vulkane. Sie verteilen sich auf alle Kontinenten und haben Namen in der jeweils üblichen deutschen bzw. englischen Form. Die 25 weiteren erhalten keine Detailseite.
- Die Daten aller Vulkane werden **erst beim ersten Einschalten** von „Alle Vulkane“ geladen. Solange sie laden, sagt ein Hinweis das an. Lassen sie sich nicht laden, erscheint ein Hinweis, und die Karte bleibt bei den bekanntesten Vulkanen.
- Die Konzepte („Weltkarte“, Gesamtkonzept) werden auf die beiden Modi angepasst. Die offene Idee „Leuchttürme“ entfällt damit.

**Nicht Teil dieser Änderung:**
- Detailseiten oder Kurztexte für die 25 weiteren Vulkane.
- Eine Änderung der Gruppen-Vorschau: „bekanntester“ nennt weiterhin einen Vulkan der Startauswahl.
- Filter (z. B. nur aktive Vulkane) und Suche.

## Capabilities

### New Capabilities
- `map-options`: Ein runder Button, der die Kartenoptionen (Ansicht, Ebenen, Legende) in einem Panel bündelt.
- `volcano-display-mode`: Die Anzeigemodi „Bekannteste Vulkane“ und „Alle Vulkane“, die kuratierte Liste der 50 bekanntesten Vulkane, der Schalter, der Modus in der Sitzung und das Laden aller Vulkane bei Bedarf.

### Modified Capabilities
- `volcano-clusters`: Gruppen werden nur noch im Modus „Alle Vulkane“ gebildet. Die Startansicht zeigt keine Gruppen mehr.
- `volcano-markers`: Die Legende ist ein Abschnitt der Kartenoptionen, die Typsymbole klappen auf, und die Gruppe erklärt sie nur im Modus „Alle Vulkane“.
- `world-map`: Die Vulkandaten werden erst beim Einschalten von „Alle Vulkane“ geladen; bei einem Fehler zeigt die Karte die 50 bekanntesten Vulkane statt der Startauswahl.
- `map-layers`: Die Ebenen-Auswahl ist ein Abschnitt der Kartenoptionen statt eines eigenen Panels. „Gleich breit wie die Legende“ entfällt.

## Impact

- **Code:**
  - `src/app/core/volcanoes/`: Liste der 25 weiteren bekannten Vulkane, Laden des Katalogs erst auf Anforderung
  - `src/app/features/map/`: neue Komponente für die Kartenoptionen (Button und Panel), Legende und Ebenen-Auswahl als Abschnitte darin, Schalter, Modus im `MapStateService`, Marker ohne Gruppen im Modus „Bekannteste Vulkane“
  - e2e-Tests der Ebenen und der Legende: Sie öffnen zuerst die Kartenoptionen.
  - Wörterbücher `de.ts`/`en.ts`
- **Daten:** Keine neue Datei. Die Fakten der 25 weiteren Vulkane stammen aus den GVP-Daten (Smithsonian), die schon in den Quellen stehen. Die Startansicht kommt ohne `volcanoes.json` (rund 230 kB) aus.
- **Fachliche Prüfung:** Die Auswahl der 25 weiteren Vulkane und ihre Namen prüft mr-blue.
- **Konzepte:** `concepts/01-weltkarte.md`, `concepts/Inside-Earth-Konzept.md`
- **Mockup:** https://claude.ai/artifact/Fb7cofwRYAMgqbJSrcUrGw (Ansichten „Kompakt“)

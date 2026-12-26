## Why

Die gerenderten Bilder im Vulkanwissen wirken deutlich realistischer als die flachen Zeichnungen auf den Detailseiten. Querschnitte und Mini-Karten sollen auf allen 50 Detailseiten dieselbe Qualität bekommen. Muster für Fuji, Santorin und Eyjafjallajökull zeigen, dass das aus den vorhandenen, fachlich geprüften Daten automatisch geht.

## What Changes

- **Querschnitte:** Unter Nummern, Beschriftungen und Auswahl liegt ein gerendertes Bild mit realistischem Gestein, Schichten, erstarrter Lava, glühendem Magma, Wasser und Eis. Umrisse, Teile und Texte bleiben, wie sie sind.
- **Mini-Karten:** Statt einfarbiger Flächen zeigen sie ein schattiertes Relief von Land und Meeresboden aus echten Höhendaten, eingefärbt nach Satellitenbildern. Plattengrenzen, Vulkane, Pfeile, Beschriftungen und Legende liegen unverändert darüber und bekommen dunkle Konturen, damit sie lesbar bleiben.
- **Werkstatt:** Zwei Skripte erzeugen die Bilder für jeden Vulkan. Eine Prüfung meldet fehlende oder veraltete Bilder. So bekommt auch jede künftige Detailseite sie ohne Handarbeit.
- **Quellen:** Jede Detailseite nennt zusätzlich die Herkunft der Höhendaten und der Satellitenfarben.
- mr-blue prüft die Bilder fachlich, mr-white die Datenrechte.

Nicht enthalten: neue Texte, geänderte Umrisse oder Kartenausschnitte, Animationen und die große Weltkarte.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities

- `volcano-detail-page`: Mini-Karte mit Relief, Querschnitt mit realistischen Oberflächen; Anforderungen an Lesbarkeit und Ladeverhalten.
- `detail-page-workshop`: Bilder entstehen automatisch aus den Daten der Seite; Prüfung auf fehlende und veraltete Bilder.

## Impact

- **Code:** `cross-section.ts`, `plate-mini-map.ts`, `content/common-sources.ts`, `content/detail-content-check.ts`; neue Skripte unter `scripts/`, gemeinsame GLSL-Bausteine mit `scripts/lib/knowledge-scenes.mjs`
- **Assets:** je Vulkan zwei Bilder in je zwei Größen unter `public/images/volcanoes/<id>/`, zusammen etwa 12–15 MB im Repo. Pro Seite lädt ein Desktop dafür rund 200 kB.
- **Externe Daten, nur beim Erzeugen:** freie Höhenkacheln (Terrain Tiles auf AWS) und NASA Blue Marble. Die App selbst ruft nichts davon ab.
- **Entwicklungsabhängigkeit:** `esbuild`, bisher nur indirekt über Angular installiert, wird ausdrücklich eingetragen.

## Why

Zwölf Detailseiten liegen vor, alle in Europa und im Nordatlantik. Für Nordamerika und Hawaii, wo fünf Vulkane der Startauswahl liegen, gibt es noch keine. Das dritte Paket schließt diese Lücke. Es prüft die Werkstatt außerdem an der dritten Plattensituation: Hawaii und Yellowstone liegen über einem Hotspot, dem Lehrbuchbeispiel für Vulkane mitten in einer Platte. Der Wissensbereich wird später darauf aufbauen.

## What Changes

- **Sieben neue, vollständige Detailseiten**, nach dem Konzept und mit der Werkstatt erstellt, fünf aus der Startauswahl und zwei der 50 bekanntesten Vulkane:
  - **Mount St. Helens** (`mount-st-helens`): Schichtvulkan in der Kaskadenkette, seitlicher Ausbruch 1980
  - **Mount Rainier** (`rainier`): vergletscherter Schichtvulkan in der Kaskadenkette, Gefahr durch Schlammströme (Lahare); einer der 50 bekanntesten Vulkane
  - **Yellowstone** (`yellowstone`): Caldera über dem Yellowstone-Hotspot, Geysire
  - **Popocatépetl** (`popocatepetl`): Schichtvulkan nahe Mexiko-Stadt
  - **Mauna Loa** (`mauna-loa`): Schildvulkan auf Hawaii, größter Vulkan der Erde nach Volumen, Ausbruch 2022
  - **Kīlauea** (`kilauea`): Schildvulkan auf Hawaii, Ausbruch 2018 und Lavasee im Halemaʻumaʻu
  - **Novarupta** (`novarupta`): Lavadom in Alaska, größter Ausbruch des 20. Jahrhunderts (1912); einer der 50 bekanntesten Vulkane
- Jede Seite hat
  - eigene Texte auf Deutsch und Englisch mit belegten Quellen
  - eine Mini-Karte ihrer Region
  - einen Querschnitt aus der Vorlage ihres Typs mit eigenen Anpassungen
  - ein Kopfbild mit freier Lizenz
- **Eine Erweiterung der Werkstatt:** Die Mini-Karte kann einen **Hotspot** zeigen, als Kennzeichnung an seiner Lage und auf Wunsch mit seiner Spur aus älteren Vulkanen. Bisher erklärte nur der Text Vulkane mitten in einer Platte. Auf Hawaii ist der Hotspot unbestritten und der Kern der Erklärung.
- Mount Rainier und Novarupta bekommen eine Kurzbeschreibung für den Kopfbereich. Bei Novarupta wird der Vulkantyp auf Lavadom berichtigt, wenn mr-blue das bestätigt. Heute steht er als Caldera in den Daten.
- Die sieben Vulkane kommen auf die Liste der fertigen Detailseiten. Damit werden ihre Marker hervorgehoben, und ihre Vorschau-Karten bieten „Mehr erfahren“ an.
- Nachbarvulkane wie Mount Adams, Mount Hood, Iztaccíhuatl, Katmai oder Mauna Kea sind nicht Teil des Pakets. Sie erscheinen nur als Nachbarn auf den Mini-Karten.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: „Detailseite aufrufen“ nennt die neuen Seiten. Neue Anforderung „Detailseiten Nordamerika und Hawaii“ mit Szenarien je Vulkan.
- `detail-page-workshop`: „Kartenausschnitt für jede Region“ erhält den Hotspot mit optionaler Spur.

## Impact

- **Inhalte:**
  - neu: `src/app/features/volcano-detail/content/{mount-st-helens,rainier,yellowstone,popocatepetl,mauna-loa,kilauea,novarupta}.ts`, dazu je eine `-map.ts` und eine `-image.ts`
  - neu: Bilder unter `public/images/volcanoes/<id>/`
  - geändert: `scripts/detail-maps.config.mjs`, `content/index.ts`, `core/volcanoes/detail-pages.ts` und `famous-volcanoes.ts` (Kurzbeschreibungen für Rainier und Novarupta, Typ Novarupta)
- **Werkstatt:**
  - `scripts/lib/detail-map.mjs` und `scripts/prepare-detail-maps.mjs` (Hotspot und Spur)
  - `PlateMapGeo` und die Kartendarstellung der Detailseite (Hotspot)
- **Tests:**
  - Die Inhaltsprüfung und der datengetriebene e2e-Test laufen automatisch über die neuen Seiten.
  - Neue Unit- und Skript-Tests für den Hotspot.
  - Kein bestehender Test setzt einen der sieben Vulkane als Vulkan ohne Seite voraus. Die Beispiele in den Specs (Fuji, Ararat) bleiben gültig.
- **Größe:** Jede Seite ist ein eigener Lazy-Chunk. Das Startpaket wächst nicht.
- **Netz:** Das Kopfbild-Skript braucht beim Erstellen Zugriff auf Wikimedia Commons, die App selbst nicht.

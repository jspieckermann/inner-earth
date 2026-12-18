## Why

Fünf Detailseiten liegen vor, alle am Mittelmeer und alle an Subduktionszonen. Das zweite Paket bringt die übrigen europäischen Vulkane der Startauswahl auf die Karte. Es prüft außerdem, ob die Werkstatt auch andere Plattensituationen trägt: Island liegt auf einem Rücken, an dem Platten auseinanderdriften. Teneriffa und die Eifel liegen mitten in einer Platte.

## What Changes

- **Sieben neue, vollständige Detailseiten**, nach dem Konzept und mit der Werkstatt erstellt, vier aus der Startauswahl und drei der 50 bekanntesten Vulkane:
  - **Hekla** (`hekla`): Schichtvulkan in Island
  - **Eyjafjallajökull** (`eyjafjallajokull`): Schichtvulkan unter einem Gletscher in Island, Ausbruch 2010
  - **Teide** (`teide`): Schichtvulkan in der Caldera Las Cañadas auf Teneriffa
  - **Laacher See** (`laacher-see`): Caldera mit See in der Eifel
  - **Grímsvötn** (`grimsvotn`): Caldera unter dem Vatnajökull in Island, einer der 50 bekanntesten Vulkane, Ausbruch 2011
  - **Reykjanes** (`reykjanes`): Vulkanfeld auf der Halbinsel Reykjanes in Island, einer der 50 bekanntesten Vulkane, Ausbruchsserie bei Grindavík seit 2023
  - **La Palma** (`la-palma`): Cumbre Vieja auf La Palma, einer der 50 bekanntesten Vulkane, Ausbruch 2021
- Jede Seite hat
  - eigene Texte auf Deutsch und Englisch mit belegten Quellen
  - eine Mini-Karte ihrer Region
  - einen Querschnitt aus der Vorlage ihres Typs mit eigenen Anpassungen
  - ein Kopfbild mit freier Lizenz
- **Drei Erweiterungen der Werkstatt**, die das Paket braucht:
  - Die Mini-Karte kann zeigen, dass Platten an einem Rücken **auseinanderdriften**, mit Pfeilen in beide Richtungen. Bisher gibt es nur die Zacken einer Subduktionszone.
  - Die Mini-Karte findet ihren Hauptvulkan auch dann, wenn er in den Vulkandaten **unter anderer Kennung** steht (Teide als „Tenerife“) oder dort **fehlt**, weil das GVP ihn nicht zum Holozän zählt (Laacher See). Dann gilt seine Lage aus der Startauswahl.
  - Querschnitte kennen **Eis** als Material, für Gletscher auf Vulkanen.
- Grímsvötn, Reykjanes und La Palma bekommen eine Kurzbeschreibung für den Kopfbereich. Sie gehören nicht zur Startauswahl, sondern zu den 50 bekanntesten Vulkanen.
- Die sieben Vulkane kommen auf die Liste der fertigen Detailseiten. Damit werden ihre Marker hervorgehoben, und ihre Vorschau-Karten bieten „Mehr erfahren“ an.
- Katla und weitere Nachbarvulkane, die weder zur Startauswahl noch zu den 50 bekanntesten gehören, sind nicht Teil des Pakets. Sie erscheinen nur als Nachbarn auf den Mini-Karten.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: „Detailseite aufrufen“ nennt die neuen Seiten. Neue Anforderung „Detailseiten Nordatlantik und Mitteleuropa“ mit Szenarien je Vulkan, einschließlich Grímsvötn, Reykjanes und La Palma.
- `detail-page-workshop`: „Kartenausschnitt für jede Region“ erhält das Auseinanderdriften und den Hauptvulkan außerhalb der Vulkandaten. „Querschnitt-Vorlagen je Vulkantyp“ erhält Eis als Material.

## Impact

- **Inhalte:**
  - neu: `src/app/features/volcano-detail/content/{hekla,eyjafjallajokull,teide,laacher-see,grimsvotn,reykjanes,la-palma}.ts`, dazu je eine `-map.ts` und eine `-image.ts`
  - neu: Bilder unter `public/images/volcanoes/<id>/`
  - geändert: `scripts/detail-maps.config.mjs`, `content/index.ts`, `core/volcanoes/detail-pages.ts`, sowie `famous-volcanoes.ts` (Kurzbeschreibungen Grímsvötn, Reykjanes, La Palma)
- **Werkstatt:**
  - `scripts/lib/detail-map.mjs` und `scripts/prepare-detail-maps.mjs` (Pfeile beim Auseinanderdriften, Hauptvulkan aus der Startauswahl)
  - Kartendarstellung der Detailseite (Pfeile)
  - `CrossSectionMaterial` und die Darstellung des Querschnitts (Eis)
- **Tests:**
  - Die Inhaltsprüfung und der datengetriebene e2e-Test laufen automatisch über die neuen Seiten.
  - Neue Unit-Tests für die drei Erweiterungen.
  - Kein bestehender Test setzt einen der sieben Vulkane als Vulkan ohne Seite voraus. Die Beispiele in den Specs (Fuji, Ararat) bleiben gültig.
- **Größe:** Jede Seite ist ein eigener Lazy-Chunk. Das Startpaket wächst nicht.
- **Netz:** Das Kopfbild-Skript braucht beim Erstellen Zugriff auf Wikimedia Commons, die App selbst nicht.

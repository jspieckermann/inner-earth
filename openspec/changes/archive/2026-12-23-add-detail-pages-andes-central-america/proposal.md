## Why

Sechsundzwanzig der 50 bekanntesten Vulkane haben eine Detailseite, aber keiner davon liegt in Mittel- oder Südamerika. Dabei stehen dort Ausbrüche, an denen sich Gefahren und Überwachung besonders gut erklären lassen: Armero 1985 am Nevado del Ruiz, die Glutlawinen des Fuego 2018 und die Schlammströme, die Cotopaxi bedrohen. Am Ostrand des Pazifiks fehlen noch sieben Vulkane, so viele wie in keiner anderen Region. Sie liegen alle an derselben Art von Plattengrenze, deshalb kommen sie als nächstes Paket.

## What Changes

- **Sieben neue, vollständige Detailseiten**, nach dem Konzept und mit der Werkstatt erstellt, zwei aus der Startauswahl und fünf der 50 bekanntesten Vulkane:
  - **Cotopaxi** (`cotopaxi`): vergletscherter Schichtvulkan in Ecuador, dessen Schlammströme bis in die Täler südlich von Quito reichen können
  - **Chimborazo** (`chimborazo`): Schichtvulkan in Ecuador, dessen Gipfel der vom Erdmittelpunkt am weitesten entfernte Punkt der Erdoberfläche ist; seit rund 1.500 Jahren ruhig
  - **Nevado del Ruiz** (`ruiz-nevado-del`): vergletscherter Schichtvulkan in Kolumbien; 1985 begrub ein Schlammstrom die Stadt Armero
  - **Ojos del Salado** (`ojos-del-salado`): höchster Vulkan der Erde, an der Grenze zwischen Chile und Argentinien in der Atacama
  - **Villarrica** (`villarrica`): Schichtvulkan in Chile mit Lavasee im Gipfelkrater und Gletscher an den Flanken
  - **Fuego** (`fuego`): Schichtvulkan in Guatemala, einer der aktivsten der Erde; 2018 Glutlawinen mit vielen Toten
  - **Arenal** (`arenal`): junger Schichtvulkan in Costa Rica; ab 1968 über 40 Jahre fast ununterbrochen aktiv
- Jede Seite hat
  - eigene Texte auf Deutsch und Englisch mit belegten Quellen
  - eine Mini-Karte ihrer Region
  - einen Querschnitt aus der Vorlage ihres Typs mit eigenen Anpassungen
  - ein Kopfbild mit freier Lizenz
- Chimborazo, Nevado del Ruiz, Villarrica, Fuego und Arenal bekommen eine Kurzbeschreibung für den Kopfbereich.
- Die sieben Vulkane kommen auf die Liste der fertigen Detailseiten. Damit werden ihre Marker hervorgehoben, und ihre Vorschau-Karten bieten „Mehr erfahren“ an.
- Die Werkstatt braucht keine Erweiterung. Karten, Querschnitte und Kopfbilder entstehen mit den vorhandenen Werkzeugen.
- Nachbarvulkane wie Tungurahua, Sangay, Pichincha, Tolima, Llaima, Lanín, Acatenango, Agua, Pacaya, Poás oder Irazú sind nicht Teil des Pakets. Sie erscheinen nur als Nachbarn auf den Mini-Karten.
- Montagne Pelée und Soufrière Hills liegen am Atlantik, an den Kleinen Antillen, und gehören nicht in dieses Paket.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: „Detailseite aufrufen“ nennt die neuen Seiten. Neue Anforderung „Detailseiten Anden und Mittelamerika“ mit Szenarien je Vulkan.

## Impact

- **Inhalte:**
  - neu: `src/app/features/volcano-detail/content/{cotopaxi,chimborazo,ruiz-nevado-del,ojos-del-salado,villarrica,fuego,arenal}.ts`, dazu je eine `-map.ts` und eine `-image.ts`, und ein gemeinsames Kartenmodul für Cotopaxi und Chimborazo
  - neu: Bilder unter `public/images/volcanoes/<id>/`
  - geändert: `scripts/detail-maps.config.mjs`, `content/index.ts`, `core/volcanoes/detail-pages.ts` und `famous-volcanoes.ts` (Kurzbeschreibungen für Chimborazo, Nevado del Ruiz, Villarrica, Fuego und Arenal)
- **Werkstatt:** keine Änderung. Die bestehenden `-map.ts`-Dateien werden nicht neu erzeugt.
- **Tests:**
  - Die Inhaltsprüfung und der datengetriebene e2e-Test laufen automatisch über die neuen Seiten.
  - Das Szenario „Vulkan außerhalb der Startauswahl“ in `volcano-markers` nutzt den Villarrica. Es bleibt gültig, denn der Kurz-Steckbrief bleibt gleich; die Vorschau bietet nur zusätzlich „Mehr erfahren“ an.
  - Kein bestehender Test setzt einen der sieben Vulkane als Vulkan ohne Seite voraus. Die Beispiele in den Specs (Fuji, Ararat) bleiben gültig.
- **Größe:** Jede Seite ist ein eigener Lazy-Chunk. Das Startpaket wächst nicht.
- **Netz:** Das Kopfbild-Skript braucht beim Erstellen Zugriff auf Wikimedia Commons, die App selbst nicht.

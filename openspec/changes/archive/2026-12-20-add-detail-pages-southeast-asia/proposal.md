## Why

Neunzehn Detailseiten liegen vor, in Europa, im Nordatlantik, in Nordamerika und auf Hawaii. In Asien gibt es noch keine, obwohl dort die Ausbrüche mit den größten Folgen für Menschen und Klima liegen: Tambora 1815, Krakatau 1883 und Pinatubo 1991. Südostasien hat mit vier Vulkanen die meisten noch offenen Vulkane der Startauswahl, deshalb kommt es als nächstes Paket. Die Philippinen zeigen dazu eine Plattensituation, die die Werkstatt noch nicht zeichnen kann: zwei Subduktionszonen mit entgegengesetzter Richtung zu beiden Seiten derselben Inselgruppe.

## What Changes

- **Sieben neue, vollständige Detailseiten**, nach dem Konzept und mit der Werkstatt erstellt, vier aus der Startauswahl und drei der 50 bekanntesten Vulkane:
  - **Krakatau** (`krakatau`): Caldera in der Sundastraße, Ausbruch 1883 mit Tsunami; Anak Krakatau wächst seit 1927 in der Caldera
  - **Merapi** (`merapi`): Schichtvulkan auf Java mit wachsenden Lavadomen und Glutlawinen, einer der aktivsten Vulkane Indonesiens
  - **Tambora** (`tambora`): Schichtvulkan auf Sumbawa, größter Ausbruch seit Menschengedenken (1815), danach das „Jahr ohne Sommer“
  - **Pinatubo** (`pinatubo`): Schichtvulkan auf Luzon, Ausbruch 1991 mit messbarer Abkühlung des Weltklimas
  - **Mayon** (`mayon`): Schichtvulkan auf Luzon mit nahezu vollkommenem Kegel; einer der 50 bekanntesten Vulkane
  - **Taal** (`taal`): Caldera mit See und Vulkaninsel nahe Manila; einer der 50 bekanntesten Vulkane
  - **Agung** (`agung`): Schichtvulkan auf Bali, Ausbruch 1963; einer der 50 bekanntesten Vulkane
- Jede Seite hat
  - eigene Texte auf Deutsch und Englisch mit belegten Quellen
  - eine Mini-Karte ihrer Region
  - einen Querschnitt aus der Vorlage ihres Typs mit eigenen Anpassungen
  - ein Kopfbild mit freier Lizenz
- **Zwei kleine Erweiterungen der Werkstatt:**
  - Die Mini-Karte kann **mehrere Subduktionszonen**, jede mit eigener Richtung, zeigen. Bisher war es höchstens eine. Luzon liegt zwischen dem Manilagraben im Westen und dem Philippinengraben im Osten.
  - Der Querschnitt kann die Wasseroberfläche **anders als „Meeresspiegel“ beschriften**, etwa als Seespiegel des Taalsees. Ein See in einer Caldera ist kein Meer.
- Mayon, Taal und Agung bekommen eine Kurzbeschreibung für den Kopfbereich.
- Die sieben Vulkane kommen auf die Liste der fertigen Detailseiten. Damit werden ihre Marker hervorgehoben, und ihre Vorschau-Karten bieten „Mehr erfahren“ an.
- Nachbarvulkane wie Anak Krakatau als eigener Vulkan, Bromo, Semeru, Batur oder Rinjani sind nicht Teil des Pakets. Sie erscheinen nur als Nachbarn auf den Mini-Karten.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: „Detailseite aufrufen“ nennt die neuen Seiten. Neue Anforderung „Detailseiten Südostasien“ mit Szenarien je Vulkan.
- `detail-page-workshop`: „Kartenausschnitt für jede Region“ erlaubt mehrere Subduktionszonen. „Querschnitt-Vorlagen je Vulkantyp“ erlaubt eine eigene Beschriftung der Wasseroberfläche.

## Impact

- **Inhalte:**
  - neu: `src/app/features/volcano-detail/content/{krakatau,merapi,tambora,pinatubo,mayon,taal,agung}.ts`, dazu je eine `-map.ts` und eine `-image.ts`, und gemeinsame Kartenmodule für gemeinsame Ausschnitte
  - neu: Bilder unter `public/images/volcanoes/<id>/`
  - geändert: `scripts/detail-maps.config.mjs`, `content/index.ts`, `core/volcanoes/detail-pages.ts` und `famous-volcanoes.ts` (Kurzbeschreibungen für Mayon, Taal und Agung)
- **Werkstatt:**
  - `scripts/lib/detail-map.mjs` und `scripts/prepare-detail-maps.mjs` (mehrere Subduktionszonen)
  - `PlateMapGeo` und die Kartendarstellung der Detailseite (mehrere Subduktionszonen)
  - `cross-section-templates.ts` (Beschriftung der Wasseroberfläche)
  - alle bestehenden `-map.ts`-Dateien werden neu erzeugt; ihre Darstellung bleibt gleich
- **Tests:**
  - Die Inhaltsprüfung und der datengetriebene e2e-Test laufen automatisch über die neuen Seiten.
  - Neue Skript- und Unit-Tests für mehrere Subduktionszonen und die Beschriftung der Wasseroberfläche.
  - Kein bestehender Test setzt einen der sieben Vulkane als Vulkan ohne Seite voraus. Die Beispiele in den Specs (Fuji, Ararat) bleiben gültig.
- **Größe:** Jede Seite ist ein eigener Lazy-Chunk. Das Startpaket wächst nicht.
- **Netz:** Das Kopfbild-Skript braucht beim Erstellen Zugriff auf Wikimedia Commons, die App selbst nicht.

## Why

Dreiunddreißig der 50 bekanntesten Vulkane haben eine Detailseite, aber keiner davon liegt in Afrika. Dabei zeigt Afrika, was bisher auf keiner Seite vorkommt: einen Kontinent, der auseinanderbricht. Im Ostafrikanischen Graben und in der Afar-Senke entstehen Vulkane, weil sich Platten auf dem Festland voneinander entfernen. Zwei Vulkane der Startauswahl, Kilimandscharo und Nyiragongo, haben noch keine Seite. Deshalb kommt Afrika als nächstes Paket.

## What Changes

- **Fünf neue, vollständige Detailseiten**, nach dem Konzept und mit der Werkstatt erstellt, zwei aus der Startauswahl und drei der 50 bekanntesten Vulkane:
  - **Kilimandscharo** (`kilimanjaro`): höchster Berg Afrikas, ein Schichtvulkan aus drei Gipfeln mit schwindenden Gletschern; seit langer Zeit ruhig
  - **Nyiragongo** (`nyiragongo`): Schichtvulkan in der DR Kongo mit Lavasee im Krater; seine sehr flüssige Lava erreichte 1977, 2002 und 2021 die Umgebung von Goma
  - **Erta Ale** (`erta-ale`): Schildvulkan in der Afar-Senke Äthiopiens, über Jahrzehnte mit Lavasee, an der Stelle, wo sich Afrika und Arabien trennen
  - **Kamerunberg** (`cameroon`): größter Vulkan Westafrikas, an der Kamerun-Linie fern jeder Plattengrenze; zuletzt 1999 und 2000 aktiv
  - **Piton de la Fournaise** (`fournaise-piton-de-la`): Schildvulkan auf La Réunion über einem Hotspot, einer der aktivsten Vulkane der Erde
- Jede Seite hat
  - eigene Texte auf Deutsch und Englisch mit belegten Quellen
  - eine Mini-Karte ihrer Region
  - einen Querschnitt aus der Vorlage ihres Typs mit eigenen Anpassungen
  - ein Kopfbild mit freier Lizenz
- Erta Ale, Kamerunberg und Piton de la Fournaise bekommen eine Kurzbeschreibung für den Kopfbereich.
- Die fünf Vulkane kommen auf die Liste der fertigen Detailseiten. Damit werden ihre Marker hervorgehoben, und ihre Vorschau-Karten bieten „Mehr erfahren“ an.
- Die Werkstatt braucht keine Erweiterung. Karten, Querschnitte und Kopfbilder entstehen mit den vorhandenen Werkzeugen.
- Nachbarvulkane wie Meru, Ol Doinyo Lengai, Nyamulagira, Karisimbi, Dallol, Hayli Gubbi oder Bioko sind nicht Teil des Pakets. Sie erscheinen nur als Nachbarn auf den Mini-Karten.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: „Detailseite aufrufen“ nennt die neuen Seiten. Neue Anforderung „Detailseiten Afrika“ mit Szenarien je Vulkan.

## Impact

- **Inhalte:**
  - neu: `src/app/features/volcano-detail/content/{kilimanjaro,nyiragongo,erta-ale,cameroon,fournaise-piton-de-la}.ts`, dazu je eine `-map.ts` und eine `-image.ts`
  - neu: Bilder unter `public/images/volcanoes/<id>/`
  - geändert: `scripts/detail-maps.config.mjs`, `content/index.ts`, `core/volcanoes/detail-pages.ts` und `famous-volcanoes.ts` (Kurzbeschreibungen für Erta Ale, Kamerunberg und Piton de la Fournaise)
- **Werkstatt:** keine Änderung. Die bestehenden `-map.ts`-Dateien werden nicht neu erzeugt.
- **Tests:**
  - Die Inhaltsprüfung und der datengetriebene e2e-Test laufen automatisch über die neuen Seiten.
  - Der e2e-Test „Weiterer bekannter Vulkan“ (`e2e/volcano-display-mode.spec.ts`) nutzt den Kamerunberg als Vulkan ohne Detailseite und erwartet kein „Mehr erfahren“. Er bekommt einen anderen bekannten Vulkan ohne Seite, etwa den Elbrus.
  - Die Tests, die Kilimandscharo als Vulkan außerhalb des Holozäns führen, bleiben gültig.
- **Größe:** Jede Seite ist ein eigener Lazy-Chunk. Das Startpaket wächst nicht.
- **Netz:** Das Kopfbild-Skript braucht beim Erstellen Zugriff auf Wikimedia Commons, die App selbst nicht.

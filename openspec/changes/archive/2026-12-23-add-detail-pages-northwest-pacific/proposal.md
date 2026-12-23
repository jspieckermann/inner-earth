## Why

Achtunddreißig der 50 bekanntesten Vulkane haben eine Detailseite. Der bekannteste, der noch fehlt, ist der Fuji. Mit ihm fehlen am Nordwestrand des Pazifiks noch Sakurajima, einer der aktivsten Vulkane Japans, und die Kljutschewskaja Sopka, der höchste aktive Vulkan Eurasiens. Zwei davon stehen in der Startauswahl. Deshalb kommt der Nordwestpazifik als nächstes Paket.

Der Fuji ist zugleich in mehreren Specs und Tests das Beispiel für einen Vulkan ohne Detailseite. Diese Beispiele müssen mit diesem Paket auf einen Vulkan wechseln, der dauerhaft keine Seite bekommt.

## What Changes

- **Drei neue, vollständige Detailseiten**, nach dem Konzept und mit der Werkstatt erstellt, zwei aus der Startauswahl und eine der 50 bekanntesten Vulkane:
  - **Fuji** (`fuji`): Schichtvulkan in Japan, dort, wo drei Platten zusammentreffen; Kulturerbe und Symbol Japans; zuletzt 1707 ausgebrochen
  - **Sakurajima** (`aira`): der aktive Vulkan in der Aira-Caldera in der Bucht von Kagoshima; seit 1955 fast ständig aktiv; 1914 verband ein Lavastrom die Insel mit dem Festland
  - **Kljutschewskaja Sopka** (`klyuchevskoy`): höchster aktiver Vulkan Eurasiens auf Kamtschatka, inmitten einer Gruppe sehr aktiver Vulkane
- Jede Seite hat
  - eigene Texte auf Deutsch und Englisch mit belegten Quellen
  - eine Mini-Karte ihrer Region
  - einen Querschnitt aus der Vorlage ihres Typs mit eigenen Anpassungen
  - ein Kopfbild mit freier Lizenz
- Sakurajima bekommt eine Kurzbeschreibung für den Kopfbereich.
- Die drei Vulkane kommen auf die Liste der fertigen Detailseiten. Damit werden ihre Marker hervorgehoben, und ihre Vorschau-Karten bieten „Mehr erfahren“ an.
- **Beispiele ohne Detailseite:** Specs und Tests, die den Fuji als Vulkan ohne Seite nutzen, wechseln auf den Shasta (USA). Er gehört nicht zu den 50 bekanntesten Vulkanen und bekommt keine Seite. Szenarien zur Startauswahl ohne fertige Seite werden allgemein formuliert. Die e2e-Tests, die einen bekannten Vulkan ohne Seite brauchen, wählen ihn aus den Daten, statt einen Namen fest einzutragen.
- Die Werkstatt braucht keine Erweiterung.
- Nachbarvulkane wie Hakone, Izu-Ōshima, Kirishima, Besymjanny, Tolbatschik oder Schiwelutsch sind nicht Teil des Pakets. Sie erscheinen nur als Nachbarn auf den Mini-Karten.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: „Detailseite aufrufen“ nennt die neuen Seiten. Neue Anforderung „Detailseiten Nordwestpazifik“ mit Szenarien je Vulkan.
- `app-shell`: Das Szenario „Platzhalter Detailseite“ nutzt `/volcano/shasta` statt `/volcano/fuji`.
- `detail-page-workshop`: Das Szenario „Startauswahl ohne fertige Seite“ nennt keinen bestimmten Vulkan mehr.
- `volcano-markers`: Das Szenario „Vulkan mit Detailseite hervorgehoben“ vergleicht den Vesuv mit einem bekannten Vulkan ohne Detailseite statt mit dem Fuji.
- `volcano-preview`: Das Szenario „Startauswahl ohne fertige Seite“ nennt keinen bestimmten Vulkan mehr.

## Impact

- **Inhalte:**
  - neu: `src/app/features/volcano-detail/content/{fuji,aira,klyuchevskoy}.ts`, dazu je eine `-map.ts` und eine `-image.ts`
  - neu: Bilder unter `public/images/volcanoes/<id>/`
  - geändert: `scripts/detail-maps.config.mjs`, `content/index.ts`, `core/volcanoes/detail-pages.ts` und `famous-volcanoes.ts` (Kurzbeschreibung für Sakurajima)
- **Werkstatt:** keine Änderung. Die bestehenden `-map.ts`-Dateien werden nicht neu erzeugt.
- **Tests:**
  - Die Inhaltsprüfung und der datengetriebene e2e-Test laufen automatisch über die neuen Seiten.
  - Unit-Tests mit dem Fuji als Vulkan ohne Seite: `app.spec.ts` (Platzhalter unter `/volcano/fuji`) und `detail-pages.spec.ts` (`hasDetailPage('fuji')`) wechseln auf den Shasta. `map-support.spec.ts` wählt den Fuji nur aus und bleibt gültig.
  - e2e-Tests mit dem Fuji als Vulkan ohne Seite: `a11y.spec.ts`, `shell.spec.ts`, `detail-page-workshop.spec.ts`, `volcano-markers.spec.ts` und `volcano-preview.spec.ts`. Der Test „Weiterer bekannter Vulkan“ in `volcano-display-mode.spec.ts` (bisher Elbrus) wählt seinen Vulkan künftig aus den Daten.
  - `volcano-display-mode.spec.ts` nennt den Fuji nur als einzelnen Marker unter den 50 und bleibt gültig.
- **Größe:** Jede Seite ist ein eigener Lazy-Chunk. Das Startpaket wächst nicht.
- **Netz:** Das Kopfbild-Skript braucht beim Erstellen Zugriff auf Wikimedia Commons, die App selbst nicht.

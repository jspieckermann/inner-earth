## Why

Die Werkstatt für Detailseiten ist fertig, aber bisher hat nur Santorin eine Seite. Das erste Paket soll zeigen, dass der Ablauf trägt: Entwurf durch mr-brown, fachliche Prüfung durch mr-blue, Rechteprüfung durch mr-white. Es soll außerdem die bekanntesten Vulkane Europas auf die Karte bringen. Süditalien eignet sich als erste Region: Drei Vulkane der Startauswahl liegen dort nah beieinander, und Karte, Plattensituation und Quellen lassen sich teilen.

## What Changes

- **Vier neue, vollständige Detailseiten**, nach dem Konzept und mit der Werkstatt erstellt:
  - **Vesuv** (`vesuvius`): Schichtvulkan der Startauswahl
  - **Campi Flegrei** (`campi-flegrei`): Caldera, einer der 50 bekanntesten Vulkane
  - **Ätna** (`etna`): Schichtvulkan der Startauswahl
  - **Stromboli** (`stromboli`): Schichtvulkan der Startauswahl, Inselvulkan
- Jede Seite hat
  - eigene Texte auf Deutsch und Englisch mit belegten Quellen
  - eine Mini-Karte ihrer Region
  - einen Querschnitt aus der Vorlage ihres Typs mit eigenen Anpassungen, etwa Monte Somma beim Vesuv oder Sciara del Fuoco bei Stromboli
  - ein Kopfbild mit freier Lizenz
- Campi Flegrei bekommt eine Kurzbeschreibung für den Kopfbereich. Sie ist der einzige der vier Vulkane, der nicht zur Startauswahl gehört.
- Die vier Vulkane kommen auf die Liste der fertigen Detailseiten. Damit werden ihre Marker hervorgehoben, und ihre Vorschau-Karten bieten „Mehr erfahren“ an.
- Die Specs nennen bisher den Vesuv und die Campi Flegrei als Beispiele für „noch keine fertige Seite“. Diese Beispiele wechseln zu Vulkanen, die weiterhin keine Seite haben: Fuji und Ararat.
- Vulkano und andere Vulkane, die weder zur Startauswahl noch zu den 50 bekanntesten gehören, sind nicht Teil des Pakets. Sie folgen später.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: „Detailseite aufrufen“ nennt die neuen Seiten. Neue Anforderung „Detailseiten Süditalien“ mit Szenarien je Vulkan.
- `detail-page-workshop`: Das Szenario „Startauswahl ohne fertige Seite“ nennt den Fuji statt des Vesuv.
- `volcano-markers`: Das Szenario „Vulkan mit Detailseite hervorgehoben“ vergleicht den Vesuv mit dem Fuji.
- `volcano-preview`: In den Szenarien ohne „Mehr erfahren“ stehen jetzt Fuji und Ararat. Neues Szenario „Zur Detailseite“ für den Vesuv.
- `app-shell`: Das Szenario „Platzhalter Detailseite“ nutzt `/volcano/fuji`.

## Impact

- **Inhalte:**
  - neu: `src/app/features/volcano-detail/content/{vesuvius,campi-flegrei,etna,stromboli}.ts`, dazu je eine `-map.ts` und eine `-image.ts`
  - neu: Bilder unter `public/images/volcanoes/<id>/`
  - geändert: `scripts/detail-maps.config.mjs`, `content/index.ts`, `core/volcanoes/detail-pages.ts`, sowie `famous-volcanoes.ts` (Kurzbeschreibung Campi Flegrei)
- **Tests:**
  - Die Inhaltsprüfung läuft automatisch über die neuen Seiten.
  - e2e-Tests, die den Vesuv als Vulkan ohne Seite nutzen, wechseln zum Fuji.
- **Größe:** Jede Seite ist ein eigener Lazy-Chunk. Das Startpaket wächst nicht.
- **Netz:** Das Kopfbild-Skript braucht beim Erstellen Zugriff auf Wikimedia Commons, die App selbst nicht.

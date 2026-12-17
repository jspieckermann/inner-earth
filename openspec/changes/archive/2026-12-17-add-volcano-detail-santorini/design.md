## Context

- **Route:** `volcano/:id` lädt heute die `PlaceholderPage`, mit `headingKey: 'page.volcano'` und `showBackToMap`. Der Router läuft mit `withComponentInputBinding()`, `:id` kommt also als Input an.
- **Titel:** Die `I18nTitleStrategy` erwartet als Routentitel einen Übersetzungsschlüssel und setzt „<Bereich> · Inside Earth“ in der aktiven Sprache. Für einen Vulkannamen gibt es keinen Schlüssel.
- **Daten:** Santorin steht in `VOLCANOES` (Startauswahl im Bundle) mit Kennung, GVP-Nummer, Namen, Land, Koordinaten, Höhe, Typ, Status, letztem Ausbruch und Kurztext, jeweils zweisprachig. `volcano-format.ts` formatiert Höhe, Status und letzten Ausbruch für die Vorschau-Karte. `VolcanoSymbol` zeichnet Markerfarbe und -form.
- **Wörterbücher:** `de.ts` und `en.ts` sind flach und typisiert, rund 120 Schlüssel. Sie sind für Bedienelemente gedacht, nicht für lange redaktionelle Texte.
- **Zustand der Karte:** `MapStateService` hält Ansicht, Modus und Ebenen für die Sitzung. Er bleibt beim Seitenwechsel erhalten.

## Goals / Non-Goals

**Goals:**
- Ein Aufbau, den die übrigen 24 Seiten nur noch mit Inhalt füllen müssen: eine Inhaltsdatei pro Vulkan, kein Code pro Vulkan.
- Der Inhalt eines Vulkans wird erst beim Öffnen seiner Seite geladen und landet nicht im Start-Bundle.

**Non-Goals:**
- Kein CMS und kein Markdown-Parser. Inhalte sind typisierte TypeScript-Dateien.
- Keine neue Kartenbibliothek für die Mini-Karte. MapLibre bleibt der Weltkarte vorbehalten.

## Decisions

### 1. Inhalt als typisierte Datei pro Vulkan, geladen über eine Registry
- **Was:** `features/volcano-detail/content/santorini.ts` exportiert ein `VolcanoDetailContent`.
  - Alle Texte sind `Localized`.
  - Felder:
    - Kopfbild (Datei, Alternativtext, Nachweis)
    - Plattensituation
    - Stichpunkte für „30 Sekunden“
    - Entstehung (Absätze und Mini-Karte)
    - Aufbau (Querschnitt und Teile)
    - Zeitleiste
    - Story
    - Abschnitte Mensch, Heute (mit Stand-Datum und Link), Besuchen
    - Fakten für „Wusstest du?“
    - Wissens-Brücken
    - ähnliche Vulkane (Kennungen und Satz)
    - Quellen
    - zuletzt geprüft
- **Registry:** `DETAIL_CONTENT: Record<string, () => Promise<VolcanoDetailContent>>` in `features/volcano-detail/content/index.ts` hält dynamische Importe. Nur die Registry kennt die Kennungen. Ob eine Seite „fertig“ ist, heißt: Ein Eintrag in der Registry existiert.
- **Stammdaten** (Name, Land, Höhe, Typ, Status, letzter Ausbruch, Koordinaten, Kurztext) bleiben in `VOLCANOES` und werden nicht dupliziert. Die Seite liest sie über die Kennung.
- **Alternative:** Texte in `de.ts`/`en.ts`. Verworfen: Die Wörterbücher würden mit jedem Vulkan um Hunderte Schlüssel wachsen und gehörten ins Start-Bundle.
- **Alternative:** Markdown- oder JSON-Dateien in `public/`. Verworfen: Es gäbe keine Typprüfung der Struktur, und der Querschnitt braucht ohnehin strukturierte Daten.

### 2. Route lädt die Seite, die Seite entscheidet zwischen Detail und Platzhalter
- **Was:** `volcano/:id` lädt `VolcanoDetailPage` statt `PlaceholderPage`.
  - Die Seite lädt per `resource()` mit `id` als Parameter den Inhalt aus der Registry.
  - Gibt es keinen Eintrag, rendert sie `PlaceholderPage` mit `headingKey: 'page.volcano'` und `showBackToMap: true`. Das Verhalten für alle anderen Vulkane bleibt damit gleich, und die bestehenden Tests bleiben gültig.
  - Während des Ladens zeigt die Seite nur den Kopfbereich aus den Stammdaten. Das dauert praktisch nie lange, weil der Chunk lokal ist.
- **Alternative:** Ein `canMatch`-Guard mit zwei Routen. Verworfen: Der Guard bräuchte die Registry, und die Seite trotzdem. Eine Komponente ist einfacher.

### 3. Titel: Seite meldet einen Namen an die Titel-Strategie
- **Was:** Ein kleiner `PageNameService` (`core/`) hält ein Signal `name` vom Typ `Localized | undefined`. Die `I18nTitleStrategy` liest es. So braucht die Seite keinen Zugriff auf die Strategie selbst.
  - Die Detailseite setzt den Namen beim Laden des Vulkans und löscht ihn beim Zerstören (`DestroyRef`).
  - Ist er gesetzt, nutzt die Strategie ihn in der aktiven Sprache statt des Routenschlüssels.
  - Der Sprachwechsel funktioniert dann automatisch über den vorhandenen `effect`.
- **Alternative:** Ein `ResolveFn<string>` als Routentitel. Verworfen: Er liefert einen festen String und folgt dem Sprachwechsel nicht.

### 4. Seitenaufbau aus kleinen Abschnittskomponenten
- **Seite:** `VolcanoDetailPage` setzt die Abschnitte in fester Reihenfolge zusammen.
- **Abschnittskomponenten:** Jeder Abschnitt mit eigener Logik ist eine eigene Komponente mit Inline-Template:
  - `DetailHeader`
  - `DetailProfile`
  - `PlateMiniMap`
  - `CrossSection`
  - `EruptionTimeline`
  - `KnowledgeBridge`
  - `DetailSources`
- **Reine Textabschnitte:** Mensch, Besuchen und Wusstest du nutzen eine gemeinsame `DetailCards`-Komponente (Einträge mit Titel und Text in einem Raster, ohne Kartenrahmen). Story und Absätze stehen direkt in der Seite.
- **Kompaktes Layout:** Jeder Abschnitt ist durch eine feine Linie getrennt; auf breiten Bildschirmen steht die Überschrift links neben dem Inhalt, auf schmalen darüber. Hintergrundflächen gibt es nur noch für die Wissens-Brücken. Das Kopfbild füllt einen Rahmen fester Höhe (`NgOptimizedImage` im `fill`-Modus), damit es die Seite nicht dominiert.
- **Quellen:** ein natives `<details>`-Element, dessen `<summary>` die Abschnittsüberschrift trägt; zu Beginn zugeklappt.
- **Die Abschnittsliste** mit ID, Schlüssel der Überschrift und Reihenfolge ist eine Konstante (`DETAIL_SECTIONS`). Die Seite liest daraus.
- **Steckbrief:** Er nutzt `formatElevation`, `formatLastEruption`, `STATUS_KEYS`/`STATUS_HINT_KEYS` und `VolcanoSymbol`. Dafür wandert `VolcanoSymbol` von `features/map` nach `shared/`.
- **Neue Formatierer** in `volcano-format.ts`:
  - `formatCoordinates(coords, sprache)`, z. B. „36,40° N, 25,40° O“
  - `formatDate(isoDate, sprache)`, z. B. „17. Dezember 2026“
  - `formatHistoricYear(jahr, ungefähr, sprache)`, z. B. „um 1600 v. Chr.“ bzw. „c. 1600 BCE“

### 5. Keine Inhaltsübersicht
- **Was:** Die Seite hat keine Inhaltsübersicht. Durch die kompakte Darstellung ist sie kurz genug, um sie zu überfliegen.

### 6. Illustrationen als eigene Inline-SVGs
- **Mini-Karte Ägäis:** Ein SVG aus echten Geodaten, die ein Skript (`scripts/prepare-detail-maps.mjs`) aus den Daten der Weltkarte vorbereitet:
  - Küsten aus `land.geojson` (Natural Earth), auf den Ausschnitt zugeschnitten und vereinfacht
  - der Hellenische Graben aus `plates.json` (PB2002) mit Zacken auf der Seite der oberen Platte, wie in geologischen Karten; übrige Plattengrenzen gestrichelt
  - die Vulkane des Bogens an ihren GVP-Positionen, Santorin hervorgehoben
  - Gradnetz, Maßstab, Nordpfeil und ein Pfeil für die Plattenbewegung; eine Legende unter der Karte erklärt die Symbole
  - `role="img"` mit `aria-labelledby` auf die sichtbare Bildunterschrift, die die Aussage wiedergibt
- **Querschnitt:** Ein SVG mit benannten Pfaden je Teil.
  - Die Auswahl läuft über eine Liste echter `<button>` mit `aria-pressed` neben dem Bild, nicht über Klickflächen im SVG. Das ist robust für Tastatur und Screenreader.
  - Zusätzlich sind die Pfade per Zeiger anklickbar.
  - Hervorhebung: gestrichelter heller Umriss und invertierte Nummer, nicht nur Farbe.
  - Gestaltung: Gelände als durchgehendes Profil; jeder Teil hat ein Material (Magma, Wasser, Gesteinsschichten, Lava), das die Komponente einheitlich zeichnet: Schichtmuster in den Calderawänden, Wasser mit Tiefenverlauf, glühende Magmakammer, Förderschlot. Ein Hinweis nennt die Überhöhung.
  - Die Erklärung steht in einem `aria-live="polite"`-Bereich.
- **Alternative:** Ein Ausschnitt der MapLibre-Karte als Mini-Karte. Verworfen: Das ist schwer, die Karte ist interaktiv, wo sie es nicht sein soll, und die Plattenpfeile ließen sich nur schwer zeichnen.
- **Alternative:** Von Hand vereinfachte Küstenlinien. Verworfen: Sie wirkten unprofessionell.

### 7. Kopfbild: gemeinfreies NASA-Foto, vorbereitet in zwei Größen
- **Quelle:** Ein Astronauten- oder Satellitenfoto von Santorin (z. B. NASA Earth Observatory oder ISS-Fotos über NASA). Werke der NASA sind in den USA gemeinfrei. Der Nachweis nennt sie trotzdem.
- **Formate:** Das Bild liegt als WebP in 800 und 1600 px Breite unter `public/images/volcanoes/santorini/` und wird mit `NgOptimizedImage` (`ngSrcset`, `priority`) eingebunden. Das Bild steht im sichtbaren Bereich (LCP).
- **Prüfung:** mr-white prüft Herkunft und Lizenz, bevor das Bild eingecheckt wird. Ist kein geeignetes gemeinfreies Bild zu finden, ist der Ersatz ein Bild von Wikimedia Commons unter CC BY bzw. CC BY-SA mit vollständigem Nachweis.

### 8. Inhalte: Erstellung und Prüfung
- Claude schreibt die Texte auf Deutsch und Englisch in einfacher Sprache, belegt mit den Quellen im Abschnitt „Quellen“:
  - GVP
  - eine Übersicht zur minoischen Eruption
  - ISMOSAV bzw. Institute for the Study and Monitoring of the Santorini Volcano für „Heute“
  - ein offizielles Reise- bzw. Sicherheitsangebot für „Besuchen“
- mr-blue prüft alle Fachaussagen. Strittige Zahlen, etwa die Datierung der minoischen Eruption (Radiokarbon um 1600 v. Chr. gegenüber archäologisch jünger), formuliert der Text ausdrücklich als ungefähr bzw. umstritten.
- Ein Unit-Test prüft die Struktur jeder Inhaltsdatei gegen die Spec, damit künftige Vulkane dieselben Regeln einhalten:
  - beide Sprachen gefüllt
  - 3–5 Stichpunkte und 2–3 Fakten
  - mindestens 2 Wissens-Brücken
  - die Zeitleiste ist sortiert, und ihr letzter Eintrag passt zu `lastEruption`
  - mindestens eine Quelle und ein Bildnachweis

## Risks / Trade-offs

- [Lange Texte in TypeScript sind für Redakteure unbequem] → Akzeptiert. Das passt, solange Claude die Inhalte pflegt. Ein späterer Wechsel auf Markdown betrifft nur die Inhaltsdateien und die Registry.
- [Fachliche Fehler in redaktionellen Texten] → mr-blue prüft sie, die Quellen stehen auf der Seite, und „zuletzt geprüft“ wird gepflegt.
- [Der Abschnitt „Heute“ veraltet (seismische Krise 2025)] → Das Stand-Datum ist sichtbar, und der Text verweist auf die Behörden für aktuelle Warnungen. Er gibt keine Sicherheitsaussagen ohne Datum.
- [Bildrechte] → Vorrang für gemeinfreie Bilder, mr-white prüft sie, und der Nachweis steht auf der Seite.
- [`VolcanoSymbol` umziehen ändert Importe in `features/map`] → Das ist ein reiner Umzug ohne Verhaltensänderung. Die bestehenden Tests sichern ihn ab.

## Migration Plan

- Kein Datenumbau.
- Für Rollback genügt es, den Registry-Eintrag zu entfernen. Dann zeigt `/volcano/santorini` wieder den Platzhalter.

## Open Questions

- Die genaue Wahl des Kopfbilds fällt in der Umsetzung, nach der Prüfung durch mr-white.

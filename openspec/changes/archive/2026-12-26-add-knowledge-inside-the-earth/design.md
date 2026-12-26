## Context

Motivation: siehe proposal.md. Für den Ansatz wichtig:

- **Route:** `knowledge` lädt die `PlaceholderPage`. Der Router läuft mit `withComponentInputBinding()`. Der Navigationseintrag bleibt auf Unterseiten von `/knowledge` aktiv, weil `routerLinkActive` nicht exakt vergleicht.
- **Detailseite als Vorbild:** typisierte Inhaltsdateien mit `Localized`-Texten, eine Registry mit dynamischen Importen, `PageNameService` für den Browsertitel und ein Strukturtest über alle Inhalte.
- **Wiederverwendbares:**
  - `DetailSources` ist fachlich neutral, liegt aber in `features/volcano-detail/`.
  - `CrossSectionView` enthält die passende Bedienung (Schalterreihe, `aria-pressed`, `aria-live`), ist zeichnerisch aber fest auf Gelände, Himmel und Vulkanmaterialien zugeschnitten.
  - `KnowledgeBridge` verlinkt bereits, sobald `articlePath` gesetzt ist. Bisher setzt ihn kein Inhalt.
- **Scrollen:** Nicht das Fenster scrollt, sondern `<main>` in `app.ts`. Die Scrollfunktion des Routers greift dort nicht, und `focusMain()` nutzt `preventScroll`. Bisher fiel das kaum auf, weil lange Seiten fast nur von der Karte aus geöffnet werden.

## Goals / Non-Goals

**Goals:**
- Kapitel 2–7 sollen nur Inhalt und eigene Grafiken brauchen, keinen neuen Seitencode.
- Inhalte und Grafiken eines Kapitels liegen in eigenen Lazy-Chunks, nicht im Start-Bundle.

**Non-Goals:**
- Kein Datenmodell für das Glossar. Es entsteht mit dem Glossar selbst.
- Keine Sprungmarken in Kapitel. Die Kartenebenen verlinken weiter auf `/knowledge#…` und landen auf der Übersicht, bis Kapitel 2 vorliegt.
- Kein allgemeines Grafik-Framework. Jede Grafik ist eine eigene kleine Komponente.

## Decisions

### 1. Kapitelliste getrennt vom Kapitelinhalt
- **Was:** `features/knowledge/chapters.ts` enthält `KNOWLEDGE_CHAPTERS`: die acht Einträge mit Titel, Kurzsatz und, nur bei fertigen Kapiteln, `slug`, Lesezeit und `load` (dynamischer Import). Die Übersicht liest nur diese Liste. „Fertig“ heißt: `load` ist vorhanden. Eine zweite Liste gibt es nicht.
- **Alternative:** Titel in `de.ts`/`en.ts`. Verworfen: Redaktionelle Texte liegen auch bei den Detailseiten außerhalb der Wörterbücher. Dorthin kommen nur feste Beschriftungen („Das Wichtigste“, „folgt“ …).

### 2. Kapitelinhalt als typisierte Datei
- **Was:** `content/inside-the-earth.ts` exportiert ein `KnowledgeChapterContent`:
  - Kopfbild
  - Einleitungssatz
  - 3–5 Stichpunkte
  - Abschnitte mit ID, Überschrift, Absätzen, `graphic` und Vertiefung
  - Beispielvulkane (Kennung und Satz)
  - Quellen
  - zuletzt geprüft
- `graphic` ist eine Kennung aus einer Union (`'earth-layers' | 'earth-heat' | 'magma-lava'`). Die Seite wählt die Komponente per `@switch`. Bleibt der Chunk mit weiteren Kapiteln nicht klein, lässt sich das je Grafik auf `@defer` umstellen.
- **Alternative:** Ein Kapitel als eigene Komponente mit frei geschriebenem Template. Verworfen: Aufbau, Barrierefreiheit und Strukturtest müssten je Kapitel neu abgesichert werden.

### 3. Seiten und Routen
- `knowledge` → `KnowledgeOverviewPage`, `knowledge/:chapter` → `KnowledgeChapterPage`. Der Routentitel ist bei beiden `nav.knowledge`; das Kapitel meldet seinen Titel über den `PageNameService` und löscht ihn beim Verlassen, wie die Detailseite.
- Unbekanntes Kapitel: Ein `canMatch` auf der Kapitelroute prüft den `slug` gegen `KNOWLEDGE_CHAPTERS`. Passt er nicht, greift eine `**`-Route mit der `NotFoundPage` und dem Titel `page.notFound`. Damit die Kapitelliste nicht ins Start-Bundle gerät, liegen beide Routen in einer Lazy-Datei `knowledge.routes.ts` (`loadChildren`), die mit dieser `**`-Route endet.
- Ladefehler: `resource()` meldet den Fehler, die Seite zeigt Titel, Hinweis und Link zur Übersicht.

### 4. Gemeinsame Bausteine nach `shared/`
- `DetailSources` und der Typ `DetailSource` ziehen nach `shared/` um. Verhalten und Selektor bleiben gleich.
- Aus `CrossSectionView` wird die Bedienung als `PartPicker` herausgelöst: Schalterreihe mit Nummern, `model()` für die gewählte ID, `aria-live`-Erklärung. Querschnitt und Erdschnitt nutzen ihn gemeinsam.
- Der `detailImageLoader` zieht mit nach `shared/`, weil das Kopfbild des Kapitels dieselben zwei Größen nutzt.
- **Alternative:** `CrossSectionView` um Materialien für die Erde erweitern. Verworfen: Himmel, Gelände und Zeichenreihenfolge passen nicht, die Komponente bekäme zwei Betriebsarten.

### 5. Drei eigene Grafiken: gerendertes Bild, darüber SVG
- **Bildteil:** realistische, detaillierte Renderings als WebP. `scripts/render-knowledge-images.mjs` erzeugt sie aus GLSL-Szenen (`scripts/lib/knowledge-scenes.mjs`), die Erdoberfläche stammt von der NASA (Blue Marble, gemeinfrei). Beschriftungen, Nummern und Klickflächen liegen als SVG in denselben Koordinaten darüber und bleiben so übersetzbar und bedienbar.
- **Alternative:** flache SVG-Zeichnungen. Verworfen: Sie wirkten zu einfach.
- **`EarthLayersGraphic`:** Kugel mit ausgeschnittenem Keil. Mantel und Kerne sind im Radius maßstäblich, die Kruste ist überhöht, mit sichtbarem Hinweis. Auswahl über `PartPicker` und Klick ins Bild; Hervorhebung durch gestrichelten Umriss und invertierte Nummer wie im Querschnitt.
- **`EarthHeatGraphic`:** die zwei Wärmequellen nebeneinander, ohne Prozentzahlen im Bild, weil die Anteile unsicher sind.
- **`MagmaLavaGraphic`:** Schnitt mit Aufschmelzzone, Magmakammer, Schlot und Lavastrom; eine Linie markiert die Oberfläche als Grenze zwischen „Magma“ und „Lava“.
- Alle drei sind statisch, haben eine Textalternative und Beschriftungen, die bei 375 px Breite noch mindestens etwa 11 px groß erscheinen.

- **Kleine Bilder der Übersicht:** acht Bilder unter `public/images/knowledge/thumbs/`, gewählt über die Kennung des Eintrags in `ChapterThumb`: für Kapitel 1 und 2 eigene Renderings, sonst gemeinfreie Fotos von USGS und NASA. Sie haben einen leeren Alternativtext, weil Titel und Kurzsatz alles sagen. Der Bildnachweis steht unter der Liste. Geprüfte Alternativen für die Übersicht (Vulkan als Landkarte, Lavastrom, Bildkarten zum Blättern) sind verworfen; die nummerierte Liste bleibt.

### 6. Richtwerte für den Inhalt
Ausgangspunkt für den Text; mr-blue prüft sie gegen die Quellen. Alle Werte erscheinen gerundet mit „etwa“ oder „rund“.

| Schale | Tiefe / Dicke | Temperatur | Zustand |
|---|---|---|---|
| Kruste | unter Ozeanen 5–10 km, unter Kontinenten meist 30–50 km | außen kühl, unten einige Hundert °C | fest |
| Mantel | bis 2.900 km Tiefe | nach unten zunehmend, bis über 3.000 °C | überwiegend fest, fließt extrem langsam |
| Äußerer Kern | 2.900 bis 5.150 km | rund 4.000–5.000 °C | flüssig |
| Innerer Kern | 5.150 km bis zum Mittelpunkt bei 6.370 km | über 5.000 °C | fest, wegen des hohen Drucks |

- **Vertiefungen:** Schalenbau: woher wir das wissen (Erdbebenwellen) und warum die Erde am Äquator dicker ist. Hitze: Anteile der Quellen und ihre Unsicherheit. Magma: Warum festes Gestein schmilzt (Druckentlastung, Wasser).
- **Beispielvulkane:** Chimborazo (Gipfel am weitesten vom Erdmittelpunkt entfernt), Kīlauea (Lavaströme), Erta Ale (Lavasee).
- **Quellen:** bevorzugt USGS und vergleichbare Fachstellen.

### 7. Kopfbild
Ein Foto glühender Lava, vorrangig gemeinfrei vom USGS. `scripts/prepare-detail-image.mjs` prüft Lizenz und Format bereits, schreibt aber in feste Vulkan-Ordner; mit `--out` entstehen die Dateien im Zwischenordner und werden dann nach `public/images/knowledge/inside-the-earth/` übernommen. Das Skript bleibt unverändert. mr-white prüft, bevor das Bild eingecheckt wird.

### 8. Scrollposition beim Seitenwechsel
- **Was:** `App` setzt nach `NavigationEnd` die Scrollposition von `<main>` auf 0, wenn sich der Pfad ohne Fragment geändert hat und die Navigation nicht von „Zurück“/„Vor“ im Browser stammt.
- **Alternative:** `withInMemoryScrolling`. Verworfen: Es bewegt das Fenster, nicht `<main>`.

### 9. Strukturtest für Kapitel
Ein Unit-Test prüft jedes fertige Kapitel:
- beide Sprachen gefüllt, 3–5 Stichpunkte
- jeder Abschnitt mit Absatz, Grafik und Vertiefung
- mindestens zwei Beispielvulkane, alle in `DETAIL_PAGE_IDS`
- Quellen mit Link, Bild mit Lizenz
- höchstens 900 Wörter Grundtext je Sprache (5 Minuten bei etwa 180 Wörtern pro Minute)

Er prüft außerdem, dass jeder `articlePath` einer Wissens-Brücke auf ein fertiges Kapitel zeigt.

## Risks / Trade-offs

- [Umbau von `CrossSectionView` trifft alle 50 Detailseiten] → Reine Auslagerung ohne Verhaltensänderung, als eigener Schritt vor der neuen Funktion. Die bestehenden Unit- und e2e-Tests müssen dafür unverändert grün bleiben.
- [Vereinfachung führt zu Fehlern, etwa „flüssiger Mantel“] → Die Spec verlangt die Richtigstellung, mr-blue prüft.
- [Eine Übersicht mit sieben Einträgen „folgt“ wirkt leer] → Kurzsatz und kleines Bild je Eintrag zeigen, was kommt. Kapitel 1 ist deutlich hervorgehoben.
- [Zurücksetzen der Scrollposition überrascht bei „Zurück“ im Browser] → „Zurück“ und „Vor“ sind ausgenommen. Eine genaue Wiederherstellung der Position gibt es dort nicht.

## Migration Plan

Kein Datenumbau. Für einen Rollback zeigt die Route `knowledge` wieder auf die `PlaceholderPage`, und der `articlePath` am Chimborazo entfällt.

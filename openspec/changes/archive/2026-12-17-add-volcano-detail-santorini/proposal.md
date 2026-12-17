## Why

Die Vorschau-Karte verspricht bei 25 Vulkanen „Mehr erfahren“, führt aber nur auf eine Platzhalterseite. Die Detailseite ist das Herzstück der Nutzerreise („Erst staunen, dann verstehen“). Wir bauen sie zuerst an **einem** Vulkan vollständig, an Santorin. So lassen sich Aufbau, Tonfall, Bilder und Quellenangaben an einem echten Beispiel prüfen, bevor die übrigen 24 Seiten folgen. Santorin eignet sich gut: Die Caldera ist anschaulich, die minoische Eruption ist eine starke Geschichte, und die Insel ist ein beliebtes Reiseziel.

## What Changes

- **Detailseite für Santorin unter `/volcano/santorini`** mit dem festen Aufbau aus dem Konzept „Vulkan-Detailseiten“. Ihre Abschnitte:
  1. **Kopfbereich** mit großem Bild, Name, Land und Kurzbeschreibung
  2. **Steckbrief**
  3. **Das Wichtigste in 30 Sekunden**
  4. **Entstehung** mit einer Mini-Karte der Plattensituation
  5. **Aufbau** mit beschriftetem Querschnitt
  6. **Ausbruchsgeschichte** als Zeitleiste
  7. **Berühmter Ausbruch** (die minoische Eruption)
  8. **Vulkan & Mensch**
  9. **Heute**
  10. **Besuchen**
  11. **Wusstest du?**
  12. **Quellen** mit Datum „zuletzt geprüft“, zum Aufklappen und zu Beginn zugeklappt
- **Wissens-Brücken:** Kästen, die das Allgemeine am Beispiel Santorin zeigen, etwa „Was ist eine Caldera?“. Solange der Bereich Vulkanwissen ein Platzhalter ist, nennen sie das Thema ohne Link.
- **Kompakte Darstellung:** kleine Überschriften, Abschnitte nur durch feine Linien getrennt, kaum Kästen. Eine Inhaltsübersicht und den Abschnitt „Vergleichen & Weiterentdecken“ des Konzepts gibt es nicht; beide sind auch aus dem Konzept entfernt.
- **Alle Texte auf Deutsch und Englisch**, in einfacher Sprache für Laien ab etwa 12 Jahren. mr-blue prüft die Fachaussagen.
- **Bilder:**
  - Das Kopfbild ist ein gemeinfreies Satelliten- bzw. Astronautenfoto der NASA mit Bildnachweis.
  - Die Mini-Karte beruht auf echten Geodaten (Natural Earth, Plattengrenzen PB2002, Vulkanpositionen GVP). Der Querschnitt ist eine eigene Illustration.
  - mr-white prüft die Rechte.
- Der Browser-Tab zeigt den Vulkannamen („Santorin · Inside Earth“).
- Alle anderen Vulkane mit `hasDetailPage` behalten vorerst die Platzhalterseite.

**Nicht Teil dieser Änderung:**
- Detailseiten der übrigen 24 Vulkane der Startauswahl.
- Live-Daten zu Aktivität oder Warnstufen. Der Abschnitt „Heute“ ist redaktioneller Text mit Stand-Datum und Link zur zuständigen Überwachungsstelle.
- Entdeckerpass-Stempel und der Vergleich „Vergleiche mit …“ (Phase 3).
- Videos.
- Links in Wissens-Brücken, solange es die Wissensartikel nicht gibt.

## Capabilities

### New Capabilities
- `volcano-detail-page`: Der feste Aufbau einer Vulkan-Detailseite mit ihren 12 Abschnitten, dazu Wissens-Brücken, Bilder mit Nachweis, Quellen und Barrierefreiheit. Außerdem die erste vollständige Seite, Santorin.

### Modified Capabilities
- `app-shell`: Für Vulkane mit fertiger Detailseite zeigt `/volcano/<kennung>` die Detailseite statt des Platzhalters, und der Browser-Titel nennt den Vulkan. Die axe-Prüfung umfasst die Detailseite Santorin.

## Impact

- **Code:**
  - neuer Bereich `src/app/features/volcano-detail/`: Seite, Abschnittskomponenten, Inhalt Santorin als typisierte Datei
  - Route `volcano/:id` in `app.routes.ts`
  - Titel-Strategie: Titel aus dem Vulkannamen
  - Wörterbücher `de.ts`/`en.ts` für die festen Beschriftungen der Seite
- **Assets:**
  - Kopfbild unter `public/images/volcanoes/santorini/`
  - Illustrationen als SVG im Code
- **Tests:**
  - Unit-Tests für Seite und Abschnitte
  - e2e-Tests für den Aufruf aus der Vorschau, die Sprungmarken, den Sprachwechsel und axe
- **Konzept:** In `concepts/02-vulkan-detailseiten.md` fehlt Santorin in der Vorschlagstabelle der Startauswahl, obwohl es zur Startauswahl gehört. Die Tabelle wird ergänzt.

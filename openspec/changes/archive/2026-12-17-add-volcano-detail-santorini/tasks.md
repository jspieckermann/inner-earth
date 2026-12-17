## 1. Grundlagen

- [x] 1.1 Neue Formatierer in `volcano-format.ts`: `formatCoordinates`, `formatDate` und `formatHistoricYear` (mit „um“/„c.“ und „v. Chr.“/„BCE“). Verifizieren: Unit-Tests für beide Sprachen, Nord/Süd, Ost/West bzw. O/E, ungefähre und genaue Jahre.
- [x] 1.2 `VolcanoSymbol` von `features/map` nach `shared/` verschieben und die Importe anpassen. Verifizieren: Die bestehenden Unit-Tests der Karte laufen unverändert grün.
- [x] 1.3 `PageNameService` mit dem Signal `name` (`Localized | undefined`) anlegen und in der `I18nTitleStrategy` auswerten. Ist es gesetzt, hat es Vorrang vor dem Routenschlüssel. Verifizieren: Unit-Test für Titel mit Name, Sprachwechsel und Zurücksetzen.

## 2. Inhaltsmodell

- [x] 2.1 Typ `VolcanoDetailContent`, Konstante `DETAIL_SECTIONS` (ID, Überschriftenschlüssel, Reihenfolge) und Registry `DETAIL_CONTENT` in `features/volcano-detail/content/`. Dazu die Wörterbuchschlüssel de/en für alle festen Beschriftungen, unter anderem:
  - Abschnittsüberschriften
  - „Auf dieser Seite“
  - „Mehr verstehen“
  - „zuletzt geprüft“
  - „Stand“
  - Steckbrief-Beschriftungen
  - „Zurück zur Weltkarte“
  - Hinweis auf Warnungen der Behörden

  Verifizieren: `ng build` ohne Typfehler. Der Test der Wörterbücher (gleiche Schlüssel in de und en) ist grün.
- [x] 2.2 Strukturtest für jede Inhaltsdatei nach design.md, Entscheidung 8. Er prüft:
  - beide Sprachen gefüllt
  - 3–5 Stichpunkte, 2–3 Fakten, ≥ 2 Wissens-Brücken
  - Zeitleiste sortiert, letzter Eintrag gleich `lastEruption` aus `VOLCANOES`
  - Querschnitt-Teile vorhanden
  - Quellen und Bildnachweis vorhanden
  - ähnliche Vulkane mit gültigen Kennungen

  Verifizieren: Der Test läuft über alle Einträge der Registry, und ein absichtlich kaputtes Testobjekt schlägt fehl.

## 3. Inhalt Santorin

- [x] 3.1 Texte für Santorin auf Deutsch und Englisch in `content/santorini.ts` schreiben, in einfacher Sprache und mit Quellen. Dazu gehören:
  - Plattensituation
  - 30 Sekunden
  - Entstehung
  - Teile des Querschnitts
  - Zeitleiste
  - minoische Eruption als Story
  - Vulkan & Mensch
  - Heute (mit Stand-Datum und Link zur Überwachungsstelle)
  - Besuchen
  - Wusstest du?
  - zwei oder mehr Wissens-Brücken (darunter „Caldera“ → Vulkantypen)
  - ähnliche Vulkane
  - Quellen
  - zuletzt geprüft

  Verifizieren: Der Strukturtest aus 2.2 ist grün.
- [x] 3.2 mr-blue prüft alle Fachaussagen der Inhaltsdatei. Verifizieren: Der Bericht liegt vor, die Befunde sind eingearbeitet, und strittige Angaben sind im Text als ungefähr oder umstritten formuliert.
- [x] 3.3 Kopfbild auswählen. Vorrang hat ein gemeinfreies NASA-Foto, sonst Wikimedia Commons CC BY/BY-SA. Das Bild als WebP in 800 und 1600 px unter `public/images/volcanoes/santorini/` ablegen, mit Alternativtext und Nachweis im Inhalt. mr-white prüft Herkunft und Lizenz, bevor das Bild eingecheckt wird. Verifizieren: Der Bericht von mr-white bewertet das Bild als unkritisch, und der Nachweis im Inhalt nennt Urheber, Quelle und Lizenz.

## 4. Abschnittskomponenten

- [x] 4.1 `DetailHeader` (Bild über `NgOptimizedImage` mit `priority`, Nachweis, Name als `h1`, Land, Kurzbeschreibung) und `DetailProfile` (Werte und Formate wie in der Vorschau-Karte, Status mit `VolcanoSymbol`, Koordinaten, Plattensituation). Verifizieren: Unit-Tests für den Inhalt in de/en und für den Status als Text plus Symbol.
- [x] 4.2 `DetailToc`: Links zu allen Abschnitten aus `DETAIL_SECTIONS`. Ein Sprung fokussiert die Überschrift, ohne Glättung bei „Bewegung reduzieren“. Verifizieren: Unit-Tests für die vollständige Linkliste, den Fokus nach dem Auslösen und `behavior` je nach Einstellung.
- [x] 4.3 `PlateMiniMap`: Inline-SVG der Ägäis mit Plattengrenze, Bewegungspfeil, Santorin, Beschriftungen aus dem Inhalt und `role="img"` mit Bildunterschrift. Verifizieren: Unit-Test für den zugänglichen Namen und die Beschriftungen in de/en.
- [x] 4.4 `CrossSection`: SVG-Querschnitt mit Teilen, Auswahl über Buttons (`aria-pressed`) und Klick auf die Pfade, Hervorhebung nicht nur über Farbe, Erklärung in einem `aria-live`-Bereich, der erste Teil vorgewählt. Verifizieren: Unit-Tests für die Vorauswahl, die Auswahl per Button und per Pfad und die angezeigte Erklärung.
- [x] 4.5 `EruptionTimeline` (Liste, chronologisch, Jahre über `formatHistoricYear`), `KnowledgeBridge` (Kasten „Mehr verstehen“ mit Thema, ohne Link), `DetailCards` (Textkarten für Mensch, Besuchen und Wusstest du; Absätze stehen direkt in der Seite) und `DetailSources` (Quellen, Bildnachweise, externe Links mit Kennzeichnung und neuem Tab, „zuletzt geprüft“). Verifizieren: Unit-Tests je Komponente in de/en.

## 5. Seite und Route

- [x] 5.1 `VolcanoDetailPage`:
  - lädt den Inhalt per `resource()` über die Registry
  - setzt die Abschnitte in der Reihenfolge von `DETAIL_SECTIONS` zusammen
  - bietet oben und unter „Weiterentdecken“ einen Link zurück zur Weltkarte
  - verlinkt ähnliche Vulkane nur bei fertiger Seite
  - zeigt ohne Registry-Eintrag die `PlaceholderPage`
  - setzt und löscht den Seitennamen im `PageNameService`

  Die Route `volcano/:id` lädt die Seite. Verifizieren: Unit-Tests für Santorin (alle Überschriften in Reihenfolge, genau ein `h1`, Titel), für den Platzhalter bei `vesuvius` und für das Löschen des Titels beim Verlassen.
- [x] 5.2 Layout prüfen: Im Browser bei 375, 768 und 1280 px Breite gibt es kein waagrechtes Scrollen, das Bild hat volle Breite auf dem Smartphone, und die Überschriften sind lückenlos. Verifizieren: Screenshots, und die axe-Prüfung im Browser meldet keine Verstöße.

## 6. Dokumentation und Abschluss

- [x] 6.1 Konzept: In `concepts/02-vulkan-detailseiten.md` Santorin in der Vorschlagstabelle ergänzen und die offene Frage zu Live-Daten mit der Entscheidung beantworten: Text mit Stand-Datum und Verweis auf die Überwachungsstelle. Verifizieren: Das Konzept nennt keine Technik.
- [x] 6.2 Gesamtprüfung:
  - `npm test` mit Zeilenabdeckung ≥ 85 %, `npm run lint` und `npm run build`
  - danach schreibt mr-orange die e2e-Tests und führt sie aus: Aufruf aus der Vorschau, Sprungmarken, Sprachwechsel mit Titel, Rückkehr zur Karte mit erhaltenem Modus und axe auf drei Geräten
  - abschließend prüft mr-pink den Code

  Verifizieren: Alles ist grün, und der Santorin-Inhalt liegt in einem eigenen Lazy-Chunk, nicht im Start-Bundle.

## 7. Überarbeitung: kompakte Darstellung

- [x] 7.1 Inhaltsübersicht und „Weiterentdecken“ entfernen (Komponente `DetailToc`, Abschnitt `more`, ähnliche Vulkane im Inhalt, Übersetzungsschlüssel). Verifizieren: Unit-Tests für die elf Abschnitte in Reihenfolge.
- [x] 7.2 Kompaktes Layout: kleinere Überschriften, Abschnitte mit Trennlinie und Überschrift links, Steckbrief und Textabschnitte ohne Karten, Kopfbild in einem Rahmen fester Höhe, Zeitleiste bleibt. Verifizieren: Screenshots bei 375, 768 und 1280 px ohne waagrechtes Scrollen.
- [x] 7.3 Quellen als `<details>`, zu Beginn zugeklappt; Natural Earth und PB2002 als Quellen ergänzen. Verifizieren: Unit-Test für den zugeklappten Anfangszustand und den Inhalt nach dem Aufklappen.
- [x] 7.4 Mini-Karte aus echten Geodaten: Skript `scripts/prepare-detail-maps.mjs`, neues Kartenmodell, Legende. Verifizieren: Unit-Tests für zugänglichen Namen, Beschriftungen in de/en und Legende.
- [x] 7.5 Querschnitt neu gestalten: Gelände-Profil, Materialien, Schalterreihe unter dem Bild. Verifizieren: Unit-Tests für Vorauswahl, Auswahl per Button und Pfad, Hervorhebung.
- [x] 7.6 Gesamtprüfung: `npm test` (≥ 85 %), `npm run lint`, `npm run build`, e2e-Tests der Detailseite angepasst und grün, axe ohne Verstöße.

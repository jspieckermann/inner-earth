## 1. Vulkandaten

- [x] 1.1 Modell `src/app/core/volcanoes/volcano.ts` anlegen (Kennung, Name/Land/Kurztext je `{ de, en }`, Koordinaten, Höhe, Typ, Status, `lastEruption` als Union). Die Kriterien der Statuskategorien als Kommentar festhalten. Verifizieren: `npm run build` ohne Fehler.
- [x] 1.2 Daten `volcanoes.ts` mit den 25 Vulkanen aus design.md (Fakten laut Smithsonian GVP, redaktionelle Kurztexte auf Deutsch und Englisch) anlegen, sortiert von West nach Ost. Verifizieren: Unit-Test prüft Anzahl 20–30, eindeutige kebab-case-Kennungen, alle Kontinente einschließlich Antarktis, mindestens je einen Schichtvulkan, Schildvulkan und eine Caldera, gültige Koordinaten sowie nicht leere Texte in beiden Sprachen.
- [x] 1.3 Wörterbuchschlüssel für Vulkantypen, Status, Ausbruchsangaben, Legende, Vorschau-Karte und den Hinweis „Tippe auf einen Vulkan“ in `de.ts`/`en.ts` ergänzen. Verifizieren: Build ohne Fehler, denn ein fehlender englischer Schlüssel bricht den Build.
- [x] 1.4 Reine Formatierungsfunktionen für Höhe (`Intl.NumberFormat` je Sprache) und letzten Ausbruch (andauernd, Jahr, v. Chr., vor etwa N Jahren, unbekannt) umsetzen. Verifizieren: Unit-Tests für alle Fälle in beiden Sprachen, z. B. „1.281 m“ und „1,281 m“.
- [x] 1.5 Fachliche Prüfung der 25 Datensätze und Kurztexte durch den Subagenten mr-blue. Seine Korrekturen einarbeiten und offene Punkte für das Expertengremium dem Nutzer melden. Verifizieren: Bericht von mr-blue liegt vor, die Korrekturen sind in `volcanoes.ts` übernommen, der Unit-Test aus 1.2 ist grün.
- [x] 1.6 Nutzungsbedingungen und Zitierhinweis der GVP-Daten durch den Subagenten mr-white prüfen lassen. Verifizieren: Bewertung liegt vor, und der Wortlaut der Quellenangabe (Aufgabe 6.1) ist danach festgelegt.

## 2. Karten-Adapter und Sitzungszustand

- [x] 2.1 `WorldMapInstance` und `createMapLibreMap` erweitern um `addMarker` (mit `opacityWhenCovered: '0'`, Handle mit `isVisible`/`remove`), `easeTo(center, { animate, offset })` und `onMapClick`. Verifizieren: Unit-Test mit gemocktem `maplibre-gl` prüft die Weitergabe aller Aufrufe.
- [x] 2.2 `MapStateService` um `selectedVolcanoId` (Sitzung) samt Methoden erweitern. Verifizieren: Unit-Tests für Startwerte und Änderungen.
- [x] 2.3 CSS-Regel: verdeckte Marker (`.maplibregl-marker-covered`) sind nicht klickbar. Verifizieren: Regel in `src/styles.css` vorhanden; das Verhalten prüft der E2E-Test.
- [x] 2.4 Startgröße des Globus aus der Kartengröße berechnen: Beim ersten Öffnen füllt er 90 % der kürzeren Kartenseite (Perspektive eingerechnet), mindestens aber die bisherige Startzoomstufe. Bei Größenänderung der Karte erneut anpassen, bis der Nutzer selbst zoomt. Verifizieren: Unit-Tests für die Umrechnung zwischen Zoom und sichtbarem Radius und für das Anpassen bei Größenänderung; Screenshot-Kontrolle auf Desktop, Tablet und Smartphone.

## 3. Vulkan-Marker und Legende (volcano-markers)

- [x] 3.1 Gemeinsame SVG-Darstellung für Status (Farbe + Form: Aktiv mit Ring, Schlummernd gefüllt, Schlafend hohl) und Typsymbol mit hellem Rand umsetzen. Verifizieren: Unit-Test der Varianten, Kontrast ≥ 3:1 gegen Ozean- und Landfarbe als Kommentar dokumentiert.
- [x] 3.2 Marker je Vulkan als `<button>` mit sprachabhängigem `aria-label` (Name, Land, Typ, Status) und einer Zielfläche ≥ 24 × 24 px erzeugen. Beim Sprachwechsel nur die Labels aktualisieren, beim Zerstören der Komponente die Marker entfernen. Verifizieren: Unit-Tests mit Fake-Map für Anzahl, Labels in beiden Sprachen und Aufräumen.
- [x] 3.3 Bei Fokus auf einem nicht sichtbaren Marker (verdeckt oder außerhalb des Ausschnitts) richtet sich die Karte auf ihn aus, ohne Animation bei reduzierter Bewegung. Verifizieren: Unit-Tests für `easeTo` bei verdecktem und kein `easeTo` bei sichtbarem Marker.
- [x] 3.4 Legende als auf- und zuklappbares `<details>` oben links mit den drei Status und den drei Typsymbolen. Verifizieren: Unit-Test der Inhalte in beiden Sprachen.

## 4. Vorschau-Karte (volcano-preview)

- [x] 4.1 Komponente `VolcanoPreview` umsetzen: `<section>` mit Überschrift, Land, Typ, Höhe, Status (Text + Markerdarstellung), letztem Ausbruch (ohne Kurztext), Link „Mehr erfahren“ auf `/volcano/:id` und Schließen-Schaltfläche. Layout ab `md` unten rechts, darunter am unteren Rand. Verifizieren: Unit-Tests für Inhalte, Link und Sprachwechsel.
- [x] 4.2 In `WorldMap` einbinden. Ein Marker-Klick wählt den Vulkan aus, schließt den Willkommenstext, dreht den Globus mit Offset, bis der Vulkan neben der Vorschau liegt (der Globus bleibt mittig) und fokussiert die Überschrift. Ein anderer Marker ersetzt den Inhalt. Verifizieren: Unit-Tests mit Fake-Map.
- [x] 4.3 Schließen über Schaltfläche, Escape und Klick ins Leere (`onMapClick`). Danach liegt der Fokus wieder auf dem auslösenden Marker. Verifizieren: Unit-Tests für alle drei Wege und den Fokus.

## 5. Willkommenstext (world-map)

- [x] 5.1 Hinweis „Tippe auf einen Vulkan“ im Willkommenstext ergänzen. Verifizieren: Unit-Test in beiden Sprachen.

## 6. Quellen (user-settings)

- [x] 6.1 Eintrag „Smithsonian Global Volcanism Program“ mit Link, Nutzungsbedingungen und Zitierhinweis (Wortlaut nach 1.6) unter „Quellen“ ergänzen. Verifizieren: Unit-Test der Einstellungsseite prüft Link, neuen Tab und Hinweis für Screenreader.

## 7. Konzept und Abschluss

- [x] 7.1 Gesamtprüfung: `npm test` (Line-Coverage ≥ 85 %), `npm run lint` ohne Fehler, `npm run build` innerhalb der Budgets. Verifizieren: Alle drei Befehle sind erfolgreich.

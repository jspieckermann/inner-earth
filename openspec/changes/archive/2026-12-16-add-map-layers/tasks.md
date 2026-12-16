## 1. Daten und Prüfung

- [x] 1.1 Quelle der Plattengrenzen festlegen (PB2002 nach Bird 2003 in frei lizenzierter GeoJSON-Fassung) und von mr-white Lizenz, Pflichten zur Quellenangabe und Wortlaut der Quellenangabe prüfen lassen. Verifizieren: Bericht von mr-white mit Bewertung, Zitat und Lizenzlink liegt vor.
- [x] 1.2 Kuratierte Inhalte entwerfen und von mr-blue prüfen lassen: Verlauf des Feuerrings, große Platten mit Namen (de/en) und Beschriftungspunkt, Erklärtexte der Ebenen (höchstens drei Sätze, de/en). Verifizieren: Bericht von mr-blue; Befunde eingearbeitet, offene Punkte für das Expertengremium notiert.
- [x] 1.3 `scripts/prepare-plate-data.mjs`: Grenzen laden und zu Linien verbinden, an der Datumsgrenze teilen, vereinfachen, runden; Feuerring und Platten ergänzen; `public/data/plates.json` mit `meta` schreiben. `public/data/README.md` um Herkunft, Lizenz und Änderungen ergänzen. Verifizieren: Datei unter 150 kB; Unit-Test der Datei prüft Schema, gültige Koordinaten, zweisprachige Namen, eine Plattengrenze durch Island, eine Plattengrenze östlich von Japan, Grenzen ohne Merkmale.

## 2. Zustand und Laden

- [x] 2.1 `MapStateService` um `layers` (Menge der eingeschalteten Ebenen, startet leer) erweitern. Verifizieren: Unit-Test für Ein-/Ausschalten und Erhalt im Service.
- [x] 2.2 `MapLayerCatalog` (`@Service()`) mit Token `MAP_LAYER_DATA_LOADER`: lädt `data/plates.json` erst auf Anforderung, Status `idle | loading | ready | error`, erneuter Versuch nach Fehler. Verifizieren: Unit-Tests für Laden, einmaliges Laden, Fehler und erneuten Versuch; Build zeigt die Daten nicht im Initial-Bundle oder im Kartenchunk.

## 3. Karte

- [x] 3.1 `WorldMapInstance` und `createMapLibreMap` um `addOverlay` und `setOverlayVisible` erweitern; Fake-Map der Tests erweitern. Verifizieren: Unit-Test mit gemocktem `maplibre-gl` prüft Quellen, Layer, Reihenfolge und Sichtbarkeit.
- [x] 3.2 Stil der Ebenen in `map-style.ts`: einheitliche Linie der Plattengrenzen, Feuerring-Band; Farben der Ebenen mit dokumentierten Kontrasten. Verifizieren: Unit-Test rechnet die Kontraste (≥ 3:1 gegen Ozean und Land) nach.
- [x] 3.3 DOM-Beschriftungen für Plattennamen (`aria-hidden`, `pointer-events: none`, unter den Vulkan-Markern, auf der Rückseite des Globus ausgeblendet, sprachabhängig, Text-Halo mit ≥ 4,5:1). Verifizieren: Unit-Tests für Ein-/Ausblenden, Sprachwechsel und dass die Tab-Reihenfolge unverändert bleibt.
- [x] 3.4 `WorldMap` anbinden: Beim Einschalten laden, dann Overlay einmalig hinzufügen und Sichtbarkeit aus `layers` ableiten; Fehlerhinweis (`role="status"`) und Schalter zurück auf „aus“; Quellenangabe über die Attribution der Overlay-Quelle. Verifizieren: Unit-Tests für Einschalten, Kombinationen, Fehlerfall, erneuten Versuch, Erhalt nach Verlassen und Wiederkehr in der Sitzung.

## 4. Ebenen-Auswahl

- [x] 4.1 Komponente `MapLayerPanel` (auf-/zuklappbar, unter der Legende): zwei Schalter (`role="switch"`) mit Musterbild, Zustand „lädt“. Verifizieren: Unit-Tests für Schalten per Klick und Leertaste, zugängliche Namen und Zustände in beiden Sprachen.
- [x] 4.2 Info-Symbol je Ebene mit aufklappbarer Erklärung (`aria-expanded`), Link „Mehr im Bereich Vulkanwissen“ auf `/knowledge` mit Fragment, Escape schließt und gibt den Fokus zurück. Verifizieren: Unit-Tests für Öffnen, Schließen per Escape, Fokus und Link.
- [x] 4.4 Ebenen-Auswahl und Legende gleich breit (gemeinsame Spalte, beide füllen deren Breite). Verifizieren: e2e prüft gleiche Breite zugeklappt und aufgeklappt auf allen drei Ansichten.
- [x] 4.3 Wörterbücher `de.ts`/`en.ts` um Ebenen, Erklärtexte, Lade- und Fehlerhinweis ergänzen. Verifizieren: Build ohne Fehler.

## 5. Quellen

- [x] 5.1 Einstellungsseite: Eintrag für die Plattengrenzen (Urheber, Lizenz, Link) mit dem Wortlaut nach 1.1. Verifizieren: Unit-Test der Einstellungsseite prüft Texte und Links.

## 6. Abschluss

- [x] 6.1 Sichtprüfung auf dem Globus und flach (Desktop und 375 px): Plattengrenzen gut von Ländergrenzen unterscheidbar, Feuerring als zusammenhängendes Band, Beschriftungen überdecken keine Vulkane. Verifizieren: Bildschirmfotos der Ebenen geprüft, Auffälligkeiten behoben.
- [x] 6.3 Hotspots und Mittelozeanische Rücken entfernen (Entscheidung der Produktverantwortung): Ebenen, Daten, Texte, Quellen, Tests. Verifizieren: `npm test`, `npm run lint`, `npm run build` und die e2e-Tests der Ebenen sind grün.
- [x] 6.2 Gesamtprüfung: `npm test` (Line-Coverage ≥ 85 %), `npm run lint` ohne Fehler, `npm run build` innerhalb der Budgets. Verifizieren: Alle drei Befehle sind erfolgreich.

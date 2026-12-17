## 1. Daten und Prüfung

- [x] 1.1 Liste der 25 weiteren bekannten Vulkane nach design.md, Entscheidung 2, entwerfen. Für jeden Vulkan die Fakten aus `public/data/volcanoes.json` übernehmen, die Namen auf Deutsch und Englisch in der üblichen Form ergänzen und dann von mr-blue prüfen lassen (Auswahl, Namen, Zuordnung zum GVP). Verifizieren: Ein Bericht von mr-blue liegt vor, seine Befunde sind eingearbeitet, und offene Punkte für das Expertengremium sind notiert.
- [x] 1.2 `FamousVolcano` und `FAMOUS_VOLCANOES` in `src/app/core/volcanoes/` anlegen, außerdem `TOP_VOLCANOES` (50, sortiert von West nach Ost). `mergeVolcanoes` ersetzt die GVP-Datensätze auch durch diese Liste. Verifizieren: Unit-Tests prüfen 50 Vulkane, alle 25 der Startauswahl, jeden Kontinent einschließlich der Antarktis und eindeutige Kennungen. Sie vergleichen Status, letzten Ausbruch, Höhe und Koordinaten mit `volcanoes.json` und prüfen, dass nach dem Zusammenführen die deutschen Namen und die Kennungen erhalten bleiben.

## 2. Zustand und Laden

- [x] 2.1 `MapStateService` um `showAll` erweitern (startet mit `false`). Verifizieren: Unit-Test für Umschalten und Erhalt im Service.
- [x] 2.2 `VolcanoCatalog`: Startinhalt `TOP_VOLCANOES`, Status `idle | loading | ready | error`, `load()` erst auf Anforderung, neuer Versuch nach einem Fehler. Verifizieren: Unit-Tests für Startinhalt, einmaliges Laden, Fehler und neuen Versuch.

## 3. Karte

- [x] 3.1 `VolcanoClusterIndex` um die Option `cluster: false` erweitern: alle Vulkane im Abfragefenster einzeln, keine Gruppen. Verifizieren: Unit-Test mit 50 Vulkanen in der Weltansicht und auf jeder Zoomstufe liefert nur `VolcanoItem`, auch bei Vulkanen mit gleicher Position.
- [x] 3.2 `WorldMap` anbinden. Angezeigte Liste und Index aus Modus und Katalog ableiten. Beim Einschalten laden. Den Hinweis `role="status"` nur bei Bedarf zeigen. Bei einem Fehler den Schalter zurücksetzen und den angepassten Text `map.volcanoesError` zeigen. Die Ansicht bleibt beim Wechsel unverändert. Eine Vorschau zu einem Vulkan außerhalb der 50 schließt beim Wechsel zu „Bekannteste Vulkane“. Verifizieren: Unit-Tests für die Startansicht ohne Laden und ohne Gruppen, den Wechsel in beide Richtungen, das Laden, den Fehler, den neuen Versuch, das erneute Umschalten ohne Laden und den Erhalt des Modus nach Verlassen der Karte.
- [x] 3.3 Legende: Eintrag „Gruppe“ nur im Modus „Alle Vulkane“. Verifizieren: Unit-Test für beide Modi.

## 4. Kartenoptionen

- [x] 4.1 Komponente `MapOptions`: runder Button (≥ 44 × 44 px, Regler-Symbol, zugänglicher Name de/en, `aria-expanded`) mit Panel aus den Abschnitten „Ansicht“, „Ebenen“, „Legende“; beim Öffnen der Karte geschlossen; Escape und erneutes Auslösen schließen mit Fokus auf dem Button; Klick auf die Karte schließt; Markierung und zugänglicher Name „Anpassungen aktiv“, solange `showAll` oder eine Ebene an ist; Panel bleibt im Bildschirm und scrollt. Den bisherigen Stapel oben links in `WorldMap` ersetzen. Verifizieren: Unit-Tests für Öffnen, Schließen (Escape, Button, Karte), Fokus, Markierung und Namen; axe ohne Befund mit offenem Panel.
- [x] 4.2 `MapLegend` und `MapLayerPanel` zu Abschnitten ohne eigenes `<details>` umbauen; Legende mit „Alle Symbole“ zum Aufklappen der Typsymbole und Eintrag „Gruppe“ nur bei `showClusters`. Vorhandene Unit-Tests anpassen. Verifizieren: Unit-Tests für beide Modi, Aufklappen der Symbole und unveränderte Bedienung der Ebenen (Schalter, Erklärung, Escape schließt zuerst die Erklärung).
- [x] 4.3 Komponente `VolcanoModeSwitch` (`role="switch"`, Beschriftung und Anzahl de/en, Zielfläche ≥ 24 × 24 px) im Abschnitt „Ansicht“. Verifizieren: Unit-Tests für Zustand, Bedienung per Tastatur und zugänglichen Namen; Messung im Browser auf 375 × 667 px zeigt das Panel vollständig im Bildschirm.

## 5. Dokumentation und Abschluss

- [x] 5.1 Konzepte anpassen: in `concepts/01-weltkarte.md` und `concepts/Inside-Earth-Konzept.md` die beiden Modi, den Schalter und die Kartenoptionen hinter einem Button beschreiben (der Satz „Die Ebenen-Auswahl ist gleich breit wie die Legende.“ entfällt) und die offene Idee „Leuchttürme“ streichen. Verifizieren: Die Konzepte beschreiben die beiden Modi und nennen keine Technik.
- [x] 5.2 Gesamtprüfung: `npm test` (Zeilenabdeckung ≥ 85 %), `npm run lint`, `npm run build`. Danach schreibt mr-orange die e2e-Tests und führt sie aus; dazu gehören das Anpassen der Gruppen-Tests auf „Alle Vulkane einschalten“ und der Tests von Ebenen und Legende auf „Kartenoptionen öffnen“. Abschließend prüft mr-pink den Code. Verifizieren: Alles ist grün, und die Initialgröße des Builds enthält nicht `volcanoes.json`.

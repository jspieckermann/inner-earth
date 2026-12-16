## 1. Rechte und Abhängigkeiten

- [x] 1.1 mr-white prüft, ob die Nutzungsbedingungen des GVP die vollständige Übernahme der Holozän-Datenbank abdecken und welcher Zitierhinweis mit Version nötig ist. Außerdem prüft mr-white die Lizenz von `supercluster` samt transitiven Abhängigkeiten. Verifizieren: Bewertung liegt vor; bei einem „kritisch“ wird mit dem Nutzer gesprochen, bevor es weitergeht.
- [x] 1.2 `supercluster` (und dessen Typen) installieren. Verifizieren: `npm run build` ohne Fehler, die Bibliothek landet nur im lazy Kartenchunk und nicht im Initial-Bundle (Build-Ausgabe).

## 2. Modell und Datenimport

- [x] 2.1 Modell `volcano.ts` erweitern: sieben Typen, `elevation: number | null`, `summary?`, `hasDetailPage`, `gvpNumber`. Die Statusableitung aus dem letzten Ausbruch und einem Bezugsjahr als reine, gemeinsam nutzbare Funktion umsetzen. Verifizieren: Unit-Tests der Statusgrenzen (genau 10 und genau 500 Jahre, v. Chr., unbekannt), `npm run build` ohne Fehler.
- [x] 2.2 Die 25 kuratierten Datensätze um `gvpNumber` und `hasDetailPage: true` ergänzen und die Bekanntheitsrangfolge festlegen. Verifizieren: Der bestehende Unit-Test der Startauswahl ist grün und prüft zusätzlich eindeutige `gvpNumber`s.
- [x] 2.3 `scripts/prepare-volcano-data.mjs` schreiben: GVP-WFS abrufen, Pflichtfelder prüfen, Typen nach design.md abbilden, Status ableiten, Länder übersetzen (Abbruch bei fehlender deutscher Übersetzung), Kennungen stabil vergeben, `public/data/volcanoes.json` und `src/app/core/volcanoes/volcano-data-meta.ts` erzeugen. `public/data/README.md` ergänzen. Verifizieren: Skript läuft durch, Datei enthält mehr als 1.000 Vulkane, alle kuratierten `gvpNumber`s kommen vor, Größe gzip < 80 kB.
- [x] 2.4 mr-blue prüft die Typzuordnung, die Statusableitung und Stichproben (mindestens 20 Vulkane aus allen Regionen, darunter Unterseevulkane). Korrekturen in Skript oder Tabelle übernehmen und offene Punkte für das Expertengremium dem Nutzer melden. Verifizieren: Bericht liegt vor, Skript wurde erneut ausgeführt.

## 3. Katalog-Dienst

- [x] 3.1 `VolcanoCatalog` (`@Service`) mit austauschbarem Abruf (InjectionToken), Signalen `status`/`volcanoes`/`byId` und der Zusammenführung mit der Startauswahl (kuratierter Datensatz ersetzt den GVP-Datensatz mit derselben Volcano Number). Verifizieren: Unit-Tests für Laden, Zusammenführung, Fehlerfall (Rückfall auf die Startauswahl) und einmaliges Laden pro Sitzung.
- [x] 3.2 Unit-Test über die echte `public/data/volcanoes.json`: Pflichtfelder, gültige Koordinaten, eindeutige Kennungen, alle Länder in beiden Sprachen übersetzt, alle Typen und Status gültig. Verifizieren: Test ist grün.

## 4. Karten-Adapter und Gruppenindex

- [x] 4.1 `WorldMapInstance` und `createMapLibreMap` erweitern: `easeTo` mit Option `zoom`, `onMove`, `onMoveEnd`, `getBounds`, `addMarker` mit Pixel-`offset`, maximale Zoomstufe 12. Die Fake-Map der Tests erweitern. Verifizieren: Unit-Test mit gemocktem `maplibre-gl` prüft die Weitergabe.
- [x] 4.2 Zoomschwellen (Welt, Kontinent/Region, Land/Gebiet, Nah) als benannte Konstanten in `map-style.ts` anlegen und den Kartencontainer mit `data-zoom-level` versehen. Verifizieren: Unit-Test der Zuordnung Zoom → Stufe.
- [x] 4.3 `VolcanoClusterIndex` auf Basis von `supercluster` umsetzen: Gruppen und einzelne Vulkane für Zoom und Ausschnitt (ganze Welt auf Globus-Stufen), Anzahl aktiver Vulkane, bekanntester Vulkan der Startauswahl, Zoomstufe zum Auflösen, Kinder, Blätter. Verifizieren: Unit-Tests: jeder Vulkan genau einmal vertreten, Gruppen zerfallen mit steigendem Zoom, Anzahl aktiv und bekanntester Vulkan stimmen, auf Stufe „Nah“ nur noch übereinanderliegende Vulkane gruppiert.

## 5. Darstellung von Gruppen und Markern

- [x] 5.1 Vier neue Typsymbole und die Variante „mit Detailseite“ (größer, kräftigerer Rand) in `VolcanoSymbol`/`VolcanoMarker`. Den Namen als `aria-hidden`-Beschriftung hinzufügen, die nur auf Stufe „Nah“ sichtbar ist. Verifizieren: Unit-Tests der Varianten; Kontraste (3:1 Marker, 4,5:1 Namen gegen Ozean und Land) als Kommentar dokumentiert.
- [x] 5.2 Komponente `VolcanoCluster`: Kreis in vier Größenstufen, Anzahl im Zahlenformat der Sprache, roter Ring bei aktivem Vulkan, sprachabhängiges `aria-label`, Tooltip bei Hover, Fokus und langem Drücken, schließbar per Escape. Verifizieren: Unit-Tests für Stufen, Ring, Label und Tooltip in beiden Sprachen.
- [x] 5.3 `VolcanoMarkerLayer` zur Ebene mit Abgleich nach Schlüssel umbauen. Sie aktualisiert bei `moveend` und bei Wechsel der ganzzahligen Zoomstufe, sortiert West → Ost, ohne das fokussierte Element zu verschieben, und gibt den Fokus an die enthaltende Gruppe weiter, wenn ein fokussierter Marker verschwindet. Verifizieren: Unit-Tests mit Fake-Map für Abgleich (Elemente bleiben erhalten), Reihenfolge, Fokusübergabe, Aufräumen.
- [x] 5.4 Gruppe auflösen (Zoom per `easeTo`, ohne Animation bei reduzierter Bewegung) samt Fokus auf das westlichste Kind bei Tastaturauslösung. Verifizieren: Unit-Tests für Zoomziel, reduzierte Bewegung und Fokus.
- [x] 5.5 Auffächern übereinanderliegender Vulkane auf maximaler Zoomstufe mit Verbindungslinien. Schließen per Escape, Klick ins Leere und Zoomen, Fokusführung. Verifizieren: Unit-Tests für Öffnen, Auswahl eines Vulkans, alle drei Wege zum Schließen und den Fokus.
- [x] 5.6 Bei Fokus auf eine verdeckte Gruppe richtet sich die Karte aus (wie bei Markern). Verifizieren: Unit-Test.

## 6. Weltkarte, Legende, Vorschau

- [x] 6.1 `WorldMap` an `VolcanoCatalog` und den Gruppenindex anbinden. Bis zum Laden die Startauswahl zeigen, dann den Index austauschen. Ladehinweis „Vulkane werden geladen …“ (`role="status"`) und unaufdringlicher Fehlerhinweis. Die Rückgabe des Fokus nach dem Schließen der Vorschau läuft über die Ebene (Marker, sonst Gruppe, sonst Karte). Verifizieren: Unit-Tests für Laden, Fehlerfall und Fokusrückgabe.
- [x] 6.2 Legende um die vier Typen, „Mit Detailseite“ und eine Beispielgruppe ergänzen, zweispaltig. Verifizieren: Unit-Test der Inhalte in beiden Sprachen.
- [x] 6.3 Vorschau-Karte: „Mehr erfahren“ nur bei `hasDetailPage`. `formatElevation` um „unbekannt“ und „unter dem Meeresspiegel“ erweitern. Verifizieren: Unit-Tests für beide Fälle in beiden Sprachen und für den fehlenden Link.
- [x] 6.4 Wörterbücher `de.ts`/`en.ts` um Typen, Gruppenlabels, Tooltip, Lade- und Fehlerhinweis, Legende und Höhenformate ergänzen. Verifizieren: Build ohne Fehler, denn ein fehlender englischer Schlüssel bricht den Build.

## 7. Quellen (user-settings)

- [x] 7.1 GVP-Eintrag unter „Quellen“ um Version und Datenstand aus `volcano-data-meta.ts` ergänzen, mit dem Wortlaut nach 1.1. Verifizieren: Unit-Test der Einstellungsseite prüft Version und Datum.

## 8. Abschluss

- [x] 8.1 Gesamtprüfung: `npm test` (Line-Coverage ≥ 85 %), `npm run lint` ohne Fehler, `npm run build` innerhalb der Budgets. Verifizieren: Alle drei Befehle sind erfolgreich.

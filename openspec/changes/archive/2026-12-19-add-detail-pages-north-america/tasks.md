## 1. Werkstatt-Erweiterung Hotspot

- [x] 1.1 Kartenskript: `hotspot: { at, track? }` wird in Bildpunkte umgerechnet, die Spur wird am Ausschnitt abgeschnitten, und das Skript bricht ab, wenn `at` außerhalb liegt oder die Spur keinen älteren Punkt hat (`design.md` Entscheidung 3). Prüfung: `npm run test:scripts` mit Tests für Hotspot im Ausschnitt, außerhalb, Spur über den Rand und leere Spur grün.
- [x] 1.2 Skript-Test: Ein Bogen von Nord nach Süd behält die Reihenfolge des Eintrags. Den Kopfkommentar in `detail-maps.config.mjs` auf „entlang des Bogens“ berichtigen. Prüfung: `npm run test:scripts` grün.
- [x] 1.3 `PlateMapGeo` erhält `hotspot?: { at; track? }`. Die Mini-Karte der Detailseite zeichnet zwei konzentrische Kreise (der äußere gestrichelt) und eine gepunktete Spur. Prüfung: Ein Unit-Test der Kartenkomponente mit einer Testkarte mit Hotspot und Spur ist grün. Die Kontur hat ≥ 3 : 1 Kontrast zu Land und Meer.
- [x] 1.4 Alle zwölf bestehenden Karten neu erzeugen. Prüfung: `git diff` auf die `-map.ts`-Dateien ist leer.

## 2. Entwurf durch mr-brown

- [x] 2.1 mr-brown schreibt die Seiten der Gruppe Subduktion nach `concepts/02-vulkan-detailseiten.md`: Mount St. Helens, Mount Rainier, Popocatépetl und Novarupta. Dazu gehören je ein Karteneintrag nach `design.md` Entscheidung 2 mit erzeugter `-map.ts`, ein Querschnitt nach Entscheidung 4, ein Kopfbild per Skript nach Entscheidung 6 und Quellen mit Rollen. Für Rainier und Novarupta kommen Kurzbeschreibungen in `famous-volcanoes.ts` dazu (≤ 160 Zeichen, DE/EN). Prüfung: Inhalts-, Karten- und Bilddateien liegen vor, und mr-brown meldet seine Quellen und offene Lücken.
- [x] 2.2 Die vier Kennungen in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Der Test der Liste fertiger Seiten ist grün, und die Qualitätsprüfung meldet für alle 16 Seiten keinen Mangel, auch keine fehlende Kurzbeschreibung.
- [x] 2.3 mr-brown schreibt die Seiten der Gruppe Hotspot: Yellowstone, Mauna Loa und Kīlauea. Dazu gehören Karteneinträge mit `hotspot` und Spur, deren Lage mit Quelle belegt ist, Querschnitte nach Entscheidung 4, Kopfbilder und Quellen. Prüfung: Inhalts-, Karten- und Bilddateien liegen vor; die Yellowstone-Karte entsteht ohne Abbruch aus der Lage der Startauswahl.
- [x] 2.4 Die drei Kennungen in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Die Qualitätsprüfung meldet für alle 19 Seiten keinen Mangel.

## 3. Fachliche und rechtliche Prüfung

- [x] 3.1 mr-blue prüft die Gruppe Subduktion: alle Faktenaussagen, Karten und Querschnitte auf Deutsch und Englisch, ausdrücklich die Richtung der Zacken in Kaskaden, Mexiko und Alaska sowie den Typ von Novarupta (`design.md` Entscheidung 5). Ist Lavadom bestätigt, wird der Typ in `famous-volcanoes.ts` berichtigt. Prüfung: Bericht ohne offene Bewertung „falsch“ oder „widersprüchlich“, nach Korrektur und erneuter Prüfung.
- [x] 3.2 mr-blue prüft die Gruppe Hotspot: alle Faktenaussagen, Karten und Querschnitte, ausdrücklich die Lage von Hotspot und Spur auf Hawaii und in der Snake River Plain, die Darstellung der offenen Frage nach dem Ursprung des Yellowstone-Hotspots und das Fehlen von Prognosen. Prüfung: wie 3.1.
- [x] 3.3 mr-white prüft Kopfbilder, Bildnachweise und Datenquellen aller sieben Seiten, bei USGS-Bildern einzeln Urheber und Gemeinfreiheit. Prüfung: Bericht ohne offenen kritischen Befund.
- [x] 3.4 Sichtprüfung von Querschnitten und Mini-Karten aller sieben Seiten per Bildschirmfoto auf Smartphone und Desktop, besonders Hotspot und Spur, der Kaskadenbogen und die Teile unter dem Meeresspiegel bei Mauna Loa. Prüfung: Keine überlappenden Beschriftungen, alle Teile erkennbar, der Hotspot ist klar von den Vulkanen zu unterscheiden.

## 4. Tests und Review

- [x] 4.1 `npm test` grün, Zeilenabdeckung ≥ 85 %.
- [x] 4.2 e2e-Tests durch mr-orange: Die neuen Seiten deckt der datengetriebene Test ohne neuen Code ab. Neue kurze Tests gibt es nur für neues Verhalten und die Szenarien mit Besonderheit: Hotspot auf der Mini-Karte von Kīlauea, Yellowstone über dem Hotspot und die Hauptüberschrift „Kīlauea“ auf Englisch. Prüfung: `npx playwright test` grün.
- [x] 4.3 Review durch mr-pink, alle „must“-Befunde beheben. Prüfung: `npm run lint` ohne Fehler, `ng build` ohne Warnungen, `npm run test:scripts` grün.

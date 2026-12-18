## 1. Werkstatt-Erweiterungen

- [x] 1.1 Kartenskript: Hauptvulkan über Kennung, dann GVP-Nummer der Startauswahl, sonst Koordinaten der Startauswahl; im Ergebnis immer unter der Kennung der Seite (`design.md` Entscheidung 4). Nachbarvulkane bleiben streng. Prüfung: Script-Tests für alle drei Fälle und für einen unbekannten Nachbarn grün.
- [x] 1.2 Kartenskript und `PlateMapGeo`: `spreading: { near }` mit Linie und Pfeilpaaren senkrecht zur Grenze; Abbruch ohne `near` (Entscheidung 3). Prüfung: Script-Tests für Pfeilrichtung und Abbruch grün; nach dem Neuerzeugen sind alle fünf bestehenden `-map.ts` unverändert (`git diff`).
- [x] 1.3 Mini-Karte der Detailseite zeichnet `spreading` (Linie und Pfeile). Prüfung: Unit-Test der Kartenkomponente mit einer Testkarte mit `spreading` grün.
- [x] 1.4 Material `ice` in `CrossSectionMaterial`, Darstellung mit eigener Füllung und Strichmuster, Reihenfolge über Gestein (Entscheidung 5). Prüfung: Unit-Test der Querschnitt-Komponente zeigt das Muster für Eis; Kontrast der Kontur ≥ 3 : 1 zu allen Hintergründen des Querschnitts.
- [x] 1.5 Gemeinsame Ausschnitte als Konstanten in `detail-maps.config.mjs` (Entscheidung 2), auch für die bestehenden Paare Vesuv/Campi Flegrei und Ätna/Stromboli. Prüfung: Nach dem Neuerzeugen sind die bestehenden `-map.ts` unverändert.
- [x] 1.6 `spreading.segment: { from, to }` begrenzt die Pfeilpaare auf einen Abschnitt der Grenze (Entscheidung 3, „Abschnitt“), gesetzt für Südisland; Bildunterschriften der beiden Island-Seiten angepasst. Prüfung: Script-Tests für Zuschnitt und Abbruch grün; alle Pfeilpaare der Hekla-Karte liegen auf der Östlichen Vulkanzone; die übrigen sieben Karten sind unverändert.

## 2. Entwurf durch mr-brown

- [x] 2.1 mr-brown schreibt die Seiten für Hekla, Eyjafjallajökull, Teide und Laacher See nach `concepts/02-vulkan-detailseiten.md`. Dazu gehören je ein Karteneintrag mit erzeugter `-map.ts`, ein Querschnitt aus der Vorlage mit der Besonderheit aus `design.md` Entscheidung 6, ein Kopfbild per Skript und Quellen mit Rollen. Prüfung: Die vier Inhaltsdateien sowie die Karten- und Bilddateien liegen vor, und mr-brown meldet seine Quellen und offene Lücken.
- [x] 2.2 Die vier Kennungen in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Der Test der Liste fertiger Seiten ist grün, und die Qualitätsprüfung meldet für alle neun Seiten keinen Mangel.

- [x] 2.3 mr-brown schreibt die Seite für Grímsvötn (Karteneintrag nach `design.md` Entscheidung 2, Querschnitt nach Entscheidung 6, Kopfbild, Quellen) und die Kurzbeschreibung in `famous-volcanoes.ts` (≤ 160 Zeichen, DE/EN); Grímsvötn als Nachbar auf den Karten von Hekla und Eyjafjallajökull, wenn er im Ausschnitt liegt. Prüfung: Inhalts-, Karten- und Bilddatei liegen vor; die Qualitätsprüfung meldet für `grimsvotn` keine „Kurzbeschreibung fehlt“.
- [x] 2.4 `grimsvotn` in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Die Qualitätsprüfung meldet für alle zehn Seiten keinen Mangel.
- [x] 2.5 mr-brown schreibt die Seiten für Reykjanes und La Palma (Karteneinträge nach `design.md` Entscheidung 2, Querschnitte nach Entscheidung 6, Kopfbilder, Quellen) und ihre Kurzbeschreibungen in `famous-volcanoes.ts` (≤ 160 Zeichen, DE/EN). Prüfung: Inhalts-, Karten- und Bilddateien liegen vor; die Qualitätsprüfung meldet keine „Kurzbeschreibung fehlt“.
- [x] 2.6 `reykjanes` und `la-palma` in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Die Qualitätsprüfung meldet für alle zwölf Seiten keinen Mangel.

## 3. Fachliche und rechtliche Prüfung

- [x] 3.1 mr-blue prüft alle Faktenaussagen, Karten und Querschnitte der vier Seiten auf Deutsch und Englisch, ausdrücklich die Lage der Pfeile auf Island und die Darstellung der Ursache bei Teide und Laacher See. Prüfung: Bericht ohne offene Bewertung „falsch“ oder „widersprüchlich“, nach Korrektur und erneuter Prüfung.
- [x] 3.2 mr-white prüft Kopfbilder, Bildnachweise und Datenquellen. Prüfung: Bericht ohne offenen kritischen Befund.
- [x] 3.3 Sichtprüfung von Querschnitten (besonders Gletscher und See) und Mini-Karten (besonders Pfeile) der vier Seiten per Bildschirmfoto, Smartphone und Desktop. Prüfung: Keine überlappenden Beschriftungen, alle Teile erkennbar, Eis von Wasser unterscheidbar.

- [x] 3.4 Grímsvötn: Fachprüfung durch mr-blue (auch die geänderten Karten von Hekla und Eyjafjallajökull), Rechteprüfung durch mr-white, Sichtprüfung von Karte und Querschnitt. Prüfung: kein offener Befund „falsch“, „widersprüchlich“ oder „kritisch“; keine Überlappungen.
- [x] 3.5 Reykjanes und La Palma: Fachprüfung durch mr-blue (ausdrücklich die Lage der Plattengrenze auf der Halbinsel Reykjanes und der Stand der Ausbruchsserie), zusammen mit der Nachprüfung der Grímsvötn-Korrekturen; Rechteprüfung durch mr-white; Sichtprüfung von Karten und Querschnitten. Prüfung: kein offener Befund „falsch“, „widersprüchlich“ oder „kritisch“; keine Überlappungen.

## 4. Tests und Review

- [x] 4.1 `npm test` grün, Zeilenabdeckung ≥ 85 %.
- [x] 4.2 e2e-Tests durch mr-orange: Die neuen Seiten deckt der datengetriebene Test ohne neuen Code ab. Neue Tests nur für neues Verhalten: Pfeile auf der Mini-Karte der Hekla und Gletscher aus Eis im Querschnitt des Eyjafjallajökull, je ein kurzer Test. Prüfung: `npx playwright test` grün.
- [x] 4.3 Review durch mr-pink, alle „must“-Befunde beheben. Prüfung: `npm run lint` ohne Fehler, `ng build` ohne Warnungen, `npm run test:scripts` grün.
- [x] 4.4 Grímsvötn, Reykjanes, La Palma: mr-orange ergänzt kurze e2e-Tests für die Szenarien „Grímsvötn unter dem Vatnajökull“, „Reykjanes bei Grindavík“ und „La Palma 2021“; danach Unit-Tests (≥ 85 %), `npx playwright test`, `npm run lint`, `ng build` und `npm run test:scripts` grün; mr-pink prüft die Änderungen seit 4.3. Prüfung: alle Läufe grün, keine offenen „must“-Befunde.

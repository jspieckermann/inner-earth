## 1. Werkstatt-Erweiterungen

- [x] 1.1 Kartenskript: `subduction` darf eine Liste sein. Linien aller Zonen gehen in einen Pfad `line`, alle Zacken in einen Pfad `teeth`. Abbruch mit Index bei fehlender Richtung eines Listeneintrags und Abbruch, wenn zwei Einträge dieselbe nächstgelegene Plattengrenze treffen (`design.md` Entscheidung 3). Prüfung: `npm run test:scripts` mit Tests für zwei Gräben mit entgegengesetzten Zacken, fehlende Richtung in der Liste und doppelte Grenze grün.
- [x] 1.2 Alle neunzehn bestehenden Karten neu erzeugen. Prüfung: `git diff` auf die `-map.ts`-Dateien ist leer.
- [x] 1.3 Querschnitt-Option `seaLabel` für die Beschriftung der Wasseroberfläche, Standard „Meeresspiegel“ / „Sea level“ (Entscheidung 4). Prüfung: Unit-Test in `cross-section-templates.spec.ts` für eine Caldera mit „Seespiegel“ / „Lake level“ ohne „Meeresspiegel“ und für den unveränderten Standard grün.

## 2. Entwurf durch mr-brown

- [x] 2.1 mr-brown schreibt die Seiten der Gruppe Indonesien nach `concepts/02-vulkan-detailseiten.md`: Krakatau, Merapi, Tambora und Agung. Dazu gehören die Karteneinträge „Sundastraße und Java“ und „Bali bis Sumbawa“ nach Entscheidung 2 mit erzeugten `-map.ts` und gemeinsamen Kartenmodulen, Querschnitte nach Entscheidung 5, Kopfbilder per Skript nach Entscheidung 6, Quellen mit Rollen und die Kurzbeschreibung für Agung in `famous-volcanoes.ts` (≤ 160 Zeichen, DE/EN). Prüfung: Inhalts-, Karten- und Bilddateien liegen vor, und mr-brown meldet seine Quellen und offene Lücken.
- [x] 2.2 Die vier Kennungen in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Der Test der Liste fertiger Seiten ist grün, und die Qualitätsprüfung meldet für alle 23 Seiten keinen Mangel, auch keine fehlende Kurzbeschreibung.
- [x] 2.3 mr-brown schreibt die Seiten der Gruppe Philippinen: Pinatubo, Mayon und Taal. Dazu gehören der Karteneintrag „Luzon“ mit Manilagraben und Philippinengraben (`upperPlate` je Graben auf Luzon) und gemeinsamem Kartenmodul, Querschnitte nach Entscheidung 5 (Taal mit `seaLabel`), Kopfbilder, Quellen und die Kurzbeschreibungen für Mayon und Taal. Prüfung: Inhalts-, Karten- und Bilddateien liegen vor; die Luzon-Karte entsteht ohne Abbruch mit beiden Gräben.
- [x] 2.4 Die drei Kennungen in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Die Qualitätsprüfung meldet für alle 26 Seiten keinen Mangel.

## 3. Fachliche und rechtliche Prüfung

- [x] 3.1 mr-blue prüft die Gruppe Indonesien: alle Faktenaussagen, Karten und Querschnitte auf Deutsch und Englisch, ausdrücklich die Opferzahlen von Krakatau 1883 und Tambora 1815, die Zacken am Sundagraben, den Flankenabbruch von Anak Krakatau 2018 und das letzte Ausbruchsjahr von Agung. Bestätigt er 2019 statt 2022, wird `famous-volcanoes.ts` berichtigt und die Abweichung von den GVP-Daten im Abgleichtest dokumentiert. Prüfung: Bericht ohne offene Bewertung „falsch“ oder „widersprüchlich“, nach Korrektur und erneuter Prüfung.
- [x] 3.2 mr-blue prüft die Gruppe Philippinen: alle Faktenaussagen, Karten und Querschnitte, ausdrücklich die Richtung der Zacken an Manilagraben und Philippinengraben, die Zuordnung von Pinatubo, Taal und Mayon zu ihrem Graben und die Klimawirkung von Pinatubo 1991. Prüfung: wie 3.1.
- [x] 3.3 mr-white prüft Kopfbilder, Bildnachweise und Datenquellen aller sieben Seiten, bei USGS- und NASA-Bildern einzeln Urheber und Gemeinfreiheit. Prüfung: Bericht ohne offenen kritischen Befund.
- [x] 3.4 Sichtprüfung von Querschnitten und Mini-Karten aller sieben Seiten per Bildschirmfoto auf Smartphone und Desktop, besonders beide Gräben um Luzon, der obere Rand bei Mayon und Agung, Anak Krakatau im Meer und die Beschriftung „Seespiegel“ bei Taal. Prüfung: Keine überlappenden Beschriftungen, alle Teile und Marker vollständig im Bild.

## 4. Tests und Review

- [x] 4.1 `npm test` grün, Zeilenabdeckung ≥ 85 %.
- [x] 4.2 e2e-Tests durch mr-orange: Die neuen Seiten deckt der datengetriebene Test ohne neuen Code ab. Neue kurze Tests gibt es nur für neues Verhalten und die Szenarien mit Besonderheit: zwei Gräben mit Zacken auf der Mini-Karte von Luzon, „Seespiegel“ statt „Meeresspiegel“ im Querschnitt von Taal und die Hauptüberschrift „Krakatoa“ auf Englisch. Prüfung: `npx playwright test` grün.
- [x] 4.3 Review durch mr-pink, alle „must“-Befunde beheben. Prüfung: `npm run lint` ohne Fehler, `ng build` ohne Warnungen, `npm run test:scripts` grün.

## 1. Entwurf durch mr-brown

- [x] 1.1 mr-brown schreibt die Seiten für Vesuv, Campi Flegrei, Ätna und Stromboli nach `concepts/02-vulkan-detailseiten.md`. Dazu gehören je ein Karteneintrag mit erzeugter `-map.ts`, ein Querschnitt aus der Vorlage mit der Besonderheit aus `design.md` Entscheidung 3, ein Kopfbild per Skript und Quellen mit Rollen. Prüfung: Die vier Inhaltsdateien sowie die Karten- und Bilddateien liegen vor, und mr-brown meldet seine Quellen und offene Lücken.
- [x] 1.2 Kurzbeschreibung für Campi Flegrei in `famous-volcanoes.ts` (≤ 160 Zeichen, DE/EN). Prüfung: Die Qualitätsprüfung meldet für `campi-flegrei` keine „Kurzbeschreibung fehlt“.
- [x] 1.3 Die vier Kennungen in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Der Test der Liste fertiger Seiten ist grün, und die Qualitätsprüfung meldet für alle fünf Seiten keinen Mangel.

## 2. Fachliche und rechtliche Prüfung

- [x] 2.1 mr-blue prüft alle Faktenaussagen, Karten und Querschnitte der vier Seiten auf Deutsch und Englisch. Prüfung: Bericht ohne offene Bewertung „falsch“ oder „widersprüchlich“, nach Korrektur und erneuter Prüfung.
- [x] 2.2 mr-white prüft Kopfbilder, Bildnachweise und Datenquellen. Prüfung: Bericht ohne offenen kritischen Befund.
- [x] 2.3 Sichtprüfung von Querschnitten und Mini-Karten der vier Seiten per Bildschirmfoto (Smartphone und Desktop). Prüfung: Keine überlappenden Beschriftungen, alle Teile erkennbar.

## 3. Specs-Beispiele und Tests

- [x] 3.1 Unit-Tests, die Vesuv oder Campi Flegrei als Vulkan ohne Seite nutzen, auf Fuji bzw. Ararat umstellen. Prüfung: `npm test` grün, Zeilenabdeckung ≥ 85 %.
- [x] 3.2 e2e-Tests durch mr-orange: ein datengetriebener Test über alle Seiten in `DETAIL_PAGE_IDS` (lädt, Überschrift, keine Konsolenfehler, axe), dazu die übrigen Szenarien der Delta-Specs (Vesuv hervorgehoben, Fuji und Ararat ohne „Mehr erfahren“, Platzhalter `/volcano/fuji`, Besonderheiten der vier Seiten) in je einem kurzen Test. Prüfung: `npx playwright test` grün.
- [x] 3.3 Review durch mr-pink, alle „must“-Befunde beheben. Prüfung: `npm run lint` ohne Fehler, `ng build` ohne Warnungen, `npm run test:scripts` grün.

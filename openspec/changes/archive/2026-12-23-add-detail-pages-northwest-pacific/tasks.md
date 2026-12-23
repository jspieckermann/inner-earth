## 1. Entwurf durch mr-brown

- [x] 1.1 mr-brown schreibt die Seiten der Gruppe Japan nach `concepts/02-vulkan-detailseiten.md`: Fuji und Sakurajima. Dazu gehören die Karteneinträge „Fuji und Izu“ (Hauptvulkan über die GVP-Nummer, `fujisan` nicht als Nachbar; Nankai- und Sagami-Graben mit Zacken) und „Kagoshima“ (Graben östlich von Kyushu, Okinawa-Trog ohne Zacken mit Bildunterschrift) nach Entscheidung 2 mit erzeugten `-map.ts`, Querschnitte nach Entscheidung 3 (Fuji mit Hōei-Krater und älteren Vulkanen im Inneren; Sakurajima aus der Vorlage `caldera` mit Meer und Kegel), Kopfbilder per Skript nach Entscheidung 4, Quellen mit Rollen und die Kurzbeschreibung für Sakurajima in `famous-volcanoes.ts` (≤ 160 Zeichen, DE/EN). Prüfung: Inhalts-, Karten- und Bilddateien liegen vor, das Kartenskript erzeugt beide Karten ohne Abbruch, und mr-brown meldet seine Quellen und offene Lücken.
- [x] 1.2 mr-brown schreibt die Seite der Kljutschewskaja Sopka, parallel zu 1.1. Dazu gehören der Karteneintrag „Kamtschatka“ (Graben mit Zacken nach Nordwesten, Grenze 109 ohne Zacken, eine lesbare Auswahl der Nachbarn mit Besymjanny und Tolbatschik), der Querschnitt nach Entscheidung 3 (steiler Kegel, Gletscher aus Eis, Nebenkrater an der Flanke), Kopfbild und Quellen. Prüfung: Inhalts-, Karten- und Bilddateien liegen vor; das Kartenskript erzeugt die Karte ohne Abbruch.
- [x] 1.3 Die drei Kennungen in `DETAIL_PAGE_IDS` und `DETAIL_CONTENT` eintragen. Prüfung: Die Qualitätsprüfung meldet für alle 41 Seiten keinen Mangel, auch keine fehlende Kurzbeschreibung.
- [x] 1.4 Bestehende Karten unverändert. Prüfung: `git status` zeigt keine geänderte bestehende `-map.ts`-Datei.

## 2. Beispiele ohne Detailseite

- [x] 2.1 Unit-Tests nach Entscheidung 6 umstellen: `app.spec.ts` (Platzhalter unter `/volcano/shasta`), `detail-pages.spec.ts` (`hasDetailPage('shasta')`), dazu `index.spec.ts`, `volcano-detail-content.spec.ts`, `volcano-detail-page.spec.ts` und `layout.spec.ts` (Shasta) sowie `volcano-preview.spec.ts` (Shasta als festes Beispiel) und `world-map.spec.ts` (Vulkan ohne Seite aus den Daten, sonst übersprungen). Prüfung: `npm test` grün, Zeilenabdeckung ≥ 85 %.

## 3. Fachliche und rechtliche Prüfung

- [x] 3.1 mr-blue prüft die Gruppe Japan: alle Faktenaussagen, Karten und Querschnitte auf Deutsch und Englisch, ausdrücklich die Platten am Fuji und die gezeigten Gräben, den Hōei-Ausbruch 1707, die Aira-Caldera und die Rolle von Sakurajima sowie die Bildunterschrift zum Okinawa-Trog. Prüfung: Bericht ohne offene Bewertung „falsch“ oder „widersprüchlich“, nach Korrektur und erneuter Prüfung nur der Befunde.
- [x] 3.2 mr-blue prüft die Kljutschewskaja Sopka: alle Faktenaussagen, Karte und Querschnitt, ausdrücklich die Höhe und ihre Herkunft und die Deutung der Lage am Nordende des Grabens. Prüfung: wie 3.1.
- [x] 3.3 mr-white prüft Kopfbilder, Bildnachweise und Datenquellen der drei Seiten nach Entscheidung 4. Prüfung: Bericht ohne offenen kritischen Befund; jede Lizenz ist an der Quelle oder durch eine Lizenzprüfung belegt.
- [x] 3.4 Sichtprüfung von Querschnitten und Mini-Karten aller drei Seiten per Bildschirmfoto auf Smartphone (2×) und Desktop, besonders der obere Rand bei Fuji und Kljutschewskaja Sopka, Meer und Kegel in der Aira-Caldera, die dichten Nachbarn auf Kamtschatka, die beiden Gräben auf der Fuji-Karte und Fuji nur einmal auf seiner Karte. Prüfung: Keine überlappenden Beschriftungen, keine Beschriftung auf einer Plattengrenze, alle Teile und Marker vollständig im Bild.

## 4. Tests und Review

- [x] 4.1 `npm test` grün, Zeilenabdeckung ≥ 85 %; `npm run test:scripts` grün.
- [x] 4.2 e2e-Tests durch mr-orange: Die neuen Seiten deckt der datengetriebene Test ohne neuen Code ab. mr-orange stellt die e2e-Tests nach Entscheidung 6 um (`a11y.spec.ts`, `shell.spec.ts`, `detail-page-workshop.spec.ts`, `volcano-markers.spec.ts`, `volcano-preview.spec.ts`, `volcano-display-mode.spec.ts`): Shasta als festes Beispiel, Auswahl aus den Daten, wo ein bekannter Vulkan oder ein Vulkan der Startauswahl ohne Seite nötig ist. Neue Tests gibt es nur, wenn ein Szenario dieser Change ein Verhalten verlangt, das kein bestehender Test prüft; mr-orange begründet jeden. Prüfung: `npx playwright test` grün, und kein e2e-Test setzt den Fuji als Vulkan ohne Seite voraus.
- [x] 4.3 Review durch mr-pink, alle „must“-Befunde beheben. Prüfung: `npm run lint` ohne Fehler, `ng build` ohne Warnungen, `npm run test:scripts` grün.

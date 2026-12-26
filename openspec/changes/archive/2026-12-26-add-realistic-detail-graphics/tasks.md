## 1. Grundlagen

- [x] 1.1 mr-white klärt die Rechte der Höhendaten (Terrain Tiles auf AWS samt Einzelquellen) und die nötigen Nennungen. Verifizieren: Bericht ohne offenen kritischen Befund, bevor Karten für alle Vulkane entstehen.
- [x] 1.2 Gemeinsame GLSL-Bausteine und das Rendern im Browser aus den Wissens-Skripten in `scripts/lib/` herauslösen; `esbuild` als Entwicklungsabhängigkeit eintragen. Verifizieren: `render-knowledge-images.mjs` erzeugt weiterhin dieselben Bilder.
- [x] 1.3 Prüfwerte und `scripts/detail-graphics.lock.json` nach design.md, Entscheidung 5. Verifizieren: Unit-Tests für unveränderte, geänderte und fehlende Eingaben.

## 2. Querschnitte

- [x] 2.1 Vorlagenname und Materialreihenfolge für Skript und Komponente gemeinsam bereitstellen. Verifizieren: Die bestehenden Unit-Tests der Vorlagen sind grün.
- [x] 2.2 `scripts/render-cross-sections.mjs` mit allen sechs Materialien, Schichten nach Vorlage und Grenzen zwischen gleichen Materialien. Verifizieren: Sichtprüfung je eines Vulkans pro Vorlage und des Fuji (Teile 5 und 6 unterscheidbar).
- [x] 2.3 `cross-section.ts` auf Bild mit darüberliegendem SVG umstellen; Auswahl, Nummern und Hervorhebung bleiben. Verifizieren: Unit-Tests für Auswahl per Schalter und per Klick, Bildadresse und Textalternative.
- [x] 2.4 Bilder für alle 50 Vulkane erzeugen. Verifizieren: Übersichtsbogen aller 50 durchgesehen, Prüfwerte aktuell.

## 3. Mini-Karten

- [x] 3.1 `scripts/render-map-relief.mjs`: Höhenkacheln laden und zwischenspeichern, Projektion aus `detail-map.mjs`, Schattierung, Farben, Unterscheidung von Meer und Senken. Verifizieren: Unit-Tests für Projektion, Helligkeitsgrenze und eine Senke unter null; Sichtprüfung Fuji, Santorin und Erta Ale.
- [x] 3.2 `plate-mini-map.ts` auf Relief mit Konturen umstellen; `land` aus Typ und erzeugten Kartendaten entfernen. Verifizieren: Unit-Tests für Grenzen, Zacken, Hotspot, Beschriftung und Legende sind grün, die übrigen Kartendaten unverändert.
- [x] 3.3 Reliefs für alle 50 Vulkane erzeugen. Verifizieren: Übersichtsbogen aller 50 durchgesehen, keine Datei über 170 kB, Prüfwerte aktuell.
- [x] 3.4 Höhendaten und Satellitenfarben in `COMMON_SOURCES` nennen und in der Qualitätsprüfung verlangen. Verifizieren: Die Qualitätsprüfung ist für alle 50 Seiten ohne Mangel.

## 4. Prüfung und Abschluss

- [x] 4.1 Prüfung auf fehlende und veraltete Bilder in die Unit-Tests aufnehmen; Ablauf in der Definition von mr-brown ergänzen (Englisch). Verifizieren: Ein absichtlich geänderter Umriss lässt den Test mit Vulkan und Bild fehlschlagen.
- [x] 4.2 mr-blue prüft alle Querschnitte und Karten. Verifizieren: Kein Befund „falsch“ oder „widersprüchlich“ ist offen.
- [x] 4.3 Sichtprüfung im Browser bei 375, 768 und 1280 px in beiden Sprachen für die feste Stichprobe. Verifizieren: Beschriftungen lesbar, kein waagrechtes Scrollen.
- [x] 4.4 Technische Prüfung. Verifizieren: Unit-Tests mit Zeilenabdeckung ≥ 85 %, Lint und Build ohne Fehler.
- [x] 4.5 mr-orange ergänzt die e2e-Tests zu den Specs. Verifizieren: `npx playwright test` ist grün.
- [x] 4.6 mr-pink prüft den Code. Verifizieren: Alle „must“-Befunde sind behoben und die betroffenen Tests erneut grün; „should“ und „could“ sind berichtet.

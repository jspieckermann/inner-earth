## 1. Kacheln erzeugen

- [x] 1.1 mr-white bestätigt Quellen und Wortlaut der Nennung auf Karte und Einstellungsseite. Verifizieren: Bericht ohne offenen kritischen Befund, bevor Kacheln eingecheckt werden.
- [x] 1.2 `scripts/render-globe-tiles.mjs` nach design.md, Entscheidungen 1–3 und 6, mit Rechenlogik in `scripts/lib/`. Verifizieren: Unit-Tests für Kachelraster, Überblendung am Pol, Land unter null und Helligkeitsgrenze; Mini-Karten entstehen unverändert (Prüfsummen von drei Karten gleich).
- [x] 1.3 Probelauf für Zoom 0–3 und Sichtprüfung im Browser: Startansicht, Pazifik, Anden, Antarktis, Arktis, Kaspisches Meer, Ecuador. Verifizieren: keine Streifen, Nähte oder Wolkenreste; Farben und Überhöhung stehen fest.
- [x] 1.4 Alle Kacheln für Zoom 0–5 erzeugen, Prüfwert und Test nach Entscheidung 7. Verifizieren: 1.365 Kacheln, zusammen höchstens 20 MB, keine über 60 kB; der Test schlägt bei einer fehlenden Kachel und bei geänderten Einstellungen fehl.

## 2. Karte

- [x] 2.1 Relief nach dem Laden zwischen Landfläche und Küstenlinie einhängen, mit Quellenangabe; Küsten und Grenzen zurücknehmen. Verifizieren: Unit-Tests für Reihenfolge, Einblenden, reduzierte Bewegung und Quellenangabe.
- [x] 2.2 Atmosphäre und Sternenhintergrund. Verifizieren: Unit-Test für das Ausblenden nach Zoom; Sichtprüfung auf Globus und flacher Karte.
- [x] 2.3 Kontraste gegen die Helligkeitsgrenze und den Atmosphärenrand prüfen. Verifizieren: `map-support.spec.ts` rechnet Linien ≥ 3:1 und Texte ≥ 4,5:1.
- [x] 2.4 Cache-Regel für die Kacheln in `public/_headers` und Beschreibung in `public/data/README.md`. Verifizieren: Der Build enthält Regel und Kacheln.

## 3. Quellen und Konzept

- [x] 3.1 Höhendaten und Satellitenfarben im Abschnitt „Quellen“ der Einstellungen, deutsch und englisch. Verifizieren: Unit-Test für Namen, Lizenz und Links.
- [x] 3.2 `concepts/01-weltkarte.md`: Aussehen der Kugel beschreiben, Ebene „Satellit / Gelände“ entfernen. Verifizieren: keine Technik und kein Versionsverlauf im Text.

## 4. Prüfung und Abschluss

- [x] 4.1 mr-blue prüft das Relief fachlich (Gräben, Rücken, Seen, Eis, Senken). Verifizieren: Kein Befund „falsch“ oder „widersprüchlich“ ist offen.
- [x] 4.2 Sichtprüfung bei 375, 768 und 1280 px in beiden Sprachen, mit und ohne Ebenen, auf allen vier Zoomstufen. Verifizieren: Quellenangabe verdeckt nichts, kein waagrechtes Scrollen.
- [x] 4.3 Messung vor und nach der Änderung: geladene Datenmenge beim Start und Bildrate beim Drehen, auch mit gedrosselter Rechenleistung. Verifizieren: Relief beim Start höchstens 1,5 MB; Bildrate höchstens 10 % niedriger.
- [x] 4.4 Technische Prüfung. Verifizieren: Unit-Tests mit Zeilenabdeckung ≥ 85 %, Skripttests, Lint und Build ohne Fehler.
- [x] 4.5 mr-orange ergänzt die e2e-Tests: Relief geladen, Relief nicht erreichbar, keine fremden Server, Quellenangabe. Verifizieren: `npx playwright test` ist grün und höchstens 10 % langsamer.
- [x] 4.6 mr-pink prüft den Code. Verifizieren: Alle „must“-Befunde sind behoben und die betroffenen Tests erneut grün; „should“ und „could“ sind berichtet.

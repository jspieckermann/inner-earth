## 1. Grundlagen

- [x] 1.1 `LabeledGraphic` aus `MagmaLavaGraphic` herauslösen (design.md, Entscheidung 3) und dort verwenden. Verifizieren: Die bestehenden Unit-Tests der Grafiken sind unverändert grün; Screenshots von Kapitel 1 vorher und nachher sind gleich.
- [x] 1.2 Sprung zum Abschnitt in `KnowledgeChapterPage` (design.md, Entscheidung 2). Verifizieren: Unit-Tests für vorhandenen, unbekannten und gewechselten Abschnitt an Kapitel 1, einschließlich Fokus auf der Überschrift.

## 2. Bilder

- [x] 2.1 Szenen `rift`, `subduction` (große Fassung) und `hotspot` in `scripts/lib/knowledge-scenes.mjs` anlegen und in 800 und 1600 px nach `public/images/knowledge/how-volcanoes-form/` rendern. Verifizieren: Sichtprüfung der Bilder; keine durchgehende Magmaschicht unter den Platten; das kleine Übersichtsbild ist unverändert.
- [x] 2.2 `scripts/render-plate-map.mjs` schreiben und die Plattenkarte rendern (design.md, Entscheidung 5). Verifizieren: Test unter `scripts/` für die Umrechnung der Koordinaten samt Schnitt bei 30° W; im Bild liegt eine Grenze durch Island und der Feuerring zusammenhängend.
- [x] 2.3 Kopfbild auswählen und in 800 und 1600 px ablegen, mit Alternativtext und Nachweis. Verifizieren: mr-white bewertet Kopfbild, Plattendaten und GVP-Daten in der Karte als unkritisch, bevor die Bilder eingecheckt werden.

## 3. Kapitel 2

- [x] 3.1 Die vier Grafiken als Datensätze für `LabeledGraphic` mit Textalternative, Beschriftungen und Hinweis zum Maßstab in de/en, die Plattenkarte mit Legende; `ChapterGraphic` und `@switch` erweitern. Verifizieren: Unit-Tests für zugänglichen Namen und Beschriftungen in beiden Sprachen.
- [x] 3.2 Texte in `content/how-volcanoes-form.ts` auf Deutsch und Englisch schreiben, nach den Richtwerten in design.md, Entscheidung 7, und mit Quellen belegt. Verifizieren: `chapterContentProblems` liefert für das Kapitel keinen Mangel.
- [x] 3.3 Kapitel in `KNOWLEDGE_CHAPTERS` als fertig eintragen. Verifizieren: Unit-Tests für Übersicht (Link und Lesezeit) und Reihenfolge der Überschriften des Kapitels; bestehende Tests, die es als „folgt“ erwarten, sind angepasst.

## 4. Verknüpfungen

- [x] 4.1 `articleSection` in `KnowledgeBridgeContent` und `KnowledgeBridge` ergänzen. Verifizieren: Unit-Test für Links mit und ohne Abschnitt.
- [x] 4.2 Alle 45 Brücken zum Thema „Plattentektonik“ nach design.md, Entscheidung 6, verlinken. Verifizieren: Erweiterter Strukturtest über alle Detailseiten: jeder Abschnitt existiert, keine Brücke „Plattentektonik“ ohne Link.
- [x] 4.3 Links der Kartenebenen auf die Abschnitte `plate-tectonics` und `subduction` setzen. Verifizieren: `map-layer-panel.spec.ts` prüft beide Adressen.

## 5. Prüfung und Abschluss

- [x] 5.1 mr-blue prüft Texte, Zahlen, Grafiken und Plattenkarte sowie die Zuordnung der 45 Brücken. Verifizieren: Kein Befund „falsch“ oder „widersprüchlich“ ist offen.
- [x] 5.2 Sichtprüfung von Übersicht und Kapitel bei 375, 768 und 1280 px in beiden Sprachen. Verifizieren: Screenshots zeigen kein waagrechtes Scrollen und lesbare Beschriftungen in den Grafiken.
- [x] 5.3 Technische Prüfung. Verifizieren: `npm test` mit Zeilenabdeckung ≥ 85 %, `npm run test:scripts`, `npm run lint` und `npm run build` sind ohne Fehler, und der Kapitelinhalt liegt nicht im Start-Bundle.
- [x] 5.4 mr-orange schreibt die e2e-Tests zu den Specs und passt `e2e/volcano-knowledge.spec.ts`, `e2e/map-layers.spec.ts` und `e2e/a11y.spec.ts` an. Verifizieren: `npx playwright test` ist grün.
- [x] 5.5 mr-pink prüft den Code. Verifizieren: Alle „must“-Befunde sind behoben und die betroffenen Tests erneut grün; „should“ und „could“ sind berichtet.

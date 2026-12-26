## 1. Gemeinsame Bausteine

- [x] 1.1 `DetailSources`, den Typ `DetailSource` und `detailImageLoader` nach `shared/` verschieben und die Importe anpassen. Verifizieren: Die bestehenden Unit-Tests der Detailseite sind ohne inhaltliche Änderung grün.
- [x] 1.2 `PartPicker` aus `CrossSectionView` nach `shared/` herauslösen (Schalterreihe, `model()` für die Auswahl, `aria-live`-Erklärung) und im Querschnitt verwenden. Verifizieren: Neuer Unit-Test für Auswahl und Erklärung; die bestehenden Unit-Tests des Querschnitts und `e2e/volcano-detail.spec.ts` sind unverändert grün.
- [x] 1.3 In `app.ts` die Scrollposition von `<main>` beim Seitenwechsel zurücksetzen (design.md, Entscheidung 8). Verifizieren: Unit-Tests für Pfadwechsel, reinen Fragmentwechsel und „Zurück“ im Browser.

## 2. Bereich und Übersicht

- [x] 2.1 Typen für Kapitel und die Liste `KNOWLEDGE_CHAPTERS` mit allen acht Einträgen in de/en anlegen, dazu die Wörterbuchschlüssel für feste Beschriftungen. Verifizieren: Unit-Test für Reihenfolge und beide Sprachen; `ng build` ohne Typfehler.
- [x] 2.2 `ChapterThumb` mit acht kleinen Bildern, je eines pro Eintrag. Verifizieren: Unit-Test, dass jeder Eintrag aus `KNOWLEDGE_CHAPTERS` ein eigenes Bild hat und es für Screenreader ausgeblendet ist.
- [x] 2.3 `KnowledgeOverviewPage`: nummerierte Einträge mit kleinem Bild, Link und Lesezeit bei fertigen Kapiteln, sonst „folgt“ ohne Link. Verifizieren: Unit-Tests in de/en für beide Arten von Einträgen.
- [x] 2.4 `knowledge.routes.ts` mit Übersicht, Kapitelroute (`canMatch`) und „nicht gefunden“ anlegen und in `app.routes.ts` per `loadChildren` einbinden. Verifizieren: Unit-Tests für `/knowledge`, ein fertiges und ein unbekanntes Kapitel; `app.spec.ts` ist angepasst.

## 3. Kapitel 1: Inhalt

- [x] 3.1 Texte für „Die Erde von innen“ in `content/inside-the-earth.ts` auf Deutsch und Englisch schreiben, nach den Richtwerten in design.md, Entscheidung 6, und mit Quellen belegt. Verifizieren: Der Strukturtest aus 3.2 ist grün.
- [x] 3.2 Strukturtest nach design.md, Entscheidung 9, einschließlich der Prüfung aller `articlePath`. Verifizieren: Der Test läuft über alle fertigen Kapitel, und ein absichtlich kaputtes Testobjekt schlägt fehl.
- [x] 3.3 Kopfbild auswählen, in 800 und 1600 px unter `public/images/knowledge/inside-the-earth/` ablegen, Alternativtext und Nachweis ergänzen. Verifizieren: mr-white bewertet Herkunft und Lizenz als unkritisch, bevor das Bild eingecheckt wird.

## 4. Kapitel 1: Grafiken und Seite

- [x] 4.1 `EarthLayersGraphic` mit vier wählbaren Schalen, Vorauswahl „Kruste“ und Hinweis zum Maßstab. Verifizieren: Unit-Tests für Vorauswahl, Auswahl per Schalter und Klick ins Bild, Hervorhebung und Beschriftung in de/en.
- [x] 4.2 `EarthHeatGraphic` und `MagmaLavaGraphic` mit Textalternative und Beschriftungen in de/en. Verifizieren: Unit-Tests für den zugänglichen Namen und die Beschriftungen in beiden Sprachen.
- [x] 4.3 `KnowledgeChapterPage` mit dem festen Aufbau, aufklappbaren Vertiefungen, Beispielvulkanen, Quellen, Browsertitel und Hinweis bei Ladefehler. Verifizieren: Unit-Tests für Reihenfolge der Überschriften, genau ein `h1`, zugeklappte Vertiefungen, Links zu den Detailseiten, Setzen und Löschen des Titels und den Ladefehler.
- [x] 4.4 In `content/chimborazo.ts` den `articlePath` der Brücke „Aufbau der Erde“ setzen. Verifizieren: Unit-Test, dass die Brücke auf `/knowledge/inside-the-earth` verlinkt.

## 5. Prüfung und Abschluss

- [x] 5.1 mr-blue prüft Texte, Zahlen und Grafiken des Kapitels und die kleinen Bilder der Übersicht. Verifizieren: Kein Befund „falsch“ oder „widersprüchlich“ ist offen.
- [x] 5.2 Sichtprüfung von Übersicht und Kapitel bei 375, 768 und 1280 px in beiden Sprachen. Verifizieren: Screenshots zeigen kein waagrechtes Scrollen und lesbare Beschriftungen in den Grafiken.
- [x] 5.3 Technische Prüfung. Verifizieren: `npm test` mit Zeilenabdeckung ≥ 85 %, `npm run lint` und `npm run build` sind ohne Fehler, und Kapitelinhalt und Grafiken liegen nicht im Start-Bundle.
- [x] 5.4 mr-orange schreibt die e2e-Tests zu den Specs und passt `e2e/shell.spec.ts` (Platzhalter) und `e2e/a11y.spec.ts` (Kapitel) an. Verifizieren: `npx playwright test` ist grün.
- [x] 5.5 mr-pink prüft den Code. Verifizieren: Alle „must“-Befunde sind behoben und die betroffenen Tests erneut grün; „should“ und „could“ sind berichtet.

## 6. Realistischere Bilder

- [x] 6.1 Kapitelgrafiken als detaillierte Renderings mit SVG-Beschriftung darüber; die Nummer 1 zeigt auf die Kruste. Verifizieren: Unit-Test, dass der Zeigestrich in der Kruste endet; Screenshots bei 375 und 1280 px.
- [x] 6.2 Kleine Bilder der Übersicht durch gemeinfreie Fotos und Renderings ersetzen, mit Bildnachweis. Verifizieren: mr-white bewertet die neuen Bilder als unkritisch, Screenshots bei 375 und 1280 px.
- [x] 6.3 mr-blue prüft die neuen Bilder fachlich; Unit-Tests, Lint, Build und die betroffenen e2e-Tests laufen erneut. Verifizieren: Kein Befund „falsch“ ist offen, alles ist grün.

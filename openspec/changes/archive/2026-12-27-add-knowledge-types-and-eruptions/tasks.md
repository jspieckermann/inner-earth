## 1. Grundlagen

- [x] 1.1 `ChapterSection.graphic` nimmt Grafikdaten direkt auf (design.md, Entscheidung 1); Kapitel 2 darauf umstellen und die feste Einbindung aus `KnowledgeChapterPage` entfernen. Verifizieren: Die Tests von Kapitel 1 und 2 sind grün; Screenshots von Kapitel 2 vorher und nachher sind gleich.

## 2. Bilder

- [x] 2.1 `scripts/lib/type-sections.mjs` und `scripts/render-type-sections.mjs` anlegen und die sechs Schnitte der Vulkantypen in 800 und 1600 px nach `public/images/knowledge/volcano-types/` rendern (design.md, Entscheidung 3). Verifizieren: Sichtprüfung der sechs Bilder; `npm run test:scripts` ist grün, die Bilder der Detailseiten sind unverändert.
- [x] 2.2 Szenen `magma-and-gas` und `eruption-types` in `scripts/lib/knowledge-scenes.mjs` anlegen und nach `public/images/knowledge/how-volcanoes-erupt/` rendern (design.md, Entscheidung 4). Verifizieren: Sichtprüfung; beide Fälle und alle vier Ausbruchsarten sind ohne Beschriftung unterscheidbar.
- [x] 2.3 Szene `eruption-size` mit berechneten Kugeldurchmessern anlegen und rendern. Verifizieren: Test unter `scripts/` prüft, dass der Rauminhalt je Stufe um den Faktor 10 wächst und alle Kugeln ins Bild passen.
- [x] 2.4 Zwei Kopfbilder auswählen und in 800 und 1600 px ablegen, mit Alternativtext und Nachweis (design.md, Entscheidung 7). Verifizieren: mr-white bewertet beide Bilder als unkritisch, bevor sie eingecheckt werden.

## 3. Kapitel 3 „Vulkantypen“

- [x] 3.1 Grafikdaten der sechs Schnitte mit Textalternative, Beschriftungen und Hinweis zum Maßstab in de/en. Verifizieren: Unit-Tests für zugänglichen Namen und Beschriftungen in beiden Sprachen.
- [x] 3.2 Texte in `content/volcano-types.ts` auf Deutsch und Englisch schreiben, nach den Richtwerten in design.md, Entscheidung 5, und mit Quellen belegt. Verifizieren: `chapterContentProblems` liefert für das Kapitel keinen Mangel.
- [x] 3.3 Kapitel in `KNOWLEDGE_CHAPTERS` als fertig eintragen. Verifizieren: Unit-Tests für Link und Lesezeit in der Übersicht und für die Reihenfolge der Überschriften; Tests, die das Kapitel als „folgt“ erwarten, sind angepasst.
- [x] 3.4 In `concepts/03-vulkanwissen.md`, Kapitel 3, den Punkt „Schlackenkegel“ zu „Schlackenkegel und Lavadom“ ergänzen. Verifizieren: Die Liste im Konzept entspricht den sechs Abschnitten des Kapitels.

## 4. Kapitel 4 „Wie ein Vulkan ausbricht“

- [x] 4.1 Grafikdaten der drei Grafiken mit Textalternative, Beschriftungen bzw. Namensliste und Hinweis in de/en. Verifizieren: Unit-Tests für zugänglichen Namen, die vier Ausbruchsarten und die fünf VEI-Stufen mit Beispiel in beiden Sprachen.
- [x] 4.2 Texte in `content/how-volcanoes-erupt.ts` auf Deutsch und Englisch schreiben, nach den Richtwerten in design.md, Entscheidung 5, und mit Quellen belegt. Verifizieren: `chapterContentProblems` liefert für das Kapitel keinen Mangel.
- [x] 4.3 Kapitel in `KNOWLEDGE_CHAPTERS` als fertig eintragen. Verifizieren: Unit-Tests für Link und Lesezeit in der Übersicht und für die Reihenfolge der Überschriften.

## 5. Wissens-Brücken

- [x] 5.1 42 Brücken nach der Tabelle in design.md, Entscheidung 6, verlinken und die sieben Themen berichtigen. Verifizieren: Erweiterter Strukturtest über alle Detailseiten: Jede Brücke mit einem der vier Themen hat einen vorhandenen Abschnitt, 43 Brücken bleiben ohne Link.
- [x] 5.2 Unit-Test der Brücke ohne Link auf eine Brücke mit noch offenem Thema umstellen. Verifizieren: `detail-sections.spec.ts` ist grün und prüft weiterhin beide Fälle.

## 6. Prüfung und Abschluss

- [x] 6.1 mr-blue prüft Texte, Zahlen und Grafiken beider Kapitel, die Zuordnung der 42 Brücken und Widersprüche zu den Detailseiten. Verifizieren: Kein Befund „falsch“ oder „widersprüchlich“ ist offen.
- [x] 6.2 Sichtprüfung von Übersicht und beiden Kapiteln bei 375, 768 und 1280 px in beiden Sprachen. Verifizieren: Screenshots zeigen kein waagrechtes Scrollen und lesbare Beschriftungen in den Grafiken.
- [x] 6.3 Technische Prüfung. Verifizieren: `npm test` mit Zeilenabdeckung ≥ 85 %, `npm run test:scripts`, `npm run lint` und `npm run build` sind ohne Fehler, und die Kapitelinhalte liegen nicht im Start-Bundle.
- [x] 6.4 mr-orange schreibt die e2e-Tests zu den Specs und passt `e2e/volcano-knowledge.spec.ts`, `e2e/volcano-detail.spec.ts` und `e2e/a11y.spec.ts` an. Verifizieren: `npx playwright test` ist grün.
- [x] 6.5 mr-pink prüft den Code. Verifizieren: Alle „must“-Befunde sind behoben und die betroffenen Tests erneut grün; „should“ und „could“ sind berichtet.

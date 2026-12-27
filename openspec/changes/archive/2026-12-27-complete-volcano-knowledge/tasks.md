## 1. Grundlagen

- [x] 1.1 Jede Szene in `scripts/lib/knowledge-scenes.mjs` nennt ihren Zielordner (design.md, Entscheidung 3). Verifizieren: Test unter `scripts/`, dass jede Szene einen Ordner hat; ein Probelauf ohne `--out` schreibt eine Szene von Kapitel 4 an ihren Platz, das Bild ist unverändert.

## 2. Kapitel 5 „Was ein Vulkan ausstößt“

- [x] 2.1 Szenen `ejecta`, `gases`, `pyroclastic-flow` und `lahar` anlegen und rendern. Verifizieren: Sichtprüfung; Größenklassen, Glutlawine und Lahar sind ohne Beschriftung unterscheidbar.
- [x] 2.2 Grafikdaten mit Textalternative, Beschriftungen und Hinweis in de/en. Verifizieren: Unit-Tests für zugänglichen Namen und die drei Größenklassen in beiden Sprachen.
- [x] 2.3 Texte auf Deutsch und Englisch nach design.md, Entscheidung 2, mit Quellen und Kopfbild; Kapitel als fertig eintragen. Verifizieren: `chapterContentProblems` liefert keinen Mangel, Tests zur Übersicht und zur Reihenfolge der Überschriften sind grün.

## 3. Kapitel 6 „Gefahren & Schutz“

- [x] 3.1 Skala der Reichweiten als getestete Funktion; Szenen `reach`, `monitoring`, `forecasting` und `safety` anlegen und rendern. Verifizieren: Test der Balkenlängen und Achsenbeschriftung; Sichtprüfung.
- [x] 3.2 Grafikdaten in de/en mit Hinweis zur ungleichmäßigen Skala. Verifizieren: Unit-Tests für die vier Gefahren und mindestens vier Messverfahren in beiden Sprachen.
- [x] 3.3 Texte mit Quellen und Kopfbild; Hinweise zum Ernstfall nur aus Behördenquellen; Kapitel als fertig eintragen. Verifizieren: `chapterContentProblems` liefert keinen Mangel; Unit-Test, dass der Hinweis auf die örtlichen Behörden im Grundtext steht.

## 4. Kapitel 7 „Vulkane und wir“

- [x] 4.1 Umrisse von Olympus Mons und Everest als getestete Funktion; Szenen `soils`, `geothermal`, `climate` und `olympus-mons` anlegen und rendern. Verifizieren: Test, dass beide Höhen im selben Maßstab stehen; Sichtprüfung.
- [x] 4.2 Weltkarte `myths-map` aus dem vorhandenen Zeichner der Plattenkarte rendern. Verifizieren: Test, dass die Markierungen an den Koordinaten der Vulkane liegen; die Plattenkarte von Kapitel 2 ist unverändert.
- [x] 4.3 Grafikdaten in de/en. Verifizieren: Unit-Tests für zugängliche Namen, die Figuren der Mythenkarte und die Höhenangaben.
- [x] 4.4 Texte mit Quellen und Kopfbild; Kapitel als fertig eintragen. Verifizieren: `chapterContentProblems` liefert keinen Mangel.
- [x] 4.5 mr-white prüft die drei Kopfbilder und alle neuen Bildquellen. Verifizieren: Alle sind als unkritisch bewertet, bevor sie eingecheckt werden.

## 5. Wissens-Brücken

- [x] 5.1 43 Brücken nach design.md, Entscheidung 11, verlinken und ihre Themen angleichen. Verifizieren: Erweiterter Strukturtest: Jede Brücke hat Pfad und vorhandenen Abschnitt (oder bewusst das ganze Kapitel), jedes Thema zeigt auf genau ein Kapitel.
- [x] 5.2 `articlePath` zur Pflicht machen; „Artikel folgt“ aus Komponente, Texten und Tests entfernen. Verifizieren: Build und `detail-sections.spec.ts` sind grün, die Texte kommen im Code nicht mehr vor.

## 6. Glossarseite

- [x] 6.1 Glossardaten mit etwa 60 Begriffen in de/en samt Formen und Linkzielen anlegen (design.md, Entscheidung 6). Verifizieren: Strukturtest für Vollständigkeit, genau einen Satz, eindeutige Formen, vorhandene Ziele und die Pflichtbegriffe der Spec.
- [x] 6.2 Seite `/knowledge/glossary` mit Buchstabenleiste, Links in die Kapitel, Quellen und Sprung zu Buchstabe und Begriff. Verifizieren: Unit-Tests für Sortierung in beiden Sprachen, Fokus nach dem Sprung und Links.
- [x] 6.3 Übersicht: Glossar mit Anzahl der Begriffe verlinken; `article` der Kapitel zur Pflicht machen und „folgt“ entfernen. Verifizieren: Unit-Test, dass alle acht Einträge verlinkt sind.

## 7. Begriffe im Text

- [x] 7.1 Funktion zum Erkennen der Begriffe (design.md, Entscheidung 7). Verifizieren: Unit-Tests für gebeugte Formen, Teilwörter, Bindestrich, längsten Treffer, erstes Vorkommen, Ausnahme des erklärenden Abschnitts und unveränderten Text.
- [x] 7.2 Begriff mit Popover (design.md, Entscheidung 8). Verifizieren: Unit-Tests für `aria-expanded`, Inhalt und Schließen; im Browser geprüft: Escape, Klick daneben, Tab zum Link, Lage am Rand bei 375 px.
- [x] 7.3 Glossardaten beim ersten Bedarf laden. Verifizieren: Unit-Tests für Anzeige vor dem Laden und bei Fehler; der Build zeigt die Glossardaten nicht im Start-Bundle.
- [x] 7.4 In Kapiteln, Detailseiten samt Brücken, Ebenen-Erklärungen und beim Vulkantyp der Vorschau-Karte einsetzen. Verifizieren: Unit-Tests je Ort; Überschriften, Links und Grafiken bleiben unmarkiert; Escape schließt auf der Karte nur die Erklärung.
- [x] 7.5 Alle Treffer in beiden Sprachen auflisten und durchsehen, falsche Formen streichen. Verifizieren: Kein falscher Treffer in der Liste; der Strukturtest enthält die gestrichenen Mehrdeutigkeiten als Gegenbeispiele.

## 8. Karte nach Typ

- [x] 8.1 Typfilter aus der Adresse in `WorldMap` (design.md, Entscheidung 9). Verifizieren: Unit-Tests für gültigen und ungültigen Typ, Einschalten von „Alle Vulkane“, Anzahlen, Ladefehler, Schließen einer unpassenden Vorschau und unveränderten Ausschnitt.
- [x] 8.2 Leiste mit Typ, Anzahl und Knopf zum Aufheben. Verifizieren: Unit-Tests für Ansage, Fokus und Adresse nach dem Aufheben; Screenshots bei 375, 768 und 1280 px ohne Überdeckung.
- [x] 8.3 `mapType` und Link „Zeig mir alle …“ in den sechs Abschnitten von Kapitel 3 (design.md, Entscheidung 10). Verifizieren: Unit-Tests für Namen und Ziel in beiden Sprachen.

## 9. Prüfung und Abschluss

- [x] 9.1 mr-blue prüft Texte, Zahlen und Grafiken der drei Kapitel, alle Glossarsätze, die Zuordnung der 43 Brücken und Widersprüche zu den Detailseiten. Verifizieren: Kein Befund „falsch“ oder „widersprüchlich“ ist offen.
- [x] 9.2 Sichtprüfung der neuen Kapitel, des Glossars, der drei textreichsten Detailseiten und der gefilterten Karte bei 375, 768 und 1280 px in beiden Sprachen. Verifizieren: kein waagrechtes Scrollen, lesbare Beschriftungen, zurückhaltende Kennzeichnung der Begriffe.
- [x] 9.3 Technische Prüfung. Verifizieren: `npm test` mit Zeilenabdeckung ≥ 85 %, `npm run test:scripts`, `npm run lint` und `npm run build` sind ohne Fehler; Kapitel und Glossar liegen nicht im Start-Bundle.
- [x] 9.4 mr-orange schreibt die e2e-Tests zu den Specs, passt bestehende an und führt nur die betroffenen Dateien aus. Verifizieren: Diese Dateien sind grün, und jede Abweichung von der Spec ist behoben.
- [x] 9.5 mr-pink prüft den Code. Verifizieren: Alle „must“-Befunde sind behoben; „should“ und „could“ sind berichtet.
- [x] 9.6 Einmal die vollständige e2e-Suite nach allen Korrekturen. Verifizieren: `npx playwright test` ist grün.

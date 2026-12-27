## Why

Nach dem Aufbau der Erde und der Entstehung von Vulkanen fehlt der nächste Schritt: Warum sehen Vulkane so verschieden aus, und warum fließen die einen, während andere explodieren? 42 Wissens-Brücken auf den Detailseiten erklären bereits Begriffe dazu, enden aber mit „Artikel folgt“.

## What Changes

- **Kapitel 3 „Vulkantypen“ unter `/knowledge/volcano-types`** mit sechs Abschnitten: Schildvulkan, Schichtvulkan, Schlackenkegel und Lavadom, Caldera und Supervulkan, Spaltenvulkan, Unterwasservulkan. Zu jedem Typ gibt es einen beschrifteten Schnitt.
- **Kapitel 4 „Wie ein Vulkan ausbricht“ unter `/knowledge/how-volcanoes-erupt`** mit drei Abschnitten:
  1. **Warum es fließt oder knallt:** Gas und Zähigkeit des Magmas
  2. **Ausbruchsarten:** hawaiianisch, strombolianisch, vulkanianisch, plinianisch
  3. **Wie stark ist ein Ausbruch?** der Vulkanexplosivitätsindex (VEI) mit einem maßstäblichen Größenvergleich
- Beide Kapitel haben den festen Aufbau der Kapitel 1 und 2 und sind in je höchstens 5 Minuten lesbar.
- **Lavadom zusätzlich zum Konzept:** Das Konzept nennt ihn in Kapitel 3 nicht. Die Karte führt ihn aber als Typ, und vier Detailseiten erklären ihn. Das Konzept wird entsprechend ergänzt.
- **Wissens-Brücken mit Link:** 42 Brücken führen in den passenden Abschnitt. Bei sechs davon und bei einer Brücke ohne Link (Kilimandscharo, „Ruhend oder erloschen?“) wird das genannte Thema berichtigt.
- Alle Texte auf Deutsch und Englisch. mr-blue prüft die Fachaussagen, mr-white die Bildrechte.

**Nicht Teil dieser Änderung:**
- „Zeig mir alle Schildvulkane“: Die Karte hat noch keinen Filter. Er ist eine eigene Änderung.
- Kapitel 5–7, Glossar, Glossar-Tooltips und Quizrunden. Was ein Ausbruch ausstößt und wie gefährlich das ist, reißt Kapitel 4 nur an.
- Animationen. Die Grafiken sind wie bisher stehende Bilder.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities
- `volcano-knowledge`: Die Kapitel „Vulkantypen“ und „Wie ein Vulkan ausbricht“ kommen hinzu; die Übersicht verlinkt sie.
- `volcano-detail-page`: Brücken zu Vulkantypen, Ausbruchsarten, Ausbruchsstärke und zum Aufbau eines Vulkans sind verlinkt.
- `app-shell`: Die axe-Prüfung umfasst die beiden neuen Kapitel.

## Impact

- **Code:**
  - `src/app/features/knowledge/`: zwei Inhalte, neun Grafiken, Kapitelliste, Einbindung der Grafiken in die Kapitelseite
  - `src/app/features/volcano-detail/content/`: Linkziel und teils Thema der Brücken
- **Skripte:** Bilder der Vulkantypen aus dem vorhandenen Zeichner der Querschnitte, drei neue Szenen für Kapitel 4
- **Assets:** Kopfbilder und Grafiken unter `public/images/knowledge/volcano-types/` und `…/how-volcanoes-erupt/`
- **Konzept:** `concepts/03-vulkanwissen.md`, Kapitel 3
- **Tests:** Bestehende Unit- und e2e-Tests, die die Kapitel als „folgt“ oder die Brücke von Santorin ohne Link erwarten, werden angepasst.
- **Abhängigkeiten:** keine neuen

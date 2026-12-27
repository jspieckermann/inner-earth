## Why

Warum liegen Vulkane gerade dort, wo sie liegen? Das ist die Kernfrage des Wissensbereichs, und Kapitel 2 „Wie entsteht ein Vulkan?“ trägt laut Konzept den Hauptteil der Antwort. Es fehlt noch: 45 der 50 Detailseiten nennen in einer Wissens-Brücke das Thema „Plattentektonik“ mit dem Zusatz „Artikel folgt“, und die Kartenebenen verlinken nur auf die Kapitelübersicht.

## What Changes

- **Kapitel 2 „Wie entsteht ein Vulkan?“ unter `/knowledge/how-volcanoes-form`**, im festen Aufbau von Kapitel 1 und in höchstens 5 Minuten lesbar, mit vier Abschnitten:
  1. **Das Puzzle der Erdoberfläche:** Platten, ihre Bewegung und die drei Orte, an denen Vulkane entstehen; mit einer Weltkarte der Platten und Vulkane
  2. **Wo Platten auseinanderdriften:** am Beispiel Island
  3. **Wo eine Platte abtaucht:** am Beispiel Japan und Anden, mit dem Pazifischen Feuerring
  4. **Über einem Hotspot:** am Beispiel Hawaii
- **Vertiefungen** erklären auch die Fälle, auf die Detailseiten verweisen: Grabenbrüche, zusammenstoßende Kontinente und Vulkane, deren Ursache nicht geklärt ist.
- **Wissens-Brücken mit Link:** Alle Brücken zum Thema „Plattentektonik“ führen in den passenden Abschnitt des Kapitels.
- **Kartenebenen mit Ziel:** „Mehr im Bereich Vulkanwissen“ öffnet bei den tektonischen Platten Abschnitt 1, beim Feuerring Abschnitt 3.
- **Links direkt zu einem Abschnitt:** Ein Kapitel lässt sich an einem bestimmten Abschnitt öffnen.
- Alle Texte auf Deutsch und Englisch. mr-blue prüft die Fachaussagen, mr-white die Bild- und Datenrechte.

**Nicht Teil dieser Änderung:**
- Kapitel 3–7, Glossar und Glossar-Tooltips. Fachbegriffe erklärt das Kapitel im Text.
- „Zeig mir alle …“ auf der Karte; die Karte hat noch keinen Filter.
- Die Quizrunde zum Kapitel.
- Animationen. Die Grafiken sind wie in Kapitel 1 stehende Bilder.

## Capabilities

### New Capabilities

Keine.

### Modified Capabilities
- `volcano-knowledge`: Kapitel „Wie entsteht ein Vulkan?“ kommt hinzu; ein Kapitel lässt sich an einem Abschnitt öffnen.
- `volcano-detail-page`: Eine Wissens-Brücke führt in den Abschnitt, der ihr Thema erklärt.
- `map-layers`: Der Link in der Erklärung einer Ebene führt in den passenden Abschnitt statt in die Übersicht.
- `app-shell`: Ein Seitenwechsel beginnt oben, außer der Link zeigt auf einen Abschnitt; die axe-Prüfung umfasst das neue Kapitel.

## Impact

- **Code:**
  - `src/app/features/knowledge/`: Inhalt, vier Grafiken, Kapitelliste, Sprung zum Abschnitt
  - `src/app/features/volcano-detail/`: Wissens-Brücke und 45 Inhaltsdateien (nur Linkziel)
  - `src/app/features/map/map-layer-panel.ts`: Linkziel
- **Skripte:** neue Szenen in `scripts/lib/knowledge-scenes.mjs`, ein Skript für die Plattenkarte
- **Assets:** Kopfbild und Grafiken unter `public/images/knowledge/how-volcanoes-form/`
- **Tests:** Bestehende Unit- und e2e-Tests, die das Kapitel als „folgt“ oder Links auf `/knowledge#…` erwarten, werden angepasst.
- **Abhängigkeiten:** keine neuen

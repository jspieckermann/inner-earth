## Why

Vier der acht Einträge im Vulkanwissen stehen noch auf „folgt“, und 43 Wissens-Brücken der Detailseiten enden mit „Artikel folgt“. Außerdem verspricht das Konzept, dass jeder Fachbegriff anklickbar ist und Kapitel die Karte gefiltert öffnen. Beides fehlt noch. Mit dieser Änderung ist der Wissensbereich vollständig.

## What Changes

- **Kapitel 5 „Was ein Vulkan ausstößt“** (`/knowledge/what-volcanoes-eject`): Lava, Asche und Brocken; Gase; Glutlawinen; Lahare.
- **Kapitel 6 „Gefahren & Schutz“** (`/knowledge/hazards`): welche Gefahren es gibt und wie weit sie reichen, Überwachung, Vorhersage, Verhalten im Ernstfall.
- **Kapitel 7 „Vulkane und wir“** (`/knowledge/volcanoes-and-us`): Böden, Erdwärme, Klima, Mythen, Vulkane auf anderen Himmelskörpern.
- **Glossar** (`/knowledge/glossary`): etwa 60 Fachbegriffe von A bis Z in je einem Satz, wo möglich mit Link zum erklärenden Kapitel.
- **Glossar-Erklärungen in der ganzen App:** Fachbegriffe in Kapiteln, Detailseiten, Vorschau-Karte und Ebenen-Erklärungen sind antippbar und zeigen ihren Glossarsatz.
- **„Zeig mir alle …“:** Die Abschnitte im Kapitel „Vulkantypen“ öffnen die Weltkarte, die dann nur Vulkane dieses Typs zeigt. Der Filter ist sichtbar und mit einem Klick aufgehoben.
- **Wissens-Brücken:** Alle 43 offenen Brücken führen in den passenden Abschnitt. Uneinheitliche Themennamen werden angeglichen. Die Kennzeichnungen „folgt“ und „Artikel folgt“ entfallen.
- Alle Texte auf Deutsch und Englisch. mr-blue prüft die Fachaussagen, mr-white die Bildrechte.

**Nicht Teil dieser Änderung:**
- **Quizrunden je Kapitel:** Sie gehören zu „Entdecken & Spielen“ und laut Roadmap zu Phase 3.
- **Weitere Kartenfilter und Suche** (Status, Kontinent, Höhe) und ein Filter in den Kartenoptionen. Hier entsteht nur der Typfilter, den ein Kapitel setzt.
- **Animationen:** Die Grafiken sind wie bisher stehende Bilder.

## Capabilities

### New Capabilities
- `glossary`: Glossarseite von A bis Z und antippbare Fachbegriffe mit kurzer Erklärung in der ganzen App.
- `map-type-filter`: Die Weltkarte zeigt auf Wunsch nur Vulkane eines Typs, geöffnet über eine Adresse und jederzeit aufhebbar.

### Modified Capabilities
- `volcano-knowledge`: Kapitel 5, 6 und 7 kommen hinzu, alle Einträge der Übersicht sind verlinkt, Kapitel 3 führt auf die gefilterte Karte.
- `volcano-detail-page`: Jede Wissens-Brücke ist verlinkt.
- `app-shell`: Die axe-Prüfung umfasst die neuen Seiten.

## Impact

- **Code:**
  - `src/app/features/knowledge/`: drei Inhalte, 13 Grafiken, Glossarseite, Kapitelliste
  - `src/app/shared/`, `src/app/core/`: Glossardaten und Anzeige der Fachbegriffe
  - `src/app/features/map/`: Typfilter, Vorschau-Karte, Ebenen-Erklärung
  - `src/app/features/volcano-detail/`: Fließtexte und 43 Brücken
- **Skripte:** neue Szenen in `scripts/lib/knowledge-scenes.mjs`; jede Szene kennt ihren Zielordner
- **Assets:** drei Kopfbilder und die Grafiken unter `public/images/knowledge/`
- **Tests:** Bestehende Tests, die „folgt“ oder Brücken ohne Link erwarten, werden angepasst.
- **Abhängigkeiten:** keine neuen

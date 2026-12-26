## Why

Der Bereich „Vulkanwissen“ ist bisher ein Platzhalter. Damit fehlt die zweite Hälfte des Leitsatzes „Erst staunen, dann verstehen“, obwohl 50 Detailseiten und die Kartenebenen schon auf ihn verweisen. Wir beginnen mit Kapitel 1, „Die Erde von innen“: Es legt die Grundlage für alle weiteren Kapitel, und an ihm lassen sich Aufbau, Tonfall und Grafiken eines Wissenskapitels erproben.

## What Changes

- **Kapitelübersicht unter `/knowledge`** statt des Platzhalters. Sie zeigt alle acht Einträge des Konzepts (sieben Kapitel und das Glossar) in fester Reihenfolge. Jeder Eintrag hat ein kleines Bild zu seinem Thema. Kapitel 1 ist verlinkt, die übrigen sind ohne Link als „folgt“ gekennzeichnet.
- **Kapitel 1 „Die Erde von innen“ unter `/knowledge/inside-the-earth`**, in 3–5 Minuten lesbar, mit drei Abschnitten:
  1. **Der Schalenbau der Erde:** Kruste, Mantel, äußerer und innerer Kern, mit einem Schnittbild zum Antippen
  2. **Woher kommt die Hitze?** Restwärme aus der Entstehung der Erde und radioaktiver Zerfall, mit einer Grafik
  3. **Was ist Magma, was ist Lava?** Mit einer Grafik; dazu der verbreitete Irrtum, der Erdmantel sei flüssig
- **Fester Aufbau eines Kapitels**, den die weiteren Kapitel übernehmen:
  - Kopfbild
  - „Das Wichtigste“
  - Abschnitte mit einfacher Erklärung, Grafik und aufklappbarem „Für Neugierige: genauer“
  - Beispielvulkane mit Link zur Detailseite
  - Quellen
- **Wissens-Brücke mit Link:** Die Brücke am Chimborazo zum Thema „Aufbau der Erde“ führt jetzt in Kapitel 1. Das Kapitel erklärt dafür auch, warum die Erde am Äquator dicker ist.
- **Seitenwechsel beginnen oben:** Wer aus der Mitte einer langen Seite ein Kapitel öffnet, landet an dessen Anfang.
- Alle Texte auf Deutsch und Englisch. mr-blue prüft die Fachaussagen, mr-white die Bildrechte.

**Nicht Teil dieser Änderung:**
- Kapitel 2–7 und das Glossar samt Glossar-Tooltips. Fachbegriffe erklärt das Kapitel im Text.
- „Zeig mir alle …“ auf der Karte. Die Karte hat noch keinen Filter; Beispielvulkane verlinken auf ihre Detailseite.
- Die Quizrunde zum Kapitel (Phase 3).
- Animationen und Videos.

## Capabilities

### New Capabilities
- `volcano-knowledge`: Der Bereich Vulkanwissen mit Kapitelübersicht, dem festen Aufbau eines Kapitels und dem ersten Kapitel „Die Erde von innen“.

### Modified Capabilities
- `app-shell`: Vulkanwissen ist kein Platzhalter mehr; Kapitel haben eigene Adressen und Browsertitel; ein Seitenwechsel beginnt oben; die axe-Prüfung umfasst das Kapitel.
- `volcano-detail-page`: Eine Wissens-Brücke verlinkt ihr Thema, sobald das Kapitel dazu vorliegt.

## Impact

- **Code:**
  - neuer Bereich `src/app/features/knowledge/`
  - Routen `knowledge` und `knowledge/:chapter`
  - Wörterbücher `de.ts`/`en.ts`
  - Quellenliste und Teile-Auswahl ziehen aus `features/volcano-detail/` nach `shared/`
  - `app.ts` (Scrollposition), `content/chimborazo.ts` (Link der Brücke)
- **Assets:** ein Kopfbild unter `public/images/knowledge/inside-the-earth/`; gerenderte Grafiken dort und kleine Bilder unter `public/images/knowledge/thumbs/`, Beschriftungen als SVG im Code
- **Tests:** Bestehende Unit- und e2e-Tests, die unter `/knowledge` den Platzhalter erwarten, werden angepasst.
- **Abhängigkeiten:** keine neuen

## Context

Motivation: siehe proposal.md. Für den Ansatz wichtig:

- **Kapitelseite:** Aufbau, Laden, Titel und Strukturtest stehen seit Kapitel 1. Ein neues Kapitel braucht einen Inhalt, einen Eintrag in `KNOWLEDGE_CHAPTERS` und eigene Grafiken. Die Grafiken wählt die Seite per `@switch` und importiert sie fest.
- **Abschnitte** tragen bereits eine `id` im DOM. Einen Sprung dorthin gibt es nicht: Es scrollt `<main>`, nicht das Fenster, und der Inhalt lädt erst nach der Navigation.
- **`App`** setzt den Fokus nach jeder Navigation auf `<main>` und scrollt bei neuem Pfad nach oben, außer bei „Zurück“/„Vor“.
- **Grafiken:** `MagmaLavaGraphic` enthält Bild, Beschriftungen und Zeigestriche in einer Form, die die neuen Querschnitte ebenso brauchen. Eine Szene `SUBDUCTION` gibt es schon, aber nur für das kleine Übersichtsbild (300 × 220 Einheiten, 480 px).
- **Daten:** `public/data/plates.json` (Plattengrenzen, ODC-BY 1.0) und `public/data/volcanoes.json` (GVP, nichtkommerzielle Nutzung mit Quellenangabe).

## Goals / Non-Goals

**Goals:**
- Kapitel 3–7 können Querschnitte mit Beschriftung ohne neue Komponente aufbauen.
- Der Sprung zum Abschnitt funktioniert für alle Kapitel.

**Non-Goals:**
- Kein Inhaltsverzeichnis und keine sichtbaren Ankerlinks an den Überschriften.
- Keine interaktive Karte im Kapitel. Dafür gibt es die Weltkarte.

## Decisions

### 1. Abschnitte und ihre Kennungen

| Kennung | Überschrift | Grafik |
|---|---|---|
| `plate-tectonics` | Das Puzzle der Erdoberfläche | `plate-map` |
| `plates-apart` | Wo Platten auseinanderdriften | `rift` |
| `subduction` | Wo eine Platte abtaucht | `subduction` |
| `hotspots` | Über einem Hotspot | `hotspot` |

Die Kennungen sind Teil der Adresse und bleiben stabil. Das bisherige, wirkungslose Ziel `#ring-of-fire` der Kartenebene wird `#subduction`: Der Feuerring ist ein Teil dieses Abschnitts, kein eigener.

### 2. Sprung zum Abschnitt in der Kapitelseite
- **Was:** Sobald der Inhalt gerendert ist, sucht `KnowledgeChapterPage` das Fragment der Adresse unter den Abschnitten des Kapitels. Bei einem Treffer scrollt sie die Überschrift an den oberen Rand und setzt den Fokus darauf (`tabindex="-1"`), ohne Animation. Ändert sich nur das Fragment, geschieht dasselbe.
- **Warum dort:** Nur die Seite weiß, wann ihr Inhalt da ist. `App` läuft früher; ihr Sprung nach oben und der Fokus auf `<main>` werden danach überschrieben.
- **Bilder:** Alle Bilder haben feste Maße, daher verschiebt spätes Laden den Abschnitt nicht.
- **Alternative:** `withInMemoryScrolling({ anchorScrolling: 'enabled' })`. Verworfen: Es greift vor dem Laden des Inhalts und setzt keinen Fokus.

### 3. Gemeinsame Komponente für beschriftete Bilder
- **Was:** Aus `MagmaLavaGraphic` wird `LabeledGraphic` herausgelöst: Bild, SVG darüber mit Beschriftungen, Zeigestrichen, optionalen Pfeilen und einem Hinweis zum Maßstab. Eingaben sind Daten, keine Templates. `magma-lava`, `rift`, `subduction`, `hotspot` und `plate-map` sind dann Datensätze dafür.
- **Warum:** Vier weitere Komponenten mit fast gleichem Template wären Doppelungen.
- **Verhalten von Kapitel 1 bleibt gleich;** die Umstellung ist ein eigener Schritt vor den neuen Grafiken.

### 4. Drei Querschnitte als gerenderte Szenen
Wie in Kapitel 1: Bild aus GLSL-Szenen, Beschriftung als SVG in denselben Koordinaten (600 × 420).
- **`rift`:** zwei Platten mit Pfeilen nach außen, dazwischen aufsteigendes Mantelgestein, Schmelze, Spalten an der Oberfläche.
- **`subduction`:** große Fassung der vorhandenen Szene: Meer, Tiefseegraben, abtauchende Platte, Schmelze im Mantel darüber, Vulkan. Die Szene des kleinen Übersichtsbilds bleibt unverändert.
- **`hotspot`:** aufsteigendes heißes Gestein, aktive Insel darüber, daneben immer ältere und niedrigere Inseln, Pfeil für die Bewegung der Platte.

Schmelze darf in keinem Bild als durchgehende Magmaschicht unter den Platten erscheinen; das würde den Irrtum aus Kapitel 1 wiederholen.

### 5. Plattenkarte als vorbereitetes Bild
- **Was:** `scripts/render-plate-map.mjs` zeichnet mit `sharp` aus der abgedunkelten NASA-Erdoberfläche, `plates.json` und `volcanoes.json` ein WebP in 800 und 1600 px. Grenzen sind helle Linien, Vulkane orange Punkte mit dunklem Rand. Nummern der Platten liegen als SVG darüber; Namen und Legende stehen übersetzbar darunter.
- **Ausschnitt:** Plattkarte von 75° N bis 72° S, Schnitt bei 30° W. So liegt der Pazifik mit dem Feuerring zusammenhängend im Bild, und Island ist vollständig zu sehen.
- **Beschriftet** sind die sieben großen Platten mit Nummern im Bild und einer Namensliste darunter. Ausgeschriebene Namen wären bei 375 px Breite unleserlich klein oder würden die Vulkane verdecken.
- **Vulkane:** alle Einträge aus `volcanoes.json`. Ein Hinweis sagt, dass viele Vulkane am Meeresboden fehlen, weil sie kaum erfasst sind; sonst wirken die Ozeanrücken fälschlich vulkanfrei.
- **Alternative:** Die Daten zur Laufzeit als SVG zeichnen. Verworfen: über 60 kB zusätzliche Daten und mehr als tausend Elemente für ein stehendes Bild.
- **Rechte:** Plattendaten, Vulkandaten und Erdoberfläche stehen einzeln in den Quellen des Kapitels. mr-white prüft besonders die Nutzung der GVP-Daten im Bild.

### 6. Linkziel der Wissens-Brücken
- **Was:** `KnowledgeBridgeContent` erhält neben `articlePath` ein optionales `articleSection`. Die Brücke setzt es als Fragment. Alle 45 Brücken zum Thema „Plattentektonik“ bekommen Pfad und Abschnitt:
  - Meeresrücken und Grabenbruch → `plates-apart`
  - abtauchende Platte und zusammenstoßende Kontinente → `subduction`
  - Hotspot und Vulkane mitten auf der Platte → `hotspots`
  - mehrere Entstehungsorte nebeneinander → `plate-tectonics`
- Maßgeblich ist der Text der jeweiligen Brücke, nicht die Region.
- **Alternative:** Das Ziel aus dem Thementext ableiten. Verworfen: Das Thema heißt überall gleich, die erklärten Begriffe nicht.
- **Strukturtest:** Der bestehende Test aller `articlePath` prüft zusätzlich, dass `articleSection` ein Abschnitt des Zielkapitels ist und keine Brücke „Plattentektonik“ ohne Link bleibt.

### 7. Richtwerte für den Inhalt
Ausgangspunkt für den Text; mr-blue prüft sie gegen die Quellen. Zahlen erscheinen gerundet mit „etwa“ oder „rund“.

| Thema | Richtwert |
|---|---|
| Platten | sieben große und viele kleinere; meist rund 100 km dick: Kruste und oberster, starrer Mantel |
| Bewegung | wenige Zentimeter pro Jahr, etwa so schnell, wie Fingernägel wachsen |
| Island | Platten entfernen sich um rund 2 cm pro Jahr; zusätzlich liegt dort vermutlich ein Hotspot |
| Abtauchende Platte | Schmelze entsteht im Mantel darüber, etwa in 100 km Tiefe; Wasser senkt den Schmelzpunkt |
| Feuerring | ein großer Teil der aktiven Vulkane; genaue Anteile nur mit Quelle |
| Hawaii | Tausende Kilometer von der nächsten Plattengrenze entfernt; Inseln werden nach Nordwesten immer älter |

- **Vergleiche:** Puzzle für die Platten; Kerze unter einem langsam gezogenen Blatt Papier für den Hotspot.
- **Vertiefungen:** Platten: Grenzen ohne Vulkane, an denen Platten aneinander vorbeigleiten. Auseinanderdriften: Grabenbruch in Ostafrika, Rücken am Meeresboden. Abtauchen: warum Wasser den Schmelzpunkt senkt, zusammenstoßende Kontinente. Hotspot: wie sicher die Erklärung ist, Vulkane mitten auf der Platte mit ungeklärter Ursache.
- **Beispielvulkane:** Reykjanes (auseinanderdriftend), Fuji und Cotopaxi (abtauchend), Mauna Loa (Hotspot).
- **Länge:** Der Strukturtest begrenzt den Grundtext auf 900 Wörter je Sprache. Bei vier Abschnitten sind das etwa 150 Wörter je Abschnitt.
- **Quellen:** bevorzugt USGS („This Dynamic Earth“) und vergleichbare Fachstellen.

### 8. Kopfbild
Ein Foto, das eine Plattengrenze zeigt, etwa eine Spalte in Island, mit freier Lizenz (gemeinfrei, CC0, CC BY oder CC BY-SA). Aufbereitung wie in Kapitel 1 mit `scripts/prepare-detail-image.mjs --out`; mr-white prüft, bevor das Bild eingecheckt wird.

## Risks / Trade-offs

- [Umstellung von `MagmaLavaGraphic` verändert Kapitel 1] → Eigener Schritt; bestehende Tests bleiben unverändert grün, Screenshots vorher und nachher.
- [45 Brücken falsch zugeordnet] → Strukturtest prüft gültige Ziele, mr-blue die fachliche Zuordnung.
- [Vier Abschnitte sprengen die Lesezeit] → Wortgrenze im Strukturtest; Sonderfälle stehen in den Vertiefungen.
- [Fokus von `App` und Sprung der Kapitelseite geraten in falsche Reihenfolge] → e2e-Tests für Direktaufruf und Link aus einer gescrollten Detailseite.
- [GVP-Daten sind nicht offen lizenziert] → Quellenangabe im Kapitel. Lehnt mr-white die Nutzung im Bild ab, zeigt die Karte nur die Vulkane aus der eigenen Auswahl der bekanntesten Vulkane.

## Migration Plan

Kein Datenumbau. Für einen Rollback entfällt der `article` des Kapitels in `KNOWLEDGE_CHAPTERS`; die Linkziele der Brücken und Kartenebenen müssen dann ebenfalls zurück.

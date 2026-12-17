# Inside Earth – Grobkonzept (Übersicht & Rahmenwerk)

> **Arbeitstitel:** Inside Earth
> **Modul 1:** Vulkane der Erde
> **Status:** Entwurf

---

## Dokumente

| Datei | Inhalt |
|---|---|
| **Inside-Earth-Konzept.md** (diese Datei) | Vision, Zielgruppe, Struktur, Nutzerreise, Daten, Gestaltung, Erweiterbarkeit, Roadmap |
| [01-weltkarte.md](01-weltkarte.md) | 🌍 Weltkarte (Startseite): Marker, Cluster, Ebenen, Filter, Vorschau |
| [02-vulkan-detailseiten.md](02-vulkan-detailseiten.md) | 🌋 Vulkan-Detailseiten: Aufbau, Wissens-Brücken, Startauswahl (MVP) |
| [03-vulkanwissen.md](03-vulkanwissen.md) | 📚 Vulkanwissen: Kapitel, Glossar, didaktische Prinzipien |
| [04-entdecken-und-spielen.md](04-entdecken-und-spielen.md) | 🏆 Entdecken & Spielen: Rekorde, Vergleiche, Quiz, Entdeckerpass |
| [05-einstellungen-ueber-quellen.md](05-einstellungen-ueber-quellen.md) | ⚙️ Einstellungen, Über, Quellen |

---

## 1. Vision

**Inside Earth** zeigt die Naturwunder unseres Planeten so, dass jeder sie verstehen kann. Den Anfang machen die **Vulkane**: Sie sind spektakulär, prägen Landschaften und Kulturen und lassen sich gut erklären.

Die Anwendung verbindet zwei Dinge:

1. **Entdecken:** Über eine große, interaktive Weltkarte stößt man neugierig auf Vulkane überall auf der Erde.
2. **Verstehen:** Ein verständlicher Wissensbereich erklärt, wie Vulkane funktionieren. Er ist direkt mit den einzelnen Vulkanen verknüpft.

**Leitsatz:** *„Erst staunen, dann verstehen.“*

### 1.1 Rahmenbedingungen

- **Kostenlos:** Die App ist für alle Nutzer kostenlos.
- **Sprachen:** Deutsch und Englisch, beide von Anfang an. Startsprache ist Deutsch.
- **Keine Kooperationen:** Eine Zusammenarbeit mit Museen, Observatorien oder Hochschulen ist nicht geplant.

---

## 2. Zielgruppe

| Zielgruppe | Bedürfnis | Was Inside Earth bietet |
|---|---|---|
| **Neugierige Laien** (Hauptzielgruppe) | Wollen ohne Vorwissen verstehen, was Vulkane sind | Einfache Sprache, Bilder, Animationen |
| **Reisende** | Wollen wissen, welche Vulkane sie besuchen können | Infos zu Besuch, Wanderwegen, Sicherheit |
| **Schülerinnen und Schüler** (ab ca. 12 Jahren) | Brauchen Material für Schule und Referate | Klare Grundlagen, Quiz, Vergleiche |
| **Familien** | Wollen gemeinsam etwas entdecken | Spielerische Elemente, Rekorde, „Wusstest du?“ |

**Grundsatz:** Fachbegriffe werden nie vorausgesetzt. Jeder Fachbegriff ist anklickbar und wird in einem kurzen Satz erklärt (Glossar-Tooltip). Das gilt in allen Tabs; die Begriffe stammen aus dem [Glossar](03-vulkanwissen.md#glossar).

---

## 3. Struktur der Anwendung

```
Inside Earth
│
├── 🌍 Weltkarte (Einstiegspunkt)           → 01-weltkarte.md
│     ├── Vulkan-Marker
│     ├── Filter & Suche
│     ├── Ebenen (Plattengrenzen, Feuerring)
│     └── Vorschau-Karte → Detailseite
│
├── 🌋 Vulkan-Detailseiten                  → 02-vulkan-detailseiten.md
│     └── eine Seite pro Vulkan (einheitliche Struktur)
│
├── 📚 Vulkanwissen (Grundlagen)            → 03-vulkanwissen.md
│     ├── Wie entsteht ein Vulkan?
│     ├── Vulkantypen
│     ├── Ausbruchsarten
│     ├── Gefahren & Schutz
│     ├── Vulkane & Mensch
│     └── Glossar
│
├── 🏆 Entdecken & Spielen                  → 04-entdecken-und-spielen.md
│     ├── Rekorde
│     ├── Vergleichen
│     ├── Quiz
│     └── Persönlicher Entdeckerpass
│
└── ⚙️ Einstellungen / Über / Quellen        → 05-einstellungen-ueber-quellen.md
```

### 3.1 Zusammenspiel der Tabs

Die Tabs sind keine getrennten Inseln. Das Grundmuster lautet **Karte → Detailseite ↔ Wissen**:

- Die **Weltkarte** ist der Einstieg. Von ihr führt die Vorschau-Karte zur **Detailseite** eines Vulkans.
- **Detailseiten** verweisen über Wissens-Brücken in den **Wissensbereich**.
- **Wissensartikel** nennen Beispielvulkane und können die **Karte** filtern („Zeig mir alle Schildvulkane“).
- **Entdecken & Spielen** springt bei Rekorden, Zufallsvulkan und Vergleichen zurück auf Karte oder Detailseite.
- Kartenebenen haben Info-Symbole, die zur passenden Wissensseite führen.

Die Detailseite ist kein eigener Navigations-Tab, sondern wird aus den anderen Bereichen heraus geöffnet.

---

## 4. Nutzerreise (Beispiel)

1. **Start:** Anna öffnet Inside Earth. Der Globus dreht sich, der Feuerring leuchtet auf.
2. **Neugier:** Die Karte zeigt die bekanntesten Vulkane. In Süditalien entdeckt sie den Vesuv und tippt darauf. (Später schaltet sie „Alle Vulkane“ ein: Über Europa erscheinen Gruppen mit Zahlen, die beim Hineinzoomen zerfallen.)
3. **Vorschau:** „Vesuv – begrub Pompeji“. Sie tippt auf „Mehr erfahren“.
4. **Detail:** Sie scrollt durch Steckbrief und Story über das Jahr 79 n. Chr.
5. **Verstehen:** Ein Kasten fragt: „Warum war der Ausbruch so explosiv?“ – sie springt in das Kapitel *Vulkantypen*.
6. **Verknüpfen:** Am Ende des Kapitels: „Zeig mir alle Schichtvulkane“ – die Karte filtert, Japan und die Anden leuchten auf.
7. **Wiederkommen:** Ihr Entdeckerpass hat zwei Stempel. Morgen wartet ein neuer „Vulkan des Tages“.

---

## 5. Inhalte und Datenquellen

### 5.1 Datenquellen (Vorschlag)

| Quelle | Nutzung |
|---|---|
| **Smithsonian Global Volcanism Program (GVP)** | Stammdaten: Name, Lage, Typ, Ausbruchsgeschichte |
| **USGS Volcano Hazards Program** | Hintergrundwissen, Überwachung, US-Vulkane |
| **Nationale Vulkanobservatorien** (z. B. INGV Italien, Icelandic Met Office, JMA Japan) | Aktuelle Aktivität und Warnstufen |
| **Satellitendaten** (z. B. NASA, Copernicus) | Kartengrundlage, Bilder |
| **Daten zu tektonischen Platten** (frei verfügbare Plattengrenz-Datensätze) | Kartenebenen |

Lizenzbedingungen aller Quellen müssen vor der Nutzung geprüft werden.

### 5.2 Redaktion

- Texte werden **redaktionell erstellt** und fachlich geprüft (z. B. durch eine Geologin / einen Vulkanologen)
- Einheitlicher Stil-Leitfaden für einfache Sprache
- Jede Detailseite hat ein Datum „zuletzt geprüft“

---

## 6. Gestaltung

- **Stimmung:** dunkler, erdiger Grundton (Basaltgrau, tiefes Blau für Ozeane) mit leuchtenden Akzenten in Lava-Orange und Glutrot
- **Bildsprache:** hochwertige Fotos und Luftaufnahmen, ergänzt durch klare, freundliche Illustrationen für Erklärgrafiken
- **Animationen:** sparsam, aber wirkungsvoll (z. B. aufsteigendes Magma im Querschnitt, driftende Platten)
- **Barrierefreiheit:**
  - Ausreichende Kontraste, Farbe nie als einziges Unterscheidungsmerkmal (Marker zusätzlich mit Symbolen)
  - Alternativtexte für alle Bilder
  - Bedienbar per Tastatur und Screenreader
  - Ist auf dem Gerät „Bewegung reduzieren“ eingestellt, verzichtet die App auf Animationen
- **Geräte:** responsiv für Smartphone, Tablet und Desktop (Mobile first)

---

## 7. Erweiterbarkeit: Weitere Naturwunder

Inside Earth ist als **Plattform** gedacht. Vulkane sind das erste Modul; die Struktur (Karte → Detailseite ↔ Wissen) wird für alle weiteren Module wiederverwendet.

**Mögliche weitere Module:**

1. 🌋 **Vulkane** (Start)
2. ♨️ Geysire und heiße Quellen
3. 🏔️ Gebirge
4. 🧊 Gletscher und Eisfelder
5. 🕳️ Höhlen
6. 🏜️ Wüsten und Canyons
7. 💧 Wasserfälle
8. 🌊 Korallenriffe und Tiefsee
9. 🌐 Erdbeben und Plattentektonik (verbindet viele Module)

Auf der Weltkarte können später mehrere Module gleichzeitig eingeblendet werden. Querverbindungen werden sichtbar, etwa Vulkan → Geysir → heiße Quelle in Island oder Yellowstone.

---

## 8. Roadmap (Vorschlag)

| Phase | Inhalt |
|---|---|
| **Phase 0 – Konzept** | Konzept schärfen, Zielgruppe testen, Datenquellen und Lizenzen klären |
| **Phase 1 – Prototyp** | Klickbarer Prototyp: Weltkarte, 3 Detailseiten, 2 Wissenskapitel; Nutzertests mit Laien |
| **Phase 2 – MVP** | Weltkarte mit allen Vulkanen (Steckbrief), 20–30 vollständige Detailseiten, kompletter Wissensbereich, Glossar; alles auf Deutsch und Englisch |
| **Phase 3 – Ausbau** | Quiz, Entdeckerpass, Vergleiche, aktuelle Aktivitätsdaten |
| **Phase 4 – Plattform** | Zweites Naturwunder-Modul, modulübergreifende Karte |

---

## 9. Erfolgskriterien

Übergreifende Kriterien. Kriterien, die nur einen Tab betreffen, stehen in der jeweiligen Tab-Datei.

- Laien können nach der Nutzung in Tests erklären, **warum** Vulkane an bestimmten Orten liegen
- Wiederkehrende Nutzung (z. B. über „Vulkan des Tages“ und Entdeckerpass)

---

## 10. Offene Fragen

Übergreifende Fragen. Fragen, die nur einen Tab betreffen, stehen in der jeweiligen Tab-Datei.

- [ ] Eigene Bilder/Videos produzieren oder lizenzieren?


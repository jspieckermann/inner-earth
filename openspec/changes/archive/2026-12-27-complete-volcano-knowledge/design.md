## Context

Motivation: siehe proposal.md. Für den Ansatz wichtig:

- **Kapitel** sind reine Daten (`KnowledgeChapterContent`). Aufbau, Sprung zum Abschnitt, Strukturtest und `LabeledGraphic` stehen; ein neues Kapitel braucht keine Änderung an der Kapitelseite.
- **Übersichtsbilder** aller acht Einträge gibt es schon.
- **Texte** sind einfache zweisprachige Zeichenketten ohne Auszeichnung: 50 Detailseiten, bald 7 Kapitel, je Deutsch und Englisch.
- **Karte:** `WorldMap.display` liefert die gezeigten Vulkane, `VolcanoClusterIndex` gruppiert genau diese Liste. Die Karte ist die Startseite; ihr Start soll nicht schwerer werden.
- **Vulkantypen der Karte** folgen dem GVP: `volcanic-field` fasst Vulkanfelder, Schlackenkegel und Spalten zusammen. Einen eigenen Typ „Spaltenvulkan“ gibt es nicht.
- **Adressen:** Die App bindet Abfrageparameter bereits an Eingaben der Seiten.

## Goals / Non-Goals

**Goals:**
- Fachbegriffe werden erkannt, ohne dass die vorhandenen Texte ausgezeichnet werden.
- Die Teile sind einzeln fertig und nutzbar: Kapitel, Glossar, Begriffe im Text, Karte.

**Non-Goals:**
- Keine Sprachanalyse. Beugungsformen stehen als Liste beim Begriff.
- Kein allgemeines Filtermodell für die Karte. Es entsteht erst mit „Filter und Suche“.

## Decisions

### 1. Abschnitte und ihre Kennungen

| Kapitel | Kennung | Überschrift |
|---|---|---|
| 5 | `lava-and-ash` | Lava, Asche und Brocken |
| 5 | `gases` | Gase: die unsichtbare Fracht |
| 5 | `pyroclastic-flows` | Glutlawinen: heiß und rasend schnell |
| 5 | `lahars` | Lahare: Ströme aus Schlamm |
| 6 | `reach` | Welche Gefahr reicht wie weit? |
| 6 | `monitoring` | Wie Vulkane überwacht werden |
| 6 | `forecasting` | Kann man Ausbrüche vorhersagen? |
| 6 | `safety` | Was im Ernstfall hilft |
| 7 | `soils` | Fruchtbare Böden |
| 7 | `energy` | Energie aus der Tiefe |
| 7 | `climate` | Vulkane und das Klima |
| 7 | `myths` | Götter und Geschichten |
| 7 | `other-worlds` | Vulkane auf anderen Welten |

Die Kennungen sind Teil der Adresse und bleiben stabil.

### 2. Richtwerte für den Inhalt
Ausgangspunkt für den Text; mr-blue prüft sie gegen die Quellen und gegen die Detailseiten. Zahlen erscheinen gerundet.

| Thema | Richtwert |
|---|---|
| Größenklassen | Asche unter 2 mm, Lapilli 2–64 mm, Bomben und Blöcke über 64 mm; Vergleich: Sand, Nuss, Ball |
| Gase | meist weit überwiegend Wasserdampf, dann CO₂ und SO₂; CO₂ sammelt sich in Senken |
| Glutlawine | mehrere Hundert Grad heiß, oft schneller als 80 km/h; typische Reichweite einige bis rund 15 km, selten weit mehr |
| Lahar | wie nasser Beton; kann über 50 km weit kommen (Nevado del Ruiz 1985: Armero) |
| Lavastrom | meist im Schritttempo oder langsamer; wenige bis einige Dutzend Kilometer |
| Asche | Hunderte bis Tausende Kilometer; gefährdet Triebwerke |
| Vorhersage | Warnzeichen Stunden bis Monate vorher; Pinatubo 1991 als gelungenes Beispiel; Unruhe ohne Ausbruch kommt vor |
| Ruhend / erloschen | ruhend: könnte wieder ausbrechen; erloschen: Fachleute erwarten keinen Ausbruch mehr |
| Klima | Pinatubo 1991: bis etwa 0,5 °C kühler; Tambora 1815: „Jahr ohne Sommer“ 1816 |
| CO₂ | alle Vulkane zusammen deutlich unter 1 % des menschlichen Ausstoßes pro Jahr |
| Olympus Mons | rund 22 km hoch; Vergleich mit Mount Everest (8,8 km über dem Meer) |
| Andere Welten | Mars, Venus, Jupitermond Io (vulkanisch aktivster bekannter Himmelskörper) |

- **Irrtümer, die der Grundtext ausräumt:** Asche ist kein Verbrennungsrest. Lava ist selten die tödlichste Gefahr. Ausbrüche lassen sich nicht auf den Tag vorhersagen. Vulkane sind nicht die Ursache der heutigen Erwärmung.
- **Verhalten im Ernstfall:** nur Hinweise, die Behörden (z. B. USGS, BBK, CDC) selbst geben, ohne eigene Ratschläge.
- **Mythen:** Pele (Kīlauea), Vulcanus (Insel Vulcano), Popocatépetl und Iztaccíhuatl; dazu Fuji, wenn der Platz reicht. Vorhandene Texte der Detailseiten sind Maßstab. Vulcano hat keine Detailseite und erscheint nur in der Grafik.
- **Beispielvulkane:**
  - Kapitel 5: Pinatubo, Merapi, Nevado del Ruiz, Eyjafjallajökull
  - Kapitel 6: Pinatubo, Nevado del Ruiz, Campi Flegrei, Mount Rainier
  - Kapitel 7: Vesuv (Böden), Reykjanes (Erdwärme), Tambora (Klima), Kīlauea (Pele)
- **Länge:** höchstens 900 Wörter Grundtext je Kapitel und Sprache, wie bisher.

### 3. Grafiken der Kapitel
Alle sind `LabeledGraphic`-Daten über einem gerenderten Bild (13 Stück). Maßstäbliches berechnen getestete Funktionen in `scripts/lib/`, die Beschriftungen prüft ein Test gegen dieselben Funktionen.

| Grafik | Inhalt |
|---|---|
| `ejecta` | Asche, Lapilli, Bombe neben Sandkorn, Nuss, Ball |
| `gases` | Gasfahne über einem Krater, Anteile als Punktwolke, Wasserdampf überwiegt |
| `pyroclastic-flow` | Glutlawine am Hang mit dichtem Strom unten und Aschewolke darüber |
| `lahar` | Schlammstrom im Tal mit Felsblöcken, Ort auf der Talsohle und Ort am Hang |
| `reach` | vier waagrechte Balken auf logarithmischer Skala 1–1.000 km, mit Hinweis |
| `monitoring` | Vulkan mit Seismometer, GPS, Gasmessung, Kamera, Satellit; Nummern im Bild, Namen darunter |
| `forecasting` | Zeitverlauf: ruhig, Unruhe, Ausbruch; daneben Unruhe, die abklingt |
| `safety` | Tal und Anhöhe: Gefahrenzone, Sperrgrenze, Weg auf die Höhe |
| `soils` | Schnitt: frische Asche, verwitterter Boden, Reben |
| `geothermal` | kaltes Wasser hinab, heißes Wasser herauf, Kraftwerk |
| `climate` | Schwefeltröpfchen in der Stratosphäre werfen Sonnenlicht zurück |
| `myths-map` | Weltkarte mit den Vulkanen der Überlieferungen; Hintergrund aus `render-plate-map.mjs` ohne Plattengrenzen |
| `olympus-mons` | Umrisse von Olympus Mons und Everest im selben Maßstab |

Jede Szene in `knowledge-scenes.mjs` nennt künftig ihren Zielordner (`folder`); `--out` überschreibt ihn nur noch. Bisher landet eine Szene ohne `--out` im Ordner von Kapitel 1.

### 4. Kopfbilder
Je ein Foto mit freier Lizenz (gemeinfrei, CC0, CC BY oder CC BY-SA), das kein Motiv einer Detailseite oder Übersicht wiederholt: Kapitel 5 Aschewolke oder Glutlawine, Kapitel 6 Messgerät oder Fachleute am Vulkan, Kapitel 7 Landwirtschaft oder Erdwärme am Vulkan. Keine Bilder von Opfern. mr-white prüft vor dem Einchecken.

### 5. Kapitelliste ohne „folgt“
`article` wird bei Kapiteln Pflicht. Das Glossar ist kein Kapitel mit festem Aufbau, sondern hat eine eigene Seite und Route vor `:chapter`. Die Texte „folgt“ und „Artikel folgt“ entfallen. `articlePath` der Brücke wird Pflicht; so meldet schon der Compiler eine Brücke ohne Ziel.

### 6. Glossardaten
- **Was:** `src/app/core/glossary/glossary.ts` mit etwa 60 Einträgen: `id`, `name`, `text` (ein Satz), `forms` je Sprache (weitere Schreib- und Beugungsformen) und optional `article` mit Kapitel und Abschnitt.
- **Strukturtest:** beide Sprachen vorhanden, genau ein Satz, höchstens 30 Wörter, Namen und Formen eindeutig, Linkziel vorhanden, Pflichtbegriffe laut Spec enthalten.
- **Seite:** sortiert mit `Intl.Collator` der Sprache; die Buchstabenleiste enthält nur vorhandene Buchstaben. Jeder Begriff hat die Adresse `/knowledge/glossary#<id>`.
- **Alternative:** Suchfeld. Verworfen: Bei 60 Einträgen genügt die Buchstabenleiste.

### 7. Begriffe im Text erkennen
- **Was:** Eine reine Funktion zerlegt die Absätze eines Textblocks in Text und Begriffe. Sie sucht Namen und Formen als ganze Wörter (Unicode-Wortgrenzen, Bindestrich zählt zum Wort), nimmt bei Überschneidung den längsten Treffer und markiert je Block nur den ersten. Eine Komponente zeigt die Absätze an und ersetzt `{{ absatz | loc }}` an den Stellen der Spec.
- **Ausnahme für den erklärenden Abschnitt:** Der Block nennt seine Adresse; Einträge mit genau diesem `article` bleiben unmarkiert.
- **Groß- und Kleinschreibung:** Im Deutschen genau, im Englischen am Satzanfang tolerant.
- **Mehrdeutige Wörter:** Alltagswörter wie „Platte“, „Schild“ oder „Kern“ stehen nicht allein als Form in der Liste, nur eindeutige Verbindungen („tektonische Platte“). Ein Skript listet alle Treffer in allen Texten zur Durchsicht auf.
- **Laden:** Die Daten lädt ein Dienst beim ersten Bedarf nach. Bis dahin und bei Fehlern steht der reine Text da. Da nur eine Unterstreichung hinzukommt, verschiebt sich nichts.
- **Alternative:** Auszeichnung im Text, etwa `[[lahar|Lahare]]`. Genauer, aber alle Texte in zwei Sprachen wären zu ändern, und jeder neue Text könnte Begriffe vergessen. Verworfen.

### 8. Erklärung als Popover
- **Was:** Der Begriff ist ein `button` im Textfluss mit gepunkteter Unterstreichung und `aria-expanded`. Die Karte nutzt die Popover-API des Browsers (`popover="auto"`). Sie steht im DOM direkt hinter dem Begriff, enthält nur im Absatz erlaubte Elemente und entsteht erst beim Öffnen.
- **Warum:** Escape, Klick daneben, höchstens eine offene Karte und die Anzeige über allen Panels liefert der Browser. Die Tab-Reihenfolge stimmt ohne eigene Fokusführung.
- **Position:** unter dem Begriff, sonst darüber; waagrecht in den Bildschirm geschoben; beim Scrollen schließt sie.
- **Escape auf der Karte:** Vorschau und Kartenoptionen hören ebenfalls auf Escape. Ist eine Erklärung offen, schließt nur sie.
- **Alternative:** Tooltip beim Überfahren. Verworfen: funktioniert nicht mit Touch, und ein Link darin wäre schwer erreichbar.

### 9. Typfilter aus der Adresse
- **Was:** `WorldMap` erhält eine Eingabe `type`, die der Router aus `?type=` füllt. Nur gültige Werte aus `VOLCANO_TYPES` gelten. `display` filtert damit die Liste, bevor sie in den Index geht; Marker, Gruppen und Anzahlen folgen von selbst. Beim Setzen schaltet die Karte `showAll` ein.
- **Warum:** Die Adresse ist die einzige Quelle. „Zurück“, Lesezeichen und Aufheben funktionieren ohne eigenen Zustand, und die Navigation auf `/map` beendet den Filter.
- **Aufheben:** Navigation auf `/map` mit `replaceUrl`; die Kartenkomponente bleibt bestehen, also auch der Ausschnitt.
- **Vergleich von `display`:** Die Karte baut den Index neu, wenn sich das Objekt ändert. Gefilterte Listen dürfen daher nur bei echter Änderung neu entstehen (`computed`).
- **Leiste:** oben mittig, wo auch die Ladehinweise stehen; auf schmalen Bildschirmen zwischen Optionen- und Zoomknopf. Laden und Anzahl teilen sich denselben `status`-Bereich.

### 10. „Zeig mir alle …“ im Kapitel
`ChapterSection` erhält optional `mapType`. Die Kapitelseite zeigt dann den Link nach dem Grundtext.

| Abschnitt | Typ | Name des Links |
|---|---|---|
| `shield` | `shield` | Zeig mir alle Schildvulkane |
| `stratovolcano` | `stratovolcano` | Zeig mir alle Schichtvulkane |
| `cones-and-domes` | `lava-dome` | Zeig mir alle Lavadome |
| `caldera` | `caldera` | Zeig mir alle Calderen |
| `fissures` | `volcanic-field` | Zeig mir alle Vulkanfelder, Kegel und Spalten |
| `submarine` | `submarine` | Zeig mir alle Unterseevulkane |

### 11. Linkziele der 43 Brücken
Maßgeblich ist der Text der Brücke.

| Ziel | Thema | Brücken |
|---|---|---|
| `what-volcanoes-eject#lava-and-ash` | Was ein Vulkan ausstößt | Mauna Loa |
| `what-volcanoes-eject#gases` | Was ein Vulkan ausstößt | Damavand, La Palma |
| `what-volcanoes-eject#pyroclastic-flows` | Was ein Vulkan ausstößt | Fuego, Mayon, Merapi, Pelée, Vesuv, Soufrière Hills |
| `what-volcanoes-eject#lahars` | Was ein Vulkan ausstößt | Cotopaxi, Kljutschewskoi (Lava auf Eis), Pinatubo, Rainier, Ruapehu, Nevado del Ruiz, Villarrica, Grímsvötn |
| `hazards#reach` | Gefahren durch Vulkane | Eyjafjallajökull, Kljutschewskoi (Flugzeuge), Hunga Tonga-Hunga Haʻapai, Krakatau, Stromboli, Mount St. Helens, Yellowstone |
| `hazards#monitoring` | Vulkanüberwachung | Agung, Arenal, Campi Flegrei, Cotopaxi, Fuego, Kljutschewskoi, Popocatépetl |
| `hazards#forecasting` | Vulkanüberwachung | Pinatubo, Fuji |
| `hazards#forecasting` | Vulkanstatus | Elbrus, Kilimandscharo, Ojos del Salado |
| `hazards#safety` | Gefahren durch Vulkane | Aira, Nevado del Ruiz (Warnen), Reykjanes |
| `volcanoes-and-us#climate` | Vulkane und Klima | Novarupta, Pinatubo, Tambora |
| `how-volcanoes-erupt#eruption-types` | Ausbruchsarten | Taal |

Damit entfallen die Themen „Gefahren“, „Naturgefahren“, „Vulkanische Gefahren“, „Vulkanische Erscheinungen“ und „Vulkanaktivität“. Der Strukturtest prüft, dass jedes Thema nur auf ein Kapitel zeigt und jeder Abschnitt existiert.

## Risks / Trade-offs

- [Umfang: drei Kapitel und zwei neue Funktionen in einer Änderung] → Reihenfolge der Aufgaben so, dass jeder Block für sich grün ist. Bei Bedarf lassen sich Begriffe im Text oder Typfilter in eine eigene Änderung auslagern.
- [Falsch erkannte Begriffe] → nur eindeutige Formen, Durchsicht der Trefferliste in beiden Sprachen.
- [Zu viele Unterstreichungen stören beim Lesen] → nur das erste Vorkommen je Block, zurückhaltende Linie, Sichtprüfung auf den drei textreichsten Seiten.
- [Hinweise zum Ernstfall werden als Warndienst verstanden] → klare Aussage im Grundtext und in „Das Wichtigste“.
- [Kapitel, Glossar und Detailseiten widersprechen sich] → mr-blue vergleicht alle drei.
- [Mythen wirken respektlos] → als Überlieferung kennzeichnen, lebendigen Glauben nennen, keine Abbildungen von Gottheiten.
- [Glossar macht den Start der Karte schwerer] → erst beim Öffnen von Vorschau oder Ebenen-Erklärung laden; der Build zeigt es.

## Migration Plan

Kein Datenumbau. Adressen bleiben gleich, neue kommen hinzu. Rollback durch Zurücknehmen des Commits.

## Context

Motivation: siehe proposal.md. Für den Ansatz wichtig:

- **Kapitelseite:** Aufbau, Laden, Sprung zum Abschnitt und Strukturtest stehen. `LabeledGraphic` zeigt ein Bild mit Beschriftungen aus Daten.
- **Grafiken** wählt die Seite über `@switch` nach Kennung und importiert dafür die Datensätze von Kapitel 2 fest. Neun weitere Fälle würden die Seite aufblähen und jedes Kapitel mit den Grafiken aller anderen laden.
- **Querschnitte:** `drawCrossSection` und `crossSectionScene` zeichnen Schnitte für die Detailseiten aus Umrissen und Materialien (Lava, Schichten, Magma, Wasser, Eis, Schlot). Die Szenen von Kapitel 1 und 2 sind dagegen einzeln in GLSL geschrieben.
- **Übersichtsbilder** beider Kapitel gibt es schon.
- **Brücken:** 85 Brücken haben noch keinen Link. Das genannte Thema passt nicht immer zum erklärten Begriff; „Was ist eine Caldera?“ steht mal unter „Vulkantypen“, mal unter „Aufbau eines Vulkans“.

## Goals / Non-Goals

**Goals:**
- Ein neues Kapitel braucht keine Änderung an der Kapitelseite mehr.
- Die Vulkantypen sehen im Kapitel so aus wie auf den Detailseiten.

**Non-Goals:**
- Keine auswählbaren Teile in den Schnitten. Die gibt es auf den Detailseiten.
- Keine Verknüpfung der Typnamen in Vorschau-Karte oder Steckbrief mit dem Kapitel.

## Decisions

### 1. Grafikdaten gehören zum Kapitelinhalt
- **Was:** `ChapterSection.graphic` ist entweder eine Kennung für eine eigene Komponente (`earth-layers`, `earth-heat`, `magma-lava`) oder direkt ein `LabeledGraphicContent`. Die Seite behält drei `@case`-Zweige; alles andere zeigt `LabeledGraphic`. Kapitel 2 wird zuerst umgestellt.
- **Warum:** Grafiken laden mit ihrem Kapitel, und die Seite bleibt bei neuen Kapiteln unverändert. Der Strukturtest prüft die Texte der Grafiken gleich mit.
- **Alternative:** Neun weitere `@case`-Zweige. Verworfen, siehe Context.

### 2. Abschnitte und ihre Kennungen

| Kapitel | Kennung | Überschrift |
|---|---|---|
| 3 | `shield` | Schildvulkan: flach und breit |
| 3 | `stratovolcano` | Schichtvulkan: hoch und steil |
| 3 | `cones-and-domes` | Schlackenkegel und Lavadom: klein, aber eigen |
| 3 | `caldera` | Caldera und Supervulkan: der eingestürzte Riese |
| 3 | `fissures` | Spaltenvulkan: Vulkan ohne Berg |
| 3 | `submarine` | Unterwasservulkan: verborgen im Meer |
| 4 | `magma-and-gas` | Warum es fließt oder knallt |
| 4 | `eruption-types` | Ausbruchsarten |
| 4 | `eruption-size` | Wie stark ist ein Ausbruch? |

Die Kennungen sind Teil der Adresse und bleiben stabil.

### 3. Schnitte der Vulkantypen aus dem Zeichner der Detailseiten
- **Was:** Ein neues Skript `scripts/render-type-sections.mjs` zeichnet sechs Bilder mit `drawCrossSection` und `crossSectionScene`. Die Umrisse stehen in `scripts/lib/type-sections.mjs`. Ausgabe wie üblich in 800 und 1600 px.
- **Koordinaten:** Gezeichnet wird in 960 × 672, damit Korn und Schichten so wirken wie auf den Detailseiten. Die Beschriftung nutzt 600 × 420 (gleiches Seitenverhältnis), damit sie bei 375 px Breite lesbar bleibt.
- **Inhalt:**
  - `shield`: flache Flanken aus vielen dünnen Lavaströmen
  - `stratovolcano`: steiler Kegel mit Wechsel aus Lava und Asche
  - `cones-and-domes`: links Schlackenkegel mit Krater, rechts Lavadom ohne Krater, je mit Schlot
  - `caldera`: eingesunkene Decke über der teils geleerten Magmakammer, Ringbrüche, See
  - `fissures`: Magma in einer senkrechten Spalte, kleine Kegel, Lavadecken
  - `submarine`: Kegel unter dem Meeresspiegel, Kissenlava am Fuß
- **Alternative:** Sechs GLSL-Szenen wie in Kapitel 2. Verworfen: mehr Aufwand und ein anderes Aussehen als auf den Detailseiten.
- **Alternative:** Die fertigen Vorlagen der Detailseiten unverändert übernehmen. Verworfen: Sie sind auf auswählbare Teile zugeschnitten, und Kegel und Dom nebeneinander fehlen.

### 4. Drei Szenen für Kapitel 4
In `scripts/lib/knowledge-scenes.mjs`:
- **`magma-and-gas`** (600 × 420): zwei Schlote nebeneinander. Links dünnflüssiges Magma, aus dem Blasen entweichen, und ein Lavastrom; rechts zähes Magma mit gefangenen Blasen, das oben zu Asche zerreißt.
- **`eruption-types`** (600 × 420): vier Vulkane nebeneinander mit wachsender Ausbruchshöhe: Lavafontäne, einzelne Lavafetzen, kurze dichte Aschewolke, hohe Säule mit Schirm. Im Bild stehen Nummern, die Namen in der Liste darunter (`markers`), da vier Namen bei 375 px nicht nebeneinander passen.
- **`eruption-size`** (600 × 340): fünf Kugeln für VEI 4 bis 8. Ihr Rauminhalt ist maßstäblich zur Mindestmenge der Stufe; der Durchmesser wächst also je Stufe um den Faktor 10^(1/3) ≈ 2,15. Bei 300 Einheiten für VEI 8 bleiben für VEI 4 rund 14, das ist noch sichtbar. Die Durchmesser berechnet eine getestete Funktion.

### 5. Richtwerte für den Inhalt
Ausgangspunkt für den Text; mr-blue prüft sie gegen die Quellen. Zahlen erscheinen gerundet mit „etwa“ oder „rund“.

| Thema | Richtwert |
|---|---|
| Schildvulkan | dünnflüssige, meist basaltische Lava; Flanken nur wenige Grad steil |
| Schichtvulkan | Wechsel aus Lava, Asche und Schlacke; oben oft um 30 Grad steil |
| Schlackenkegel | meist höchstens wenige hundert Meter hoch, oft nur eine Ausbruchsphase |
| Lavadom | zähe Lava staut sich über dem Schlot; kann einstürzen |
| Caldera | Einsturz über einer sich leerenden Magmakammer; mehr als etwa 1 km breit, sonst Krater |
| Supervulkan | mindestens ein Ausbruch mit mehr als 1.000 km³ Material (VEI 8); wie auf der Seite des Taupō |
| Unterwasservulkane | der größte Teil der Lava der Erde tritt am Meeresboden aus; in großer Tiefe dämpft der Wasserdruck Explosionen |
| VEI | Skala 0 bis 8, vor allem nach Menge des ausgeworfenen Lockermaterials und Höhe der Säule; ab Stufe 3 je Stufe etwa zehnmal so viel |

VEI-Stufen mit Mindestmenge und Beispiel (Einstufung nach GVP):

| VEI | mindestens | Beispiel |
|---|---|---|
| 4 | 0,1 km³ | Eyjafjallajökull 2010 |
| 5 | 1 km³ | Mount St. Helens 1980 |
| 6 | 10 km³ | Pinatubo 1991 |
| 7 | 100 km³ | Tambora 1815 |
| 8 | 1.000 km³ | Taupō vor rund 25.500 Jahren |

- **Irrtümer, die der Grundtext ausräumt:** Ein Vulkan passt nicht immer in genau eine Schublade. „Supervulkan“ ist eine Ausbruchsgröße, keine Bauform. Nicht Zähigkeit allein macht Ausbrüche explosiv, sondern Gas, das nicht entweichen kann. Der VEI misst nicht die Gefahr.
- **Vergleiche:** Honig und Wasser für die Zähigkeit, geschüttelte Sprudelflasche für das Gas. Der Text sagt dazu, dass Magma heißes, geschmolzenes Gestein ist und kein Getränk mit Kohlensäure.
- **Vertiefungen Kapitel 3:** Riftzonen am Schildvulkan; Bergsturz am Schichtvulkan; warum Dome gefährlich werden; Calderen an Schildvulkanen und wie wahrscheinlich ein Superausbruch ist; Rücken entlang einer Spalte und Flutbasalte; vom Unterwasservulkan zur Insel.
- **Vertiefungen Kapitel 4:** Kieselsäure und Temperatur, Magmaspeicher in mehreren Tiefen; Lavasee, Dampfausbruch und Ausbrüche im flachen Wasser; Grenzen des VEI am Beispiel Nevado del Ruiz 1985 und großer Lavaergüsse.
- **Beispielvulkane Kapitel 3:** Mauna Loa, Fuji, La Palma (Kegel), Merapi (Dom), Yellowstone, Reykjanes, Hunga Tonga-Hunga Ha‘apai.
- **Beispielvulkane Kapitel 4:** Kīlauea, Stromboli, Vesuv, Tambora.
- **Länge:** höchstens 900 Wörter Grundtext je Kapitel und Sprache. Bei sechs Abschnitten sind das rund 100 Wörter je Vulkantyp.
- **Quellen:** bevorzugt USGS, GVP und vergleichbare Fachstellen.

### 6. Linkziele der Brücken
Maßgeblich ist der Text der Brücke. Alle Ziele:

| Ziel | Brücken |
|---|---|
| `volcano-types#shield` | Erta Ale, Kīlauea (Riftzonen), Piton de la Fournaise (Schildvulkan), Mauna Loa |
| `volcano-types#stratovolcano` | Agung, Arenal, Kamerunberg, Damavand, Ätna, Fuji, Mayon, Rainier, Vesuv, Chimborazo |
| `volcano-types#cones-and-domes` | Merapi, Mount St. Helens, Pelée, Popocatépetl |
| `volcano-types#caldera` | Aira, Campi Flegrei, Piton de la Fournaise (Caldera), Grímsvötn, Kīlauea (Calderas), Krakatau, Novarupta, Ojos del Salado, Santorin, Taal, Tambora, Taupō (Caldera), Yellowstone, Laacher See, Teide |
| `volcano-types#fissures` | Reykjanes, Hekla, La Palma |
| `how-volcanoes-erupt#magma-and-gas` | Aira (Magmaspeicher) |
| `how-volcanoes-erupt#eruption-types` | Nyiragongo, Erebus, Villarrica (Lavasee), Ararat (Dampfausbruch) |
| `how-volcanoes-erupt#eruption-size` | Taupō (Supervulkan) |

- **Berichtigte Themen:** Laacher See, Teide und La Palma „Vulkantypen“ statt „Aufbau eines Vulkans“; Nyiragongo und Erebus „Ausbruchsarten“; Aira (Magmaspeicher) „Ausbruchsarten“; Kilimandscharo „Vulkanstatus“ wie beim Elbrus, weiter ohne Link.
- **Damit entfällt „Aufbau eines Vulkans“ als Thema.** Es gibt dazu kein Kapitel.
- **Bleiben ohne Link:** 43 Brücken zu Gefahren, Überwachung, Klima, Vulkanstatus und Fumarolen. Sie gehören zu späteren Kapiteln.
- **Strukturtest:** Jede Brücke mit einem der Themen Plattentektonik, Vulkantypen, Ausbruchsarten oder Ausbruchsstärke hat Pfad und vorhandenen Abschnitt.

### 7. Kopfbilder
Je ein Foto mit freier Lizenz (gemeinfrei, CC0, CC BY oder CC BY-SA): für Kapitel 3 ein Bild mit deutlich erkennbarer Vulkanform, für Kapitel 4 ein laufender Ausbruch. Beide sollen kein Motiv einer Detailseite wiederholen. Aufbereitung mit `scripts/prepare-detail-image.mjs --out`; mr-white prüft, bevor die Bilder eingecheckt werden.

## Risks / Trade-offs

- [Sechs Vulkantypen sprengen die Lesezeit] → Wortgrenze im Strukturtest; Sonderfälle stehen in den Vertiefungen.
- [Umstellung der Grafiken verändert Kapitel 2] → Eigener Schritt vor den neuen Kapiteln; bestehende Tests bleiben grün.
- [Zeichner der Querschnitte wird für das Kapitel angepasst und verändert Detailseiten] → Das neue Skript nutzt ihn unverändert; `npm run test:scripts` meldet veraltete Bilder.
- [Kugelvergleich wird als Größe des Vulkans missverstanden] → Der Hinweis unter dem Bild sagt, dass die Kugeln die ausgeworfene Menge zeigen.
- [Kapitel und Detailseiten widersprechen sich, etwa bei Typ oder Ausbruchsstärke] → mr-blue vergleicht beide.
- [Kapitel 4 greift Kapitel 5 und 6 vor] → Asche, Glutlawinen und Gefahren nur nennen, nicht erklären.

## Migration Plan

Kein Datenumbau. Für einen Rollback entfällt der `article` des Kapitels in `KNOWLEDGE_CHAPTERS`; die Linkziele der Brücken müssen dann ebenfalls zurück.

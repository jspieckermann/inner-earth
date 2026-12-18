## Context

Die Werkstatt hat ihr erstes Paket getragen (`add-detail-pages-mediterranean`): fünf Seiten, Ablauf mr-brown → mr-blue → mr-white → Tests, ein datengetriebener e2e-Test über alle fertigen Seiten.

Alle bisherigen Seiten liegen an Subduktionszonen. Die Werkstatt kann deshalb bisher nur Zacken zeichnen.

Vier Vulkane dieses Pakets gehören zur Startauswahl (`volcanoes.ts`, mit Kurzbeschreibung). Grímsvötn, Reykjanes und La Palma gehören zu den 50 bekanntesten Vulkanen (`famous-volcanoes.ts`, ohne Kurzbeschreibung); alle drei stehen in den Vulkandaten unter ihrer Kennung. Für die Mini-Karte gilt:
- `hekla` und `eyjafjallajokull` stehen in den Vulkandaten (`public/data/volcanoes.json`) unter derselben Kennung.
- `teide` steht dort als `tenerife` (GVP 383030).
- `laacher-see` fehlt dort ganz: Das GVP zählt ihn nicht zum Holozän.

Das Kartenskript bricht in beiden letzten Fällen ab, weil es den Hauptvulkan in den Vulkandaten sucht.

## Goals / Non-Goals

**Goals:**
- Sieben Seiten in der Qualität der bisherigen, die alle Prüfungen bestehen.
- Die Werkstatt trägt auch einen Rücken, an dem Platten auseinanderdriften, und Vulkane mitten in einer Platte.
- Die drei nötigen Erweiterungen der Werkstatt sind von Anfang an geplant, gespecct und getestet, nicht nachträglich.

**Non-Goals:**
- Keine neuen Abschnitte der Detailseite und keine neue Querschnitt-Vorlage.
- Keine Hotspot-Darstellung auf der Mini-Karte. Ob unter Kanaren und Eifel ein Hotspot liegt, ist umstritten. Das erklärt der Text, nicht die Karte.
- Keine Seiten für Katla oder andere Vulkane außerhalb von Startauswahl und Top 50. Elbrus, Ararat und Damavand gehören zu den Top 50, aber in ein eigenes Paket Kaukasus und Vorderasien.
- Keine Wissensartikel. Wissens-Brücken bleiben ohne Link, bis es die Artikel gibt.

## Decisions

### 1. Paket Nordatlantik und Mitteleuropa mit sieben Vulkanen
Hekla, Eyjafjallajökull, Teide und Laacher See bilden ein Paket. Es sind die übrigen europäischen Vulkane der Startauswahl. Dazu kommt Grímsvötn, einer der 50 bekanntesten Vulkane, aus demselben Grund wie Campi Flegrei im ersten Paket: Er liegt in derselben Region und bringt einen großen jüngeren Ausbruch (2011) mit. Er wurde zunächst übersehen und nachträglich aufgenommen. Ebenso nachträglich kommen Reykjanes (Ausbruchsserie bei Grindavík seit 2023) und La Palma (Cumbre Vieja 2021) dazu: die übrigen Vulkane der Top 50 im Nordatlantik. Teide zählt in den Daten zu Afrika, gehört politisch aber zu Spanien und liegt im selben Atlantik.
- **Gemeinsam:** Keiner liegt an einer Subduktionszone. Island liegt auf dem Mittelatlantischen Rücken, Teneriffa und die Eifel liegen mitten in einer Platte.
- **Getrennt:** Region und Überwachungsstelle unterscheiden sich: Isländischer Wetterdienst (Veðurstofa Íslands), IGN und INVOLCAN für die Kanaren, Landeserdbebendienst Rheinland-Pfalz für die Eifel. Das Paket teilt deshalb weniger Quellen als Süditalien. Das ist bewusst so, weil es die Werkstatt an neuen Plattensituationen prüft.
- **Alternative verworfen:** Indonesien und Philippinen (Krakatau, Merapi, Tambora, Pinatubo). Diese Region bietet mehr bekannte Ausbrüche, aber wieder Subduktion, und lehrt die Werkstatt nichts Neues.

### 2. Mini-Karten
| Karte | Vulkane | Plattensituation |
|---|---|---|
| Südisland | Hekla, Eyjafjallajökull (je ein Eintrag, gleicher Ausschnitt); Nachbarn Katla, Vestmannaeyjar, Torfajökull, Tindfjallajökull | Rücken mit Pfeilen, wenn PB2002 die Grenze durch Südisland passend legt und mr-blue das bestätigt. Sonst nur die Grenzlinie, und der Text erklärt die Vulkanzonen. |
| Vatnajökull | Grímsvötn; eigener Eintrag. Reicht der Ausschnitt Südisland, so dass Grímsvötn nicht am Rand liegt, nutzt er ihn; sonst ein eigener Ausschnitt mit Vatnajökull und Bárðarbunga. Grímsvötn erscheint außerdem als Nachbar auf den Karten von Hekla und Eyjafjallajökull, wenn er im Ausschnitt liegt. | Rücken mit Pfeilen auf der Östlichen Vulkanzone (`spreading.segment`), wie in Südisland |
| Südwestisland | Reykjanes; eigener Ausschnitt mit der Halbinsel Reykjanes; Nachbarn Krýsuvík-Trölladyngja (Fagradalsfjall), Brennisteinsfjöll, Hengill | Rücken; Pfeile nur, wenn PB2002 die Grenze entlang der Halbinsel passend legt und mr-blue das bestätigt (die Grenze verläuft dort schräg); sonst nur die Linie, und der Text erklärt die schräge Spreizung |
| Kanaren | Teide und La Palma (je ein Eintrag, gleicher Ausschnitt); Nachbarn El Hierro, Gran Canaria, Lanzarote, Fuerteventura, für La Palma zusätzlich Teneriffa | keine Grenze im Ausschnitt; die Bildunterschrift sagt, dass die nächste Plattengrenze weit entfernt ist |
| Eifel | Laacher See; Nachbar Westeifel-Vulkanfeld | keine Grenze im Ausschnitt; ebenso |

Die gemeinsamen Ausschnitte stehen einmal als Konstante in `detail-maps.config.mjs` und werden in beide Einträge übernommen, damit sie nicht auseinanderlaufen.

### 3. Erweiterung: Platten driften auseinander
- **Eintrag:** ein Karteneintrag kann `spreading: { near: [Länge, Breite] }` nennen, analog zu `subduction.near`. Gewählt wird die nächstgelegene Plattengrenze im Ausschnitt.
- **Darstellung:** Die Grenze wird als durchgezogene Linie gezeichnet, dazu zwei bis drei Pfeilpaare. Jedes Paar sitzt an einem Punkt der Grenze, beide Pfeile zeigen senkrecht zu ihr nach außen. `PlateMapGeo` erhält dafür `spreading?: { line, arrows }`, analog zu `subduction`.
- **Zugänglichkeit:** Die Pfeile sind Teil der Grafik. Die Bildunterschrift erklärt sie in Worten, wie heute die Zacken.
- **Abschnitt:** PB2002 fasst einen Rücken und eine anschließende Transformstörung oft zu einer Linie zusammen. In Südisland gilt das für die Östliche Vulkanzone und die Südisländische Erdbebenzone. Pfeile auf der Transformstörung wären falsch. Ein optionales `spreading.segment: { from, to }` begrenzt die Pfeilpaare deshalb auf den Teil der Grenze zwischen den Punkten, die `from` und `to` am nächsten liegen. Die Linie selbst wird ganz gezeichnet. Diese Ergänzung kam beim Schreiben der Seiten hinzu: Ohne sie lag in keinem Ausschnitt jedes Pfeilpaar auf der Vulkanzone.
- **Prüfung:** Ein Eintrag mit `spreading` und `subduction` zugleich ist erlaubt. Ein Eintrag mit `spreading` ohne `near` oder mit `segment` ohne `from` und `to` bricht ab.

### 4. Erweiterung: Hauptvulkan außerhalb der Vulkandaten
- **Suche:** Das Kartenskript sucht den Hauptvulkan zuerst unter seiner Kennung, dann über die GVP-Nummer aus der Startauswahl. So wird Teide als `tenerife` gefunden.
- **Fallback:** Fehlt er auch dann, nimmt das Skript die Koordinaten aus der Startauswahl. Das gilt für den Laacher See.
- **Kennung:** In `PlateMapGeo.volcanoes` steht der Hauptvulkan immer unter der Kennung der Seite (`teide`, `laacher-see`), damit Seite und Karte zusammenpassen.
- **Nachbarvulkane:** Für sie bleibt es streng. Eine unbekannte Kennung bricht wie bisher ab.
- **Umsetzung:** Das Skript liest die Startauswahl aus einer gemeinsamen Datenquelle. Es dupliziert die Koordinaten nicht in der Kartenkonfiguration.

### 5. Erweiterung: Eis im Querschnitt
- **Material:** `CrossSectionMaterial` erhält `ice`.
- **Darstellung:** Die Querschnitt-Komponente zeichnet Eis mit heller, bläulich-weißer Füllung und einem eigenen Muster aus kurzen waagrechten Strichen. So ist Eis nicht nur über die Farbe von Wasser zu unterscheiden. Die Kontur hat einen Kontrast von mindestens 3 : 1 zu allen Hintergründen des Querschnitts (Himmel, Gestein, Wasser).
- **Reihenfolge:** Eis wird über Gestein gezeichnet (`MATERIAL_ORDER`).
- **Keine Vorlagenänderung:** Der Gletscher ist ein zusätzlicher Teil (`extraParts`) mit eigener Form. Keine Vorlage bringt Eis von sich aus mit.

### 6. Querschnitte aus Vorlagen mit Besonderheit
| Vulkan | Vorlage | Anpassung |
|---|---|---|
| Hekla | `stratovolcano` | langgestreckter Rücken (niedrigere `height`); die Spalte Heklugjá als eigener Teil |
| Eyjafjallajökull | `stratovolcano` | Gletscher als Teil aus Eis über dem Gipfelkrater (Entscheidung 5) |
| Teide | `stratovolcano` | `seaLevel` als Inselvulkan; Caldera Las Cañadas als eigener Teil, aus deren Boden der Teide aufragt; Pico Viejo optional |
| Laacher See | `caldera` | `seaLevel: 'none'`; der See als eigener Teil mit Material Wasser; keine Beschriftung „Meeresspiegel“ |
| Grímsvötn | `caldera` | `seaLevel: 'none'`; das Eis des Vatnajökull als Teil aus Eis über der Caldera; der See unter dem Eis als Teil aus Wasser (Ursache der Gletscherläufe) |
| Reykjanes | `volcanic-field` | Schnitt quer zur Halbinsel; die Kraterreihe Sundhnúkur als eigener Teil; die Lage von Grindavík oder der Schutzwälle, wenn es die Form zulässt |
| La Palma | `stratovolcano` | `seaLevel` als Inselvulkan; langgestreckter Rücken der Cumbre Vieja (niedrigere `height`); der Kegel Tajogaite von 2021 als eigener Teil an der Flanke |

Formen der zusätzlichen Teile sind eigene Pfade im viewBox 960 × 440. Ihre Sichtprüfung erfolgt per Bildschirmfoto.

### 7. Kopfbilder von Wikimedia Commons
Wie beim ersten Paket: Je Vulkan ein Foto, das den Vulkan selbst zeigt, mindestens 1600 px breit nach dem 3:2-Zuschnitt. Nur freie Lizenzen, mr-white prüft jeden Bildnachweis. Beim Eyjafjallajökull ist ein Foto des Ausbruchs 2010 erlaubt, wenn der Vulkan darauf erkennbar ist.

### 8. Ablauf mit den Agenten
1. **Werkstatt zuerst:** Erweiterungen 3–5 mit Unit-Tests, damit mr-brown sie nutzen kann.
2. **mr-brown** schreibt alle vier Seiten. Er erzeugt Karten und Bilder mit den Skripten und meldet fehlende Belege.
3. **mr-blue** prüft alle Faktenaussagen und die Darstellung in Karte und Querschnitt, ausdrücklich auch, ob die Pfeile auf Island richtig liegen.
4. **mr-white** prüft Bild- und Datenrechte.
5. Befunde „falsch“, „widersprüchlich“ oder „kritisch“ werden behoben und erneut geprüft.
6. Danach folgen Tests, mr-orange (e2e) und mr-pink (Review), wie üblich.

## Risks / Trade-offs

- **PB2002 legt die Grenze durch Island grob.** Die Plattengrenze springt dort zwischen mehreren Vulkanzonen. Hekla und Eyjafjallajökull liegen nicht auf der Hauptachse. → Die Pfeile erscheinen nur, wenn mr-blue die Lage bestätigt. Sonst zeigt die Karte nur die Grenzlinie, und der Text erklärt die Vulkanzonen.
- **„Hekla ist überfällig“** taucht in Medien oft auf. → Keine Prognosen. Der Text nennt die Ausbruchsabstände als Vergangenheit und verweist auf den Isländischen Wetterdienst.
- **Laacher See: tiefe Erdbeben seit 2013** (Hensch et al. 2019) werden in Medien als Zeichen für einen Ausbruch gelesen. → Der Abschnitt „Heute“ nennt die Messungen mit Stand-Datum und ordnet sie ein, ohne Prognose.
- **Teneriffa: Unruhe seit 2016.** Erdbebenschwärme und Gasaustritt verändern sich schnell. → Ein Stand-Datum ist Pflicht, dazu der Verweis auf IGN und INVOLCAN.
- **Ursache von Kanaren und Eifel umstritten** (Hotspot, Randeffekte, Mantelströmung). → Der Text benennt die offenen Fragen. Die Karte zeigt keinen Hotspot (siehe Non-Goals).
- **Eis als neues Material** muss Kontrast und axe bestehen. → Die Werkstatt-Tests prüfen die Erweiterung, und der datengetriebene e2e-Test prüft axe auf der Seite des Eyjafjallajökull.
- **Erweiterungen am Kartenskript** könnten bestehende Karten verändern. → Alle fünf bestehenden Karten müssen nach dem Neuerzeugen unverändert sein. Dafür reicht `git diff` auf die `-map.ts`-Dateien.

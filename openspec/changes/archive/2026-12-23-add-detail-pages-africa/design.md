## Context

Die Werkstatt hat fünf Pakete getragen, zuletzt Anden und Mittelamerika ohne eigene Erweiterung. Sie kennt Subduktionszonen mit Zacken, Rücken mit Pfeilen, die von der Grenze weg zeigen (auch über Land, wie bei Hekla), Hotspots mit Spur, Eis, Lava und glühende Schmelze im Querschnitt und Hauptvulkane, die in den Vulkandaten fehlen oder unter anderer Kennung stehen. Der Ablauf ist eingespielt: mr-brown → mr-blue → mr-white → Sichtprüfung → Tests → mr-orange → mr-pink.

Zu den fünf Vulkanen:
- `kilimanjaro` und `nyiragongo` stehen in der Startauswahl (`volcanoes.ts`) mit Kurzbeschreibung. `erta-ale`, `cameroon` und `fournaise-piton-de-la` stehen in `famous-volcanoes.ts` ohne Kurzbeschreibung.
- Typen: Kilimandscharo, Nyiragongo und Kamerunberg sind Schichtvulkane, Erta Ale und Piton de la Fournaise Schildvulkane.
- Kilimandscharo (GVP 222150) fehlt in den Vulkandaten (`public/data/volcanoes.json`), weil das GVP ihn nicht zum Holozän zählt. Das Kartenskript findet ihn über seine Lage in der Startauswahl. Die anderen vier stehen in den Vulkandaten unter ihrer Kennung.
- Nachbarn in den Vulkandaten (Abstand gerundet):
  - Kilimandscharo: Meru (69 km), Chyulu Hills (73 km), Ol Doinyo Lengai (163 km)
  - Nyiragongo: Nyamulagira (14 km), Karisimbi (22 km), Mugogo (31 km)
  - Erta Ale: über 20 Vulkane der Afar-Senke, darunter Ale Bagu und Hayli Gubbi (je 11 km), Alu-Dalafilla (25 km), Dallol (81 km), Nabro (115 km)
  - Kamerunberg: Basilé auf Bioko (82 km), Tombel-Graben (87 km)
  - Piton de la Fournaise: keiner im Umkreis von 400 km
- PB2002 (`public/data/plates.json`):
  - Grenze 212 (Afrikanische/Somalische Platte) folgt dem **westlichen** Arm des Ostafrikanischen Grabens und läuft rund 28 km an Nyiragongo vorbei. Den östlichen Arm, an dem Kilimandscharo liegt, führt das Modell nicht; die nächste Grenze ist rund 760 km entfernt. Nach dem Modell liegt der Kilimandscharo damit auf der Somalischen Platte.
  - Grenze 105 (Afrikanische/Arabische Platte, Rotes Meer bis Afar) läuft rund 17 km an Erta Ale vorbei.
  - Kamerunberg: die nächste Grenze ist über 2.300 km entfernt.
  - Piton de la Fournaise: die nächste Grenze, der Zentralindische Rücken, ist rund 1.000 km entfernt.
- Die Beschriftung der Somalischen Platte gibt es im Datensatz der Weltkarte; die Detailkarten setzen ihre Beschriftungen selbst.

## Goals / Non-Goals

**Goals:**
- Fünf Seiten in der Qualität der bisherigen, die alle Prüfungen bestehen.
- Kein Umbau der Werkstatt. Die bestehenden Karten bleiben unangetastet.

**Non-Goals:**
- Keine neuen Abschnitte der Detailseite, keine neue Querschnitt-Vorlage und kein neues Material.
- Keine Zeichnung des östlichen Grabenarms, die nicht aus PB2002 stammt (Entscheidung 3).
- Keine Seiten für Nachbarvulkane (Meru, Ol Doinyo Lengai, Nyamulagira, Karisimbi, Dallol, Hayli Gubbi, Bioko und andere).
- Keine Seite zum Nyos-See (Gasausbruch 1986). Der Text des Kamerunbergs darf ihn als Teil der Kamerun-Linie erwähnen.
- Keine Wissensartikel. Wissens-Brücken bleiben ohne Link, bis es die Artikel gibt.

## Decisions

### 1. Paket Afrika mit fünf Vulkanen
Kilimandscharo und Nyiragongo sind die Vulkane der Startauswahl in Afrika ohne Seite. Dazu kommen Erta Ale, Kamerunberg und Piton de la Fournaise, die übrigen afrikanischen Vulkane der 50 bekanntesten.
- **Gemeinsam:** Keiner liegt an einer Subduktionszone. Das Paket zeigt drei Ursachen, die auf den bisherigen Seiten selten oder gar nicht vorkommen: Grabenbruch auf dem Festland, Vulkanismus fern jeder Plattengrenze und einen Hotspot unter ozeanischer Kruste nahe einem Kontinent.
- **Piton de la Fournaise** liegt im Indischen Ozean, rund 700 km östlich von Madagaskar. Er gehört geografisch zu Afrika und passt in kein anderes Paket.
- **Quellen:** GVP und die Fachliteratur, dazu je Vulkan die zuständige Stelle, deren Berichte teils auf Französisch sind:
  - Observatoire Volcanologique de Goma (OVG) für Nyiragongo
  - Observatoire Volcanologique du Piton de la Fournaise (OVPF) des IPGP für Piton de la Fournaise
  - für Erta Ale, Kamerunberg und Kilimandscharo die nationalen geologischen Stellen; mr-brown prüft, ob es eine ständige Überwachung gibt
- **Alternative verworfen:** die Vulkane des Kaukasus und Irans (Elbrus, Ararat, Damavand) dazunehmen. Sie liegen an der Kollision von Arabien und Eurasien, einer anderen Plattensituation.

### 2. Mini-Karten
| Karte | Vulkane | Ungefährer Ausschnitt | Plattensituation |
|---|---|---|---|
| Kilimandscharo und Meru | Kilimandscharo; Nachbarn Meru, Chyulu Hills, Ol Doinyo Lengai | von etwa 35,4° O bis 38,6° O, 1,8° S bis 4,2° S | keine Plattengrenze im Ausschnitt (Entscheidung 3) |
| Virunga und Kivusee | Nyiragongo; Nachbarn Nyamulagira, Karisimbi, Mugogo | von etwa 28,3° O bis 30,3° O, 0,6° S bis 2,1° S | Grenze 212 als Rücken mit Pfeilen (`spreading`) |
| Danakil | Erta Ale; Nachbarn eine Auswahl, etwa Alu-Dalafilla, Hayli Gubbi, Dallol, Afdera, Nabro | von etwa 39,2° O bis 42,4° O, 15° N bis 12,6° N | Grenze 105 als Rücken mit Pfeilen (`spreading`) |
| Golf von Guinea | Kamerunberg; Nachbarn Basilé (Bioko), Tombel-Graben | von etwa 7,8° O bis 10,6° O, 5,2° N bis 3,1° N | keine Plattengrenze |
| Maskarenen | Piton de la Fournaise; keine Nachbarn in den Vulkandaten | von etwa 54,6° O bis 58,4° O, 19,4° S bis 22,2° S | Hotspot unter La Réunion (`hotspot.at`) mit Spur über Mauritius (`hotspot.track`) |

- Die Ausschnitte sind Richtwerte. mr-brown legt sie so fest, dass Grenze, Hauptvulkan und Nachbarn gut lesbar sind.
- Welche Nachbarn erscheinen, wählt er aus den Vulkandaten. Bei Erta Ale nur so viele, dass sich die Beschriftungen nicht drängen.
- Kein Ausschnitt wird geteilt. Die Beschriftungen stehen jeweils in der eigenen Inhaltsdatei, wie bei Popocatépetl und Arenal.
- **Platten auf den Karten:**
  - Virunga: Afrikanische Platte im Westen, Somalische Platte im Osten, Grenze im Graben
  - Danakil: Afrikanische Platte im Westen und Süden, Arabische Platte im Nordosten
  - Kilimandscharo und Kamerunberg: der Name der Platte, auf der der Vulkan nach dem Modell liegt
- **Hotspot-Spur:** Mauritius ist etwa 8 bis 9 Mio. Jahre alt (älteste Laven; Moore u. a. 2011) und liegt im Ausschnitt. Die ältere Spur (Maskarenen-Plateau, Chagos, Dekkan-Trapp) liegt außerhalb. Der Text darf sie erwähnen.

### 3. Kilimandscharo ohne Plattengrenze auf der Karte
PB2002 führt den östlichen Arm des Ostafrikanischen Grabens nicht als Plattengrenze. Die Karte zeigt deshalb keine Grenze. Die Bildunterschrift sagt, dass der Kilimandscharo am Rand des östlichen Grabenarms liegt und dass das Plattenmodell diesen Arm nicht als Plattengrenze führt. Der Text erklärt den Graben in Worten.
- **Alternative verworfen:** eine Werkstatt-Option für eine eigene Grabenlinie. Sie wäre die erste Linie, die nicht aus PB2002 stammt, und würde Karte und Weltkarte auseinanderlaufen lassen.
- **Alternative verworfen:** Kilimandscharo und Nyiragongo auf eine gemeinsame Karte. Sie liegen rund 900 km auseinander; die Vulkane wären auf dieser Karte kaum zu unterscheiden.

### 4. Querschnitte aus Vorlagen mit Besonderheit

| Vulkan | Vorlage | Anpassung |
|---|---|---|
| Kilimandscharo | `stratovolcano` | größte Höhe, breiter Sockel; Gletscherreste am Gipfel des Kibo als Teil aus Eis; Mawenzi oder Shira als eigener Teil an der Flanke |
| Nyiragongo | `stratovolcano` | steiler Kegel; Lavasee im Krater als Teil aus glühender Schmelze (Material wie Magma, wie bei Villarrica und Kīlauea); Spalten an der Flanke, aus denen 2002 und 2021 Lava floss, als eigener Teil |
| Erta Ale | `shield` | sehr flach und niedrig; Lavasee in der Gipfelcaldera als Teil aus glühender Schmelze; Sockel in der Danakil-Senke, die teils unter dem Meeresspiegel liegt (nur im Text, kein Meer im Querschnitt) |
| Kamerunberg | `stratovolcano` | breiter, lang gestreckter Rücken; Lavaströme von 1999 und 2000 an der Flanke als Teil aus Lava; Meer nur, wenn der Schnitt zur Küste zeigt |
| Piton de la Fournaise | `shield` | Inselvulkan mit Meer; Caldera Enclos Fouqué als eigener Teil; Krater Dolomieu am Gipfel |

- Formen zusätzlicher Teile sind eigene Pfade im viewBox 960 × 440.
- **Lehre aus den bisherigen Paketen:**
  - Zusätzliche Teile und Marker am Gipfel werden erst nach der endgültigen Höhe gesetzt. Kein Marker liegt näher als 16 Einheiten am oberen Rand.
  - Ein Lavasee aus glühender Schmelze muss über dem Schlot liegen und darf nicht vom Schlot oder einem Marker verdeckt werden (Villarrica).

### 5. Kopfbilder von Wikimedia Commons
Wie bei den bisherigen Paketen:
- je Vulkan ein Foto, das den Vulkan selbst zeigt
- mindestens 1600 px breit nach dem 3:2-Zuschnitt
- nur freie Lizenzen
- mr-white prüft jeden Bildnachweis einzeln

Fotos von NASA, etwa Aufnahmen aus der Raumstation, sind meist gemeinfrei. mr-white prüft trotzdem bei jedem, wer es aufgenommen hat.

### 6. Ablauf mit den Agenten
1. **mr-brown** schreibt die Seiten in zwei Gruppen:
   - Ostafrikanischer Graben und Afar: Kilimandscharo, Nyiragongo, Erta Ale
   - Kamerunberg und Piton de la Fournaise

   Er erzeugt Karten und Bilder mit den Skripten, schreibt die Kurzbeschreibungen für Erta Ale, Kamerunberg und Piton de la Fournaise und meldet fehlende Belege.
2. **mr-blue** prüft je Gruppe alle Faktenaussagen und die Darstellung in Karte und Querschnitt. Ausdrücklich prüft er:
   - auf welcher Platte die Vulkane nach Modell und nach Fachliteratur liegen (Somalische Platte, Victoria-Mikroplatte, Danakil-Block)
   - die Opferzahlen am Nyiragongo 1977, 2002 und 2021
   - die Deutungen der Kamerun-Linie
   - die Spur des Réunion-Hotspots
   - Rückgang und Zukunft der Gletscher am Kilimandscharo
3. **mr-white** prüft nur die Bild- und Datenquellen dieses Pakets.
4. Befunde „falsch“, „widersprüchlich“ oder „kritisch“ werden behoben. Die erneute Prüfung umfasst nur diese Befunde und die geänderten Stellen.
5. Danach folgen Sichtprüfung, Tests, mr-orange (e2e) und mr-pink (Review), wie üblich.

### 7. e2e-Test „Weiterer bekannter Vulkan“
Der Test in `e2e/volcano-display-mode.spec.ts` braucht einen bekannten Vulkan ohne Detailseite und nutzt bisher den Kamerunberg. Er bekommt einen Vulkan, der nach diesem Paket noch keine Seite hat und so bald keine bekommt, etwa den Elbrus. Die erwarteten Werte (Land, Typ, Höhe, Status, letzter Ausbruch) kommen aus den Vulkandaten.

## Risks / Trade-offs

- **[Plattennamen in Ostafrika]** (PB2002 kennt nur Afrikanische und Somalische Platte; die Fachliteratur nennt zwischen den Grabenarmen die Victoria-Mikroplatte und in der Afar den Danakil-Block) → Text und Bildunterschrift nennen, wo das Modell vereinfacht. mr-blue prüft, dass Karte und Text sich nicht widersprechen.
- **[Kilimandscharo ohne Grenze auf der Karte]** → Entscheidung 3; die Bildunterschrift erklärt es.
- **[Kamerun-Linie umstritten]** (Hotspot oder Schwächezone in der Lithosphäre) → Der Text nennt beide Deutungen mit Quelle. Die Karte zeigt deshalb keinen Hotspot.
- **[Opferzahlen am Nyiragongo gehen auseinander]** → Der Text nennt eine Spanne oder die Herkunft der Zahl. mr-blue prüft jede Zahl.
- **[Lavaseen ändern sich]** (Nyiragongo leerte sich 2021; der Lavasee des Erta Ale verschwand 2017 zeitweise) → Der Text beschreibt den Lavasee mit Zeitangabe und Stand-Datum, nicht als dauernden Zustand.
- **[Keine ständige Überwachung]** (Erta Ale, Kamerunberg, Kilimandscharo) → Der Abschnitt „Heute“ nennt die zuständige Stelle und sagt ehrlich, wie überwacht wird, etwa per Satellit.
- **[Sicherheitslage und Reisen]** (Ostkongo, Afar) → „Besuchen“ gibt keine Reiseempfehlung und keine Einschätzung der Sicherheitslage. Der Text verweist auf die amtlichen Reisehinweise und nennt keine konkrete Lage, die schnell veraltet.
- **[Quellen auf Französisch]** (OVG, OVPF) → GVP-Berichte fassen sie auf Englisch zusammen. Französische Titel stehen in den Quellen unverändert.
- **[Wenige freie Fotos]** (Kamerunberg, Erta Ale) → mr-brown sucht auch nach Aufnahmen aus der Raumstation. Findet er kein geeignetes Bild, meldet er die Lücke, statt ein schwaches Bild zu nehmen.
- **[Gletscher am Kilimandscharo schwinden]** → Der Text nennt den Stand mit Jahr und Quelle und macht keine eigene Vorhersage, wann sie verschwunden sind.
- **[Hohe Kegel stoßen oben an den Rand]** (Kilimandscharo, Kamerunberg) → Entscheidung 4; die Sichtprüfung achtet ausdrücklich auf den oberen Rand.
- **[Afar-Karte überladen]** → Entscheidung 2; die Sichtprüfung achtet auf überlappende Beschriftungen.

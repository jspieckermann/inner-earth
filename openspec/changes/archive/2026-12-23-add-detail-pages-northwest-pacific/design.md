## Context

Die Werkstatt hat sechs Pakete getragen, zuletzt Anden und Mittelamerika sowie Afrika ohne eigene Erweiterung. Sie kennt Subduktionszonen mit Zacken (auch mehrere je Karte), Rücken mit Pfeilen, Hotspots mit Spur, Eis, Lava und glühende Schmelze im Querschnitt, Meer in Calderen (Taal) und Hauptvulkane, die in den Vulkandaten unter anderer Kennung stehen. Der Ablauf ist eingespielt: mr-brown → mr-blue → mr-white → Sichtprüfung → Tests → mr-orange → mr-pink. Re-Prüfungen umfassen nur die Befunde und die geänderten Stellen.

Zu den drei Vulkanen:
- `fuji` und `klyuchevskoy` stehen in der Startauswahl (`volcanoes.ts`) mit Kurzbeschreibung. `aira` steht in `famous-volcanoes.ts` als „Sakurajima“ mit Typ Caldera, ohne Kurzbeschreibung.
- **Fuji** steht in den Vulkandaten (`public/data/volcanoes.json`) als `fujisan` mit derselben GVP-Nummer 283030. Das Kartenskript findet ihn über die GVP-Nummer wie Ojos del Salado. `fujisan` darf nicht zusätzlich als Nachbar erscheinen.
- `aira` und `klyuchevskoy` stehen in den Vulkandaten unter ihrer Kennung.
- Nachbarn in den Vulkandaten (Abstand gerundet):
  - Fuji: Hakone (30 km), Izu-Tōbu (61 km), Yatsugatake (89 km), Izu-Ōshima (93 km), Asama (118 km)
  - Aira/Sakurajima: Yonemaru-Sumiyoshiike (22 km), Kirishima (44 km), Ata (46 km), Kikai (93 km), Kuchinoerabujima (133 km), Unzen (136 km)
  - Kljutschewskaja Sopka: Kamen (5 km), Besymjanny und Uschkowski (je 10 km), Simina (22 km), Tolbatschik (32 km), Udina (34 km), Schiwelutsch (80 km), Kisimen (105 km) und weitere
- PB2002 (`public/data/plates.json`):
  - Fuji: Drei Grenzen enden rund 37 km südlich des Gipfels (Nr. 85 nach Südwesten Richtung Nankai, Nr. 86 nach Osten Richtung Sagami, Nr. 112). Der Fuji steht nahe der Stelle, an der Eurasische, Nordamerikanische (bzw. Ochotskische) und Philippinische Platte zusammentreffen.
  - Sakurajima: Die nächste Grenze (Nr. 160, rund 48 km nördlich) läuft quer über Kyushu. Sie trennt in PB2002 die Amurische Platte im Norden von der kleinen Okinawa-Platte im Süden und setzt die Dehnung des Okinawa-Trogs an Land fort; der Okinawa-Trog selbst ist Grenze 159, westlich außerhalb des Ausschnitts. Der Graben, an dem die Philippinische Platte abtaucht (Grenzen 83 und 85), liegt östlich von Kyushu, weiter entfernt.
  - Kljutschewskaja Sopka: Der Kamtschatka-Graben liegt rund 235 km südöstlich (Nr. 68/69). Eine weitere Grenze (Nr. 109) läuft rund 127 km östlich nach Nordosten.

## Goals / Non-Goals

**Goals:**
- Drei Seiten in der Qualität der bisherigen, die alle Prüfungen bestehen.
- Kein Umbau der Werkstatt. Die bestehenden Karten bleiben unangetastet.
- Specs und Tests brauchen künftig keinen bestimmten Vulkan der Startauswahl mehr als Beispiel ohne Seite.

**Non-Goals:**
- Keine neuen Abschnitte der Detailseite, keine neue Querschnitt-Vorlage und kein neues Material.
- Keine eigene Seite für die Aira-Caldera neben Sakurajima. Die Kennung `aira` bleibt; die Seite heißt „Sakurajima“ wie in den Daten.
- Keine Seiten für Nachbarvulkane (Hakone, Izu-Ōshima, Kirishima, Besymjanny, Tolbatschik, Schiwelutsch und andere).
- Keine Wissensartikel. Wissens-Brücken bleiben ohne Link, bis es die Artikel gibt.

## Decisions

### 1. Paket Nordwestpazifik mit drei Vulkanen
Fuji und Kljutschewskaja Sopka sind die Vulkane der Startauswahl am Nordwestrand des Pazifiks ohne Seite. Dazu kommt Sakurajima aus den 50 bekanntesten.
- **Gemeinsam:** Alle liegen über einer abtauchenden ozeanischen Platte am Westrand des Pazifiks, aber jeweils in einer eigenen Lage: Dreifachpunkt beim Fuji, Caldera mit aktivem Kegel bei Sakurajima, Nordende des Kamtschatka-Grabens bei der Kljutschewskaja Sopka.
- **Quellen:** GVP und die Fachliteratur, dazu je Vulkan die zuständige Stelle:
  - Japan Meteorological Agency (JMA) für Fuji und Sakurajima, dazu das Sakurajima Volcano Research Center der Universität Kyoto
  - Kamchatka Volcanic Eruption Response Team (KVERT) für die Kljutschewskaja Sopka
- **Alternative verworfen:** Taupō und Ruapehu dazunehmen. Neuseeland liegt am Südwestrand des Pazifiks und gehört mit Hunga Tonga und Erebus in ein eigenes Paket.

### 2. Mini-Karten
| Karte | Vulkane | Ungefährer Ausschnitt | Plattensituation |
|---|---|---|---|
| Fuji und Izu | Fuji (über die GVP-Nummer); Nachbarn etwa Hakone, Izu-Tōbu, Izu-Ōshima, Yatsugatake | von etwa 136,9° O bis 141,1° O, 36,6° N bis 33,8° N | Nankai- und Sagami-Graben als Subduktionszonen mit Zacken zum Festland (`subduction` als Liste) |
| Kagoshima | Sakurajima; Nachbarn etwa Kirishima, Ata, Kikai | von etwa 129,4° O bis 132,6° O, 33,0° N bis 30,4° N | Gräben 83 und 85 mit Zacken; Grenze 160 (Amurische/Okinawa-Platte, quer über Kyushu) ohne Zacken |
| Kamtschatka | Kljutschewskaja Sopka; Nachbarn eine Auswahl, etwa Besymjanny, Tolbatschik, Schiwelutsch, Kisimen | von etwa 157,6° O bis 164,8° O, 57,6° N bis 54,4° N | Kamtschatka-Graben mit Zacken nach Nordwesten (`upperPlate`); Grenze 109 ohne Zacken |

- Die Ausschnitte sind Richtwerte. mr-brown legt sie so fest, dass Gräben, Hauptvulkan und Nachbarn gut lesbar sind.
- Bei der Kljutschewskaja Sopka liegen Kamen, Besymjanny und Uschkowski nur 5–10 km entfernt. Auf der Karte erscheinen nur so viele Nachbarn, dass sich Marker und Beschriftungen nicht drängen; Besymjanny und Tolbatschik sind Pflicht (siehe Spec).
- Kein Ausschnitt wird geteilt. Die Beschriftungen stehen jeweils in der eigenen Inhaltsdatei.
- Wo eine Grenze ohne Zacken erscheint oder eine Grenze nicht die abtauchende Platte zeigt (Grenze 160 über Kyushu), erklärt die Bildunterschrift die Vereinfachung, wie bei Cotopaxi und Luzon.

### 3. Querschnitte aus Vorlagen mit Besonderheit

| Vulkan | Vorlage | Anpassung |
|---|---|---|
| Fuji | `stratovolcano` | große Höhe, sehr regelmäßiger Kegel; Hōei-Krater von 1707 an der Südostflanke als eigener Teil; ältere Vulkane im Inneren (Komitake, Alter Fuji) als eigener Teil |
| Sakurajima | `caldera` | Aira-Caldera mit Meer (`seaLevel`, Bucht von Kagoshima); Kegel von Sakurajima am Südrand der Caldera als eigener Teil; Magmaspeicher unter der Caldera |
| Kljutschewskaja Sopka | `stratovolcano` | größte Höhe, sehr steiler Kegel; Gletscher am Gipfel als Teil aus Eis; Nebenkrater an der Flanke als eigener Teil |

- Formen zusätzlicher Teile sind eigene Pfade im viewBox 960 × 440.
- **Lehre aus den bisherigen Paketen:** Zusätzliche Teile und Marker am Gipfel werden erst nach der endgültigen Höhe gesetzt. Kein Marker liegt näher als 16 Einheiten am oberen Rand. Teile aus glühender Schmelze dürfen nicht vom Schlot oder einem Marker verdeckt werden.

### 4. Kopfbilder von Wikimedia Commons
Wie bei den bisherigen Paketen:
- je Vulkan ein Foto, das den Vulkan selbst zeigt
- mindestens 1600 px breit nach dem 3:2-Zuschnitt
- nur freie Lizenzen, deren Herkunft belegt ist: eigenes Werk mit Lizenz auf Commons, bestandene Lizenzprüfung (etwa bei Flickr-Bildern) oder gemeinfreie Behördenbilder
- Lizenzangaben nur des Hochladenden ohne Beleg der Quelle reichen nicht (Lehre aus dem Bild von Planet Labs beim Erta Ale)
- mr-white prüft jeden Bildnachweis einzeln

### 5. Ablauf mit den Agenten
1. **mr-brown** schreibt die Seiten in zwei Gruppen, parallel:
   - Japan: Fuji und Sakurajima
   - Kamtschatka: Kljutschewskaja Sopka

   Er erzeugt Karten und Bilder mit den Skripten, schreibt die Kurzbeschreibung für Sakurajima und meldet fehlende Belege. Die Seiten trägt die Hauptsitzung ein.
2. **mr-blue** prüft je Gruppe alle Faktenaussagen und die Darstellung in Karte und Querschnitt. Ausdrücklich prüft er:
   - welche Platten am Fuji zusammentreffen und welche Gräben die Karte zeigt
   - Datum und Ablauf des Hōei-Ausbruchs 1707 und seinen Zusammenhang mit dem Erdbeben davor
   - Alter und Ausbruch der Aira-Caldera und die Rolle von Sakurajima darin
   - Höhe der Kljutschewskaja Sopka (sie ändert sich mit Ausbrüchen) und die Deutung ihrer Lage am Ende des Grabens
3. **mr-white** prüft nur die Bild- und Datenquellen dieses Pakets.
4. Befunde „falsch“, „widersprüchlich“ oder „kritisch“ werden behoben. Die erneute Prüfung umfasst nur diese Befunde und die geänderten Stellen.
5. Danach folgen Sichtprüfung, Tests, mr-orange (e2e) und mr-pink (Review), wie üblich.

### 6. Beispiele ohne Detailseite
Der Fuji ist bisher das Beispiel für „Vulkan ohne Detailseite“. Nach diesem Paket haben nur noch Taupō und Erebus aus der Startauswahl keine Seite, und das nächste Paket deckt beide ab. Ein Wechsel auf einen anderen Vulkan der Startauswahl hielte deshalb nur ein Paket lang.
- **Specs:** Wo ein konkreter Vulkan nötig ist (Platzhalter-Adresse), steht der Shasta (`shasta`, USA). Er gehört nicht zu den 50 bekanntesten Vulkanen und bekommt nach dem Konzept keine Seite. Die Szenarien „Startauswahl ohne fertige Seite“ bleiben, nennen aber keinen bestimmten Vulkan. Die Hervorhebung des Markers vergleicht den Vesuv mit einem bekannten Vulkan ohne Seite, ohne ihn zu nennen.
- **Unit-Tests:** `app.spec.ts`, `detail-pages.spec.ts` und die übrigen Tests mit einer Adresse ohne Seite nutzen den Shasta; der Marker-Test der Weltkarte wählt einen bekannten Vulkan ohne Seite aus den Daten.
- **e2e-Tests:** Platzhalter und Barrierefreiheit nutzen den Shasta. Die Hervorhebung vergleicht den Vesuv mit einem bekannten Vulkan ohne Seite aus den Daten, weil der Shasta nur in der Ansicht „Alle Vulkane“ und dort meist in einer Gruppe steckt. Tests, die einen bekannten Vulkan ohne Seite oder einen Vulkan der Startauswahl ohne Seite brauchen, wählen ihn aus den Daten (`DETAIL_PAGE_IDS` und die Vulkanlisten). Gibt es keinen solchen Vulkan mehr, überspringt sich der Test mit Begründung. Das gilt auch für den Test „Weiterer bekannter Vulkan“, der bisher den Elbrus fest nennt.
- **Alternative verworfen:** Taupō als neues festes Beispiel. Er bekommt im nächsten Paket eine Seite.

## Risks / Trade-offs

- **[Fuji als Beispiel in vielen Tests]** → Entscheidung 6; mr-orange passt die Tests an und prüft, dass keiner mehr den Fuji ohne Seite voraussetzt.
- **[Bekannte Vulkane ohne Seite gehen aus]** → Die Tests wählen sie aus den Daten und überspringen sich mit Begründung, wenn keiner mehr übrig ist.
- **[Drei Platten am Fuji]** (PB2002 unterscheidet Amurische und Ochotskische Platte; einfache Darstellungen sprechen von Eurasischer und Nordamerikanischer Platte) → Text und Bildunterschrift nennen, wo das Modell vereinfacht. mr-blue prüft, dass Karte und Text sich nicht widersprechen.
- **[Grenze ohne Abtauchen bei Sakurajima]** → Entscheidung 2; die Bildunterschrift erklärt, welche Grenze die Karte zeigt.
- **[Name und Kennung bei Sakurajima]** (Kennung `aira`, Name „Sakurajima“, Typ Caldera) → Der Text erklärt, dass Sakurajima der aktive Vulkan in der Aira-Caldera ist. Steckbrief und Querschnitt passen dazu.
- **[Höhe der Kljutschewskaja Sopka schwankt]** (GVP 4.754 m, andere Angaben bis rund 4.850 m) → Der Text nennt die Herkunft der Höhe. Die Höhe in `volcanoes.ts` bleibt bei der GVP-Angabe, es sei denn, mr-blue begründet eine Änderung.
- **[Aktive Vulkane, Warnstufen ändern sich schnell]** (Sakurajima, Kljutschewskaja Sopka) → Stand-Datum ist Pflicht. Der Text nennt keine Warnstufe und verweist auf JMA bzw. KVERT.
- **[Kulturelle und religiöse Bedeutung des Fuji]** (Welterbe als Kulturstätte, Verehrung, Pilgerwege) → Sachlich und mit Quelle, ohne Wertung und ohne Exotik.
- **[Gefahren für Tokio]** (Asche des Fuji, Gefahrenkarten) → Der Text beschreibt belegte Szenarien als solche und macht keine eigene Vorhersage.
- **[Quellen auf Japanisch oder Russisch]** → GVP-Berichte und englische Seiten von JMA und KVERT fassen sie zusammen. Originaltitel stehen in den Quellen unverändert.
- **[Dichte Nachbarn auf Kamtschatka]** → Entscheidung 2; die Sichtprüfung achtet auf überlappende Marker und Beschriftungen.
- **[Hohe Kegel stoßen oben an den Rand]** (Fuji, Kljutschewskaja Sopka) → Entscheidung 3; die Sichtprüfung achtet auf den oberen Rand.

## Context

Die Werkstatt hat zwei Pakete getragen (`add-detail-pages-mediterranean`, `add-detail-pages-north-atlantic`). Sie kennt Subduktionszonen, Rücken mit Pfeilen, Eis im Querschnitt und Hauptvulkane außerhalb der Vulkandaten. Der Ablauf ist eingespielt: mr-brown → mr-blue → mr-white → Tests.

Zu den Kennungen der sieben Vulkane:
- `mount-st-helens` steht in den Vulkandaten als `st-helens` (GVP 321050). Das Kartenskript findet ihn als Hauptvulkan über die GVP-Nummer. Auf der Karte des Rainier ist er Nachbar und steht dort unter `st-helens`, wie Teneriffa auf der Karte von La Palma.
- `yellowstone` fehlt in den Vulkandaten (GVP 325010, nicht im Holozän-Datensatz; siehe `NOT_HOLOCENE` in `volcano-data.spec.ts`). Seine Lage kommt aus der Startauswahl, wie beim Laacher See.
- `rainier`, `popocatepetl`, `mauna-loa`, `kilauea` und `novarupta` stehen in den Vulkandaten unter ihrer Kennung.
- PB2002 enthält die Juan-de-Fuca-, die Cocos-, die Pazifische und die Nordamerikanische Platte. Alle drei Subduktionszonen sind also mit den vorhandenen Mitteln zeichenbar.

Mount Rainier und Novarupta stehen in `famous-volcanoes.ts` ohne Kurzbeschreibung. Novarupta steht dort als Caldera. Ein Kommentar in der Datei nennt das schon als fraglich („eher Lavadom“).

## Goals / Non-Goals

**Goals:**
- Sieben Seiten in der Qualität der bisherigen, die alle Prüfungen bestehen.
- Die Werkstatt kann einen Hotspot zeigen. Die Erweiterung ist von Anfang an geplant, gespecct und getestet.

**Non-Goals:**
- Keine neuen Abschnitte der Detailseite, keine neue Querschnitt-Vorlage und kein neues Material.
- Keine Hotspots auf den Karten bestehender Seiten. Bei Kanaren, Eifel und Ätna ist ein Hotspot umstritten. Dort erklärt weiter der Text.
- Keine Seiten für Nachbarvulkane (Adams, Hood, Baker, Iztaccíhuatl, Pico de Orizaba, Katmai, Mauna Kea, Hualālai, Kamaʻehuakanaloa).
- Mittel- und Südamerika (Fuego, Arenal, Cotopaxi, Ojos del Salado und andere) gehören in ein eigenes Paket.
- Keine Wissensartikel. Wissens-Brücken bleiben ohne Link, bis es die Artikel gibt.

## Decisions

### 1. Paket Nordamerika und Hawaii mit sieben Vulkanen
Mount St. Helens, Yellowstone, Popocatépetl, Mauna Loa und Kīlauea sind die Vulkane der Startauswahl in Nordamerika und auf Hawaii. Dazu kommen Mount Rainier und Novarupta, die Vulkane der Top 50 in derselben Region.
- **Gemeinsam:** Alle liegen in den USA oder in Mexiko. Die Quellenlage ist ähnlich: Die Vulkanobservatorien des USGS (CVO, YVO, HVO, AVO) decken sechs der sieben Vulkane ab, CENAPRED den Popocatépetl.
- **Zwei Plattensituationen:** Vier Vulkane liegen an Subduktionszonen. Drei liegen über einem Hotspot.
- **Hawaii gehört dazu**, obwohl es geografisch zu Ozeanien zählt. Es gehört politisch zu den USA, und seine Quellen (USGS HVO) sind dieselben.
- **Alternative verworfen:** Indonesien und Philippinen (Krakatau, Tambora, Pinatubo, Merapi, Mayon, Taal, Agung). Dieses Paket hat nur drei Vulkane der Startauswahl statt fünf, und es bringt wieder nur Subduktion.
- **Alternative verworfen:** Amerika als ein Paket. Mit Mittel- und Südamerika wären es mehr als acht Vulkane, und der Ausschnitt reicht über mehrere Regionen.

### 2. Mini-Karten
| Karte | Vulkane | Plattensituation |
|---|---|---|
| Kaskaden | Mount St. Helens und Mount Rainier (je ein Eintrag, gleicher Ausschnitt); Bogen Baker, Glacier Peak, Rainier, St. Helens, Adams, Hood von Nord nach Süd | Subduktionszone der Juan-de-Fuca-Platte vor der Küste, Zacken nach Osten zur Nordamerikanischen Platte (`upperPlate`) |
| Yellowstone | Yellowstone; Ausschnitt mit der Snake River Plain bis Idaho; Nachbarn nur, wenn die Vulkandaten dort Holozän-Vulkane führen (etwa Craters of the Moon) | keine Grenze im Ausschnitt; Hotspot mit Spur nach Südwesten (Entscheidung 3) |
| Zentralmexiko | Popocatépetl; Bogen des Transmexikanischen Vulkangürtels (etwa Colima, Nevado de Toluca, Popocatépetl, Pico de Orizaba); Nachbar Iztaccíhuatl | Subduktionszone der Cocos-Platte im Süden, Zacken nach Norden. Der Bogen liegt schräg zum Graben. Das erklärt der Text. |
| Hawaii | Mauna Loa und Kīlauea (je ein Eintrag, gleicher Ausschnitt von Kauaʻi bis Kamaʻehuakanaloa); Nachbarn Mauna Kea, Hualālai, Haleakalā, Kamaʻehuakanaloa | keine Grenze im Ausschnitt; Hotspot unter der Südostküste der Insel Hawaiʻi, Spur zu den älteren Inseln im Nordwesten; Pfeil der Plattenbewegung nach Nordwesten |
| Katmai | Novarupta; Nachbarn Katmai, Trident, Mageik, Griggs; Ausschnitt bis zum Aleutengraben südöstlich von Kodiak | Subduktionszone der Pazifischen Platte, Zacken nach Nordwesten |

Wie bisher stehen gemeinsame Ausschnitte einmal als Konstante in `detail-maps.config.mjs`. Der Bogen folgt der Reihenfolge im Eintrag. Für die Kaskaden ist das Nord nach Süd. Die Beschreibung im Konfigurationskopf („von West nach Ost“) wird auf „entlang des Bogens“ berichtigt.

### 3. Erweiterung: Hotspot
- **Eintrag:** Ein Karteneintrag kann `hotspot: { at: [Länge, Breite], track?: [[Länge, Breite], …] }` nennen. `track` nennt die älteren Punkte der Spur von alt nach jung. Die Spur endet von selbst beim Hotspot. Die Punkte setzt mr-brown nach Quellen. mr-blue prüft sie.
- **Warum gesetzte Punkte statt Geodaten:** Es gibt keinen freien, weltweit einheitlichen Datensatz von Hotspots, der zu GVP und PB2002 passt. Die Lage ist eine fachliche Aussage mit Quelle, wie der Text.
- **Darstellung:** `PlateMapGeo` erhält `hotspot?: { at: [x, y]; track?: string }`. Die Karte zeichnet den Hotspot als zwei konzentrische Kreise, den äußeren gestrichelt. Die Spur ist eine gepunktete Linie. Beides unterscheidet sich in der Form von den Vulkanen (gefüllte Punkte) und den Plattengrenzen (durchgezogene Linien), nicht nur in der Farbe. Die Kontur hat mindestens 3 : 1 Kontrast zu Land und Meer.
- **Beschriftung:** Wie die anderen Beschriftungen der Karte kommt „Hotspot“ aus den `labels` des Inhalts. Die Bildunterschrift erklärt Hotspot und Spur in Worten.
- **Prüfung:** Liegt `at` außerhalb des Ausschnitts, bricht das Skript ab. Ebenso bei einer Spur ohne älteren Punkt. Spurpunkte außerhalb des Ausschnitts sind erlaubt und werden abgeschnitten, weil die Spur über den Rand hinausreichen darf.
- **Alternative verworfen:** den Hotspot nur als Beschriftung setzen. Ohne eigene Form wäre er von einem Vulkan nicht zu unterscheiden, und die Spur ließe sich nicht zeigen.

### 4. Querschnitte aus Vorlagen mit Besonderheit
| Vulkan | Vorlage | Anpassung |
|---|---|---|
| Mount St. Helens | `stratovolcano` | niedrigerer, abgeschnittener Gipfel; nach Norden offener Krater; Lavadom im Krater als eigener Teil; Ablagerung des Bergsturzes von 1980 als eigener Teil am Fuß |
| Mount Rainier | `stratovolcano` | Gletscher als Teile aus Eis am Gipfel und an den Flanken; Ablagerungen früherer Schlammströme (Lahare) als eigener Teil im Tal |
| Yellowstone | `caldera` | `seaLevel: 'none'`; System aus heißem Wasser unter den Geysiren als Teil aus Wasser; zwei Magmakörper übereinander (oben rhyolithisch, tiefer basaltisch), wenn mr-blue das bestätigt |
| Popocatépetl | `stratovolcano` | große Höhe; Gipfelkrater mit wachsendem und zerstörtem Lavadom als eigener Teil |
| Mauna Loa | `shield` | `seaLevel` als Inselvulkan, mit einem großen Teil des Vulkans unter dem Meer; der unter seinem Gewicht eingedrückte Meeresboden als eigener Teil; Riftzone als eigener Teil |
| Kīlauea | `shield` | `seaLevel` als Inselvulkan; Caldera mit dem Krater Halemaʻumaʻu als eigener Teil; Ostriftzone als eigener Teil (Ausbruch 2018) |
| Novarupta | `lava-dome` | Ablagerungen im Valley of Ten Thousand Smokes als eigener Teil; ein seitlicher Weg des Magmas unter dem Katmai als Teil aus Schlotmaterial, wenn die Form das zulässt |

Formen der zusätzlichen Teile sind eigene Pfade im viewBox 960 × 440. Ihre Sichtprüfung erfolgt per Bildschirmfoto.

### 5. Novarupta als Lavadom
Novarupta steht in den Daten als Caldera. Der Ausbruch von 1912 ließ aber den Gipfel des Katmai einstürzen, rund 10 km entfernt. Am Ausbruchsort selbst blieb ein Lavadom. Die Seite nutzt deshalb die Lavadom-Vorlage. Der Typ in `famous-volcanoes.ts` wird auf `lava-dome` berichtigt, wenn mr-blue das bestätigt. Sonst bleibt der Typ, und der Querschnitt nutzt trotzdem die Lavadom-Vorlage. Der Text erklärt dann den Unterschied.

### 6. Kopfbilder von Wikimedia Commons
Wie bei den bisherigen Paketen: Je Vulkan ein Foto, das den Vulkan selbst zeigt, mindestens 1600 px breit nach dem 3:2-Zuschnitt. Nur freie Lizenzen, mr-white prüft jeden Bildnachweis. Fotos des USGS sind als Werke von US-Bundesbehörden gemeinfrei und deshalb erste Wahl. mr-white prüft trotzdem jedes einzelne, weil nicht jedes Bild in USGS-Sammlungen von einer Bundesbehörde stammt. Bei Mount St. Helens ist ein Foto des Ausbruchs 1980 erlaubt, bei Kīlauea eines des Lavasees, wenn der Vulkan darauf erkennbar ist.

### 7. Ablauf mit den Agenten
1. **Werkstatt zuerst:** Erweiterung 3 mit Skript- und Unit-Tests, damit mr-brown sie nutzen kann.
2. **mr-brown** schreibt die Seiten in zwei Gruppen:
   - Subduktion: St. Helens, Rainier, Popocatépetl, Novarupta
   - Hotspot: Yellowstone, Mauna Loa, Kīlauea

   Je Gruppe höchstens vier Seiten, damit Prüfung und Korrektur überschaubar bleiben. Er erzeugt Karten und Bilder mit den Skripten und meldet fehlende Belege.
3. **mr-blue** prüft je Gruppe alle Faktenaussagen und die Darstellung in Karte und Querschnitt, ausdrücklich die Lage von Hotspot und Spur.
4. **mr-white** prüft Bild- und Datenrechte.
5. Befunde „falsch“, „widersprüchlich“ oder „kritisch“ werden behoben und erneut geprüft.
6. Danach folgen Tests, mr-orange (e2e) und mr-pink (Review), wie üblich.

## Risks / Trade-offs

- **[Yellowstone wird oft als „überfällig“ dargestellt]** → Keine Prognosen. Der Text nennt die drei großen Ausbrüche als Vergangenheit, ordnet die Wahrscheinlichkeit nach dem YVO ein und verweist auf das Observatorium.
- **[Ursprung des Yellowstone-Hotspots umstritten]** (tiefer Mantelplume gegen flachere Ursachen) → Die Karte zeigt die Spur, die gut belegt ist. Der Text benennt die offene Frage nach der Tiefe.
- **[Lage des Hawaii-Hotspots ist eine Fläche, kein Punkt]** → Die Kennzeichnung ist ein Kreis mit erkennbarer Ausdehnung, kein Punkt. Die Bildunterschrift sagt „ungefähr“. mr-blue bestätigt die Lage.
- **[Kīlauea und Popocatépetl ändern sich schnell]** (Ausbruchsphasen, Warnstufen) → Ein Stand-Datum ist Pflicht. Der Text verweist auf HVO und CENAPRED. Er nennt keine aktuelle Warnstufe, die schnell veraltet.
- **[Kaskadenbogen von Nord nach Süd]** → Das Skript übernimmt die Reihenfolge des Eintrags. Ein Skript-Test sichert ab, dass ein Bogen von Nord nach Süd nicht umsortiert wird.
- **[Hotspot-Erweiterung könnte bestehende Karten verändern]** → Alle zwölf bestehenden Karten müssen nach dem Neuerzeugen unverändert sein. Dafür reicht `git diff` auf die `-map.ts`-Dateien.
- **[Gemeinfreiheit von USGS-Bildern wird überschätzt]** → mr-white prüft Urheber und Lizenz jedes Bildes einzeln (Entscheidung 6).
- **[Hawaiische Namen mit ʻOkina und Makron]** (Kīlauea, Halemaʻumaʻu, Hualālai) → Die Namen erscheinen in beiden Sprachen in der richtigen Schreibweise. Kennungen bleiben ASCII. Der e2e-Test prüft die Hauptüberschrift „Kīlauea“.

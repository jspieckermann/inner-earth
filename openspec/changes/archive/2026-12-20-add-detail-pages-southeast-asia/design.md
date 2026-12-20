## Context

Die Werkstatt hat drei Pakete getragen (Mittelmeer, Nordatlantik, Nordamerika und Hawaii). Sie kennt Subduktionszonen, Rücken mit Pfeilen, Hotspots mit Spur, Eis im Querschnitt und Hauptvulkane außerhalb der Vulkandaten. Gemeinsame Kartenausschnitte mehrerer Seiten stehen einmal im Kartenskript und, für die Beschriftungen, in einem eigenen Modul (`hawaii-plate-map.ts`, `cascades-plate-map.ts`), damit keine Seite den Inhalt einer anderen mitlädt. Der Ablauf ist eingespielt: Werkstatt → mr-brown → mr-blue → mr-white → Sichtprüfung → Tests → mr-orange → mr-pink.

Zu den sieben Vulkanen:
- `krakatau`, `merapi`, `tambora` und `pinatubo` stehen in der Startauswahl (`volcanoes.ts`) mit Kurzbeschreibung, `mayon`, `taal` und `agung` in `famous-volcanoes.ts` ohne Kurzbeschreibung. Alle sieben stehen in den Vulkandaten unter ihrer Kennung.
- Krakatau heißt auf Englisch „Krakatoa“, auf Deutsch „Krakatau“. Agung heißt auf Englisch „Mount Agung“.
- Typen: Krakatau und Taal sind Calderen, die übrigen fünf Schichtvulkane.
- Der Kopfkommentar in `famous-volcanoes.ts` nennt „Agung 2022 (Phase endet meist 2019)“ als offenen Punkt.
- PB2002 (`public/data/plates.json`) enthält den Sundagraben südlich von Sumatra und Java, den Manilagraben westlich von Luzon und den Philippinengraben östlich von Bicol (geprüft an Stichpunkten). Alle Subduktionszonen des Pakets sind also aus den vorhandenen Daten zeichenbar.
- Das Kartenskript nimmt heute genau eine Subduktionszone je Karte (`subduction: { near, teethSide | upperPlate }`). `PlateMapGeo.subduction` ist `{ line, teeth }`, zwei SVG-Pfade.
- Die Querschnitt-Vorlagen beschriften jede Wasserfläche mit „Meeresspiegel“; Ort über `seaLabelX` einstellbar, Text nicht.

## Goals / Non-Goals

**Goals:**
- Sieben Seiten in der Qualität der bisherigen, die alle Prüfungen bestehen.
- Die Werkstatt kann mehrere Subduktionszonen je Karte zeigen und die Wasseroberfläche eigen beschriften. Beides ist geplant, gespecct und getestet, bevor mr-brown schreibt.

**Non-Goals:**
- Keine neuen Abschnitte der Detailseite, keine neue Querschnitt-Vorlage und kein neues Material.
- Kein Pfeil der Plattenbewegung je Subduktionszone. Eine Karte behält höchstens einen Pfeil.
- Keine Seiten für Nachbarvulkane (Anak Krakatau als eigener Vulkan, Bromo, Semeru, Batur, Rinjani, Bulusan und andere).
- Japan und Kamtschatka (Fuji, Aira/Sakurajima, Klyuchevskoy) gehören in ein eigenes Paket.
- Keine Wissensartikel. Wissens-Brücken bleiben ohne Link, bis es die Artikel gibt.

## Decisions

### 1. Paket Südostasien mit sieben Vulkanen
Krakatau, Merapi, Tambora und Pinatubo sind die Vulkane der Startauswahl in Südostasien. Dazu kommen Mayon, Taal und Agung aus den 50 bekanntesten Vulkanen in derselben Region.
- **Gemeinsam:** Alle liegen an Subduktionszonen am Westrand des Pazifiks, in Indonesien oder auf den Philippinen. Die Quellen sind ähnlich gebaut: je eine staatliche Überwachungsstelle (in Indonesien das Zentrum für Vulkanologie, beim Merapi das Observatorium in Yogyakarta; auf den Philippinen PHIVOLCS), dazu GVP und die Fachliteratur zu den großen Ausbrüchen.
- **Alternative verworfen:** Südamerika (Cotopaxi, Ojos del Salado, Nevado del Ruiz, Chimborazo, Villarrica). Es hat nur zwei Vulkane der Startauswahl.
- **Alternative verworfen:** Ostasien als ein Paket mit Japan und Kamtschatka. Mit ihnen wären es mehr als acht Vulkane, und die Ausschnitte reichen über mehrere Plattensituationen.

### 2. Mini-Karten
| Karte | Vulkane | Plattensituation |
|---|---|---|
| Sundastraße und Java | Krakatau und Merapi (je ein Eintrag, gleicher Ausschnitt von der Südspitze Sumatras bis Zentraljava); Nachbarn aus den Vulkandaten auf Java, etwa Gede-Pangrango, Papandayan, Slamet, Merbabu | Subduktionszone am Sundagraben im Süden, Zacken nach Norden |
| Bali bis Sumbawa | Agung und Tambora (je ein Eintrag, gleicher Ausschnitt); Nachbarn etwa Batur, Rinjani, Sangeang Api | Subduktionszone am Sundagraben im Süden, Zacken nach Norden |
| Luzon | Pinatubo, Taal und Mayon (je ein Eintrag, gleicher Ausschnitt über ganz Luzon bis Bicol); jeder der drei ist auf den Karten der anderen Nachbar | Manilagraben im Westen, Zacken nach Osten; Philippinengraben im Osten, Zacken nach Westen (Entscheidung 3) |

Die gemeinsamen Beschriftungen jedes Ausschnitts stehen in einem eigenen Modul (`sunda-java-plate-map.ts`, `bali-sumbawa-plate-map.ts`, `luzon-plate-map.ts`) wie bei Hawaii und den Kaskaden. Welche Nachbarn erscheinen, wählt mr-brown aus den Vulkandaten. Er nennt sie im Eintrag, und das Skript bricht ab, wenn einer fehlt.
- **Alternative verworfen:** eine Karte für den ganzen Sundabogen von Krakatau bis Tambora. Der Ausschnitt wäre rund 1.400 km breit, die Nachbarn wären kaum zu lesen, und die Inseln Bali, Lombok und Sumbawa wären nur Striche.

### 3. Erweiterung: mehrere Subduktionszonen
- **Eintrag:** `subduction` darf ein einzelner Eintrag bleiben oder eine Liste davon sein. Jeder Listeneintrag hat wie bisher `near` und `teethSide` oder `upperPlate`. Bestehende Einträge bleiben unverändert.
- **Darstellung ohne neues Datenmodell:** Das Skript legt die Linien aller Zonen in den einen Pfad `subduction.line` und alle Zacken in den einen Pfad `subduction.teeth`. Ein SVG-Pfad darf aus mehreren Teilpfaden bestehen. `PlateMapGeo`, die Kartenkomponente und die Legende bleiben deshalb gleich. Die Legende nennt die Subduktionszone einmal, wie im Spec-Szenario verlangt.
- **Bestehende Karten:** Für einen einzelnen Eintrag erzeugt das Skript genau die bisherigen Pfade. Alle neunzehn bestehenden `-map.ts`-Dateien bleiben nach dem Neuerzeugen byteweise gleich. Das prüft `git diff`.
- **Prüfung:** Fehlt bei einem Listeneintrag die Richtung, bricht das Skript wie bisher ab, mit dem Index des Eintrags. Finden zwei Einträge dieselbe nächstgelegene Plattengrenze, bricht es ebenfalls ab. Sonst würde dieselbe Grenze zweimal gezeichnet, vielleicht mit entgegengesetzten Zacken.
- **Alternative verworfen:** `PlateMapGeo.subduction` als Liste. Das hätte alle bestehenden Kartenmodule, die Komponente und ihre Tests verändert, ohne dass sich an der Darstellung etwas ändert.
- **Alternative verworfen:** zwei getrennte Karten für West- und Ostluzon. Gerade das Bild der Insel zwischen zwei Gräben erklärt die Lage von Pinatubo, Taal und Mayon.

### 4. Erweiterung: Beschriftung der Wasseroberfläche
- Die Optionen des Querschnitts erhalten `seaLabel?: Localized`. Ohne sie bleibt die Beschriftung „Meeresspiegel“ / „Sea level“. Ort wie bisher über erste Wasserfläche oder `seaLabelX`.
- Taal nutzt „Seespiegel“ / „Lake level“. Der Taalsee liegt nur wenige Meter über dem Meer, ist aber ein See. Die Beschriftung „Meeresspiegel“ wäre dort falsch.
- **Alternative verworfen:** den See als zusätzlichen Teil aus Wasser zeichnen und den Meeresspiegel weglassen. Dann fehlte die Linie der Wasseroberfläche, und die Form des Sees müsste von Hand zur Caldera passen. Die Vorlage füllt die Caldera schon richtig.

### 5. Querschnitte aus Vorlagen mit Besonderheit
| Vulkan | Vorlage | Anpassung |
|---|---|---|
| Krakatau | `caldera` | `seaLevel` mit Meer in und um die Caldera, wie Santorin; Anak Krakatau als eigener Teil, vom Calderaboden bis über das Meer; die Inselreste Rakata, Sertung und Panjang als Calderawand |
| Merapi | `stratovolcano` | Lavadom am Gipfel als eigener Teil; Ablagerungen von Glutlawinen an der Südflanke als eigener Teil |
| Tambora | `stratovolcano` | breitester Krater (`craterWidth` 1,3), umbenannt in „Gipfelcaldera von 1815“; geringere Höhe; Ablagerungen von 1815 an den Flanken als eigener Teil; `seaLevel` niedrig, damit das Meer an beiden Seiten der Halbinsel zu sehen ist |
| Pinatubo | `stratovolcano` | niedrige Höhe (der Gipfel verlor 1991 rund 260 m); breitester Krater, umbenannt in „Caldera von 1991“; Kratersee als Teil aus Wasser; Lahar-Ablagerungen im Tal als eigener Teil |
| Mayon | `stratovolcano` | große Höhe und schmaler Krater für den steilen, ebenmäßigen Kegel; Lahar-Ablagerungen am Fuß als eigener Teil |
| Taal | `caldera` | Wasser in der Caldera mit `seaLabel` „Seespiegel“ (Entscheidung 4); die Vulkaninsel im See als eigener Teil, mit ihrem Hauptkrater |
| Agung | `stratovolcano` | große Höhe, tiefer Gipfelkrater; Ablagerungen von Glutlawinen und Laharen von 1963 als eigener Teil |

- Tambora und Pinatubo bleiben bei der Schichtvulkan-Vorlage, weil die Vulkandaten sie als Schichtvulkan führen und die Spec die Vorlage des Typs verlangt. Ihre Calderen sind Gipfelcalderen auf einem Kegel. Das zeigt die Vorlage mit breitem, umbenanntem Krater besser als die flache Caldera-Vorlage.
- Formen zusätzlicher Teile sind eigene Pfade im viewBox 960 × 440. **Lehre aus Popocatépetl:** Ändert sich die Höhe, wandern Gipfel und Krater. Zusätzliche Teile und Marker am Gipfel werden deshalb erst nach der endgültigen Höhe gesetzt, und kein Marker liegt näher als 16 Einheiten am oberen Rand.

### 6. Kopfbilder von Wikimedia Commons
Wie bei den bisherigen Paketen: je Vulkan ein Foto, das den Vulkan selbst zeigt, mindestens 1600 px breit nach dem 3:2-Zuschnitt; nur freie Lizenzen; mr-white prüft jeden Bildnachweis einzeln. Fotos von USGS oder NASA sind als Werke von US-Bundesbehörden meist gemeinfrei, etwa die Aufnahmen vom Pinatubo 1991. mr-white prüft trotzdem bei jedem, wer es aufgenommen hat. Bei Pinatubo ist ein Foto des Ausbruchs 1991 erlaubt, bei Krakatau eines von Anak Krakatau, wenn die Lage in der Caldera erkennbar ist.

### 7. Ablauf mit den Agenten
1. **Werkstatt zuerst:** Erweiterungen 3 und 4 mit Skript- und Unit-Tests, danach alle bestehenden Karten neu erzeugen und unverändert finden.
2. **mr-brown** schreibt die Seiten in zwei Gruppen:
   - Indonesien: Krakatau, Merapi, Tambora, Agung
   - Philippinen: Pinatubo, Mayon, Taal

   Er erzeugt Karten und Bilder mit den Skripten, schreibt die Kurzbeschreibungen für Mayon, Taal und Agung und meldet fehlende Belege.
3. **mr-blue** prüft je Gruppe alle Faktenaussagen und die Darstellung in Karte und Querschnitt, ausdrücklich die Richtung der Zacken an beiden Gräben um Luzon, die Opferzahlen und das letzte Ausbruchsjahr von Agung.
4. **mr-white** prüft Bild- und Datenrechte.
5. Befunde „falsch“, „widersprüchlich“ oder „kritisch“ werden behoben und erneut geprüft.
6. Danach folgen Sichtprüfung, Tests, mr-orange (e2e) und mr-pink (Review), wie üblich.

## Risks / Trade-offs

- **[Opferzahlen gehen weit auseinander]** (Tambora 1815 von rund 10.000 direkten bis über 70.000 Toten mit Hungersnot; Krakatau 1883 die amtliche Zahl von 36.417) → Der Text nennt eine Spanne oder die Herkunft der Zahl. mr-blue prüft jede Zahl.
- **[Falsche Zacken an einem der beiden Gräben]** → Je Graben ein Punkt der oberen Platte auf Luzon (`upperPlate`). Ein Skript-Test mit zwei Gräben und entgegengesetzten Zacken; mr-blue prüft die Richtung auf der erzeugten Karte.
- **[Nächstgelegene Grenze in dichtem Grenzgebiet falsch gewählt]** → `near` liegt direkt auf dem Graben. Das Skript bricht ab, wenn zwei Einträge dieselbe Grenze treffen. Die Sichtprüfung zeigt, ob die richtigen Linien Zacken tragen.
- **[Bestehende Karten ändern sich durch die Erweiterung]** → Einzelne Einträge erzeugen dieselben Pfade wie bisher; `git diff` auf alle `-map.ts`-Dateien muss leer sein.
- **[Mayon, Taal, Merapi und Agung sind oft aktiv, Warnstufen ändern sich schnell]** → Stand-Datum ist Pflicht. Der Text nennt keine Warnstufe und verweist auf PHIVOLCS bzw. die indonesischen Stellen.
- **[Letzter Ausbruch Agung 2019 oder 2022]** → mr-blue entscheidet nach Quellen. Bestätigt er 2019, wird `famous-volcanoes.ts` berichtigt und eine dokumentierte Ausnahme im Abgleich mit den GVP-Daten ergänzt, wie bei Novarupta.
- **[Heilige Berge und Glauben vor Ort]** (Agung mit dem Tempel Besakih, Merapi in der javanischen Überlieferung) → Sachlich und mit Quelle, ohne Wertung und ohne Exotik. mr-blue prüft die Fakten; Aussagen über Glauben stehen nur mit Beleg im Text.
- **[Hohe Kegel stoßen oben an den Rand]** (Mayon, Agung) → Entscheidung 5; die Sichtprüfung achtet ausdrücklich auf den oberen Rand.
- **[Quellen der Überwachungsstellen nur auf Indonesisch oder Tagalog oder schwer erreichbar]** → GVP-Berichte fassen sie auf Englisch zusammen. mr-brown nennt die Stelle und belegt mit dem erreichbaren Bericht.
- **[Zwei Namen für Krakatau]** → Die Namen stehen in den Vulkandaten fest („Krakatau“ / „Krakatoa“). Kennung bleibt `krakatau`. Der e2e-Test prüft die englische Hauptüberschrift „Krakatoa“.

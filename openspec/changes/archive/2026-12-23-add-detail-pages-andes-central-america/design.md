## Context

Die Werkstatt hat vier Pakete getragen (Mittelmeer, Nordatlantik, Nordamerika und Hawaii, Südostasien). Sie kennt eine oder mehrere Subduktionszonen mit Zacken zur Seite oder zu einem Punkt der oberen Platte, Rücken mit Pfeilen, Hotspots mit Spur, Eis und Lava im Querschnitt, eine eigene Beschriftung der Wasseroberfläche und Hauptvulkane, die in den Vulkandaten unter anderer Kennung stehen. Gemeinsame Kartenausschnitte mehrerer Seiten stehen einmal im Kartenskript, als Konstante mit Ausschnitt, Subduktionszone und Bogen, und für die Beschriftungen in einem eigenen Modul. Der Ablauf ist eingespielt: mr-brown → mr-blue → mr-white → Sichtprüfung → Tests → mr-orange → mr-pink.

Zu den sieben Vulkanen:
- `cotopaxi` und `ojos-del-salado` stehen in der Startauswahl (`volcanoes.ts`) mit Kurzbeschreibung, `chimborazo`, `ruiz-nevado-del`, `villarrica`, `fuego` und `arenal` in `famous-volcanoes.ts` ohne Kurzbeschreibung.
- Alle sind Schichtvulkane.
- Ojos del Salado steht in den Vulkandaten als `ojos-del-salado-nevados` mit derselben GVP-Nummer 355130. Der Kopfkommentar von `volcanoes.ts` nennt seine Höhe als offenen Punkt („je nach Vermessung“).
- Die anderen sechs stehen in den Vulkandaten unter ihrer Kennung.
- Die Namen sind in beiden Sprachen gleich.
- PB2002 (`public/data/plates.json`) enthält den Tiefseegraben vor allen sieben Küsten (geprüft an Stichpunkten):
  - Kolumbien und Ecuador: Grenze 82, rund 2,6–2,8° westlich der Vulkane
  - Atacama und Südchile: Grenze 79
  - Guatemala: Grenzen 57/53 mit Tripelpunkt rund 1,9° südlich des Fuego
  - Costa Rica: Grenze 216 vor Nicoya
- Dazu kommen zwei Grenzen ohne Zacken über Land:
  - Grenze 220 (Nordandenblock) läuft rund 3 km an Cotopaxi und 10 km an Chimborazo vorbei.
  - Grenze 214 (Panama-Platte) läuft rund 12 km nördlich an Arenal vorbei.
  - Grenze 52 (Nordamerikanische/Karibische Platte) läuft rund 100 km östlich am Fuego vorbei.

## Goals / Non-Goals

**Goals:**
- Sieben Seiten in der Qualität der bisherigen, die alle Prüfungen bestehen.
- Das erste Paket ohne Erweiterung der Werkstatt. Die bestehenden Karten bleiben unangetastet.

**Non-Goals:**
- Keine neuen Abschnitte der Detailseite, keine neue Querschnitt-Vorlage und kein neues Material.
- Kein Ausblenden einzelner Plattengrenzen aus PB2002. Die Bildunterschrift erklärt Vereinfachungen (Entscheidung 3).
- Keine Seiten für Nachbarvulkane (Tungurahua, Sangay, Pichincha, Tolima, Llaima, Lanín, Acatenango, Agua, Pacaya, Poás, Irazú und andere).
- Montagne Pelée und Soufrière Hills (Kleine Antillen) gehören in ein eigenes Paket.
- Keine Wissensartikel. Wissens-Brücken bleiben ohne Link, bis es die Artikel gibt.

## Decisions

### 1. Paket Anden und Mittelamerika mit sieben Vulkanen
Cotopaxi und Ojos del Salado sind die Vulkane der Startauswahl in Amerika südlich von Mexiko ohne Seite. Dazu kommen Chimborazo, Nevado del Ruiz, Villarrica, Fuego und Arenal aus den 50 bekanntesten Vulkanen.
- **Gemeinsam:** Alle liegen am Ostrand des Pazifiks über einer abtauchenden ozeanischen Platte, der Nazca-Platte in Südamerika und der Cocos-Platte in Mittelamerika.
- **Gemeinsame Quellen:** Je Land eine staatliche Überwachungsstelle, deren Berichte meist auf Spanisch sind, dazu GVP und die Fachliteratur zu den großen Ausbrüchen:
  - Servicio Geológico Colombiano mit dem Observatorium in Manizales
  - Instituto Geofísico der Escuela Politécnica Nacional in Ecuador
  - SERNAGEOMIN mit OVDAS in Chile
  - INSIVUMEH in Guatemala
  - OVSICORI in Costa Rica
- **Alternative verworfen:** Pelée und Soufrière Hills dazunehmen. Mit neun Vulkanen wäre das Paket größer als acht, und die Kleinen Antillen liegen an einer anderen Subduktionszone am Atlantik.
- **Alternative verworfen:** Mexiko und Mittelamerika mit Popocatépetl zusammenfassen. Popocatépetl hat schon eine Seite.

### 2. Mini-Karten
| Karte | Vulkane | Ungefährer Ausschnitt | Plattensituation |
|---|---|---|---|
| Anden Ecuadors | Cotopaxi und Chimborazo (je ein Eintrag, gleicher Ausschnitt); Nachbarn etwa Guagua Pichincha, Antisana, Iliniza, Quilotoa, Tungurahua, Sangay | von etwa 81,7° W bis 77,2° W, 0,6° N bis 2,7° S | Graben vor der Küste, Zacken nach Osten (`upperPlate` auf dem Festland); Grenze 220 ohne Zacken über Land |
| Kolumbianische Zentralkordillere | Nevado del Ruiz; Nachbarn etwa Cerro Bravo, Santa Isabel, Tolima, Machín | von etwa 79° W bis 74,2° W, 7° N bis 3,4° N | Graben vor der Küste, Zacken nach Osten; weitere Grenzen ohne Zacken im Norden und Osten |
| Atacama | Ojos del Salado; Nachbarn etwa Incahuasi, Tipas, El Cóndor, Falso Azufre | von etwa 72,6° W bis 67,6° W, 25,2° S bis 29° S | Graben vor der Küste, Zacken nach Osten |
| Araukanien | Villarrica; Nachbarn etwa Llaima, Sollipulli, Quetrupillán, Lanín, Mocho-Choshuenco | von etwa 75,4° W bis 70,6° W, 37,6° S bis 41,2° S | Graben vor der Küste, Zacken nach Osten |
| Hochland Guatemalas | Fuego; Nachbarn Acatenango und Agua, dazu etwa Pacaya, Atitlán, Tolimán, Santa María | von etwa 92,6° W bis 89,2° W, 15,6° N bis 13° N | Graben vor der Küste, Zacken nach Nordosten (`upperPlate`) |
| Costa Rica | Arenal; Nachbarn etwa Rincón de la Vieja, Miravalles, Tenorio, Poás, Irazú, Turrialba | von etwa 86,4° W bis 83° W, 11,6° N bis 8,9° N | Graben vor Nicoya, Zacken nach Nordosten; Grenze 214 ohne Zacken über Land |

- Die Ausschnitte sind Richtwerte. mr-brown legt sie so fest, dass Graben, Hauptvulkan und Nachbarn gut lesbar sind.
- Welche Nachbarn erscheinen, wählt er aus den Vulkandaten. Er nennt sie im Eintrag, und das Skript bricht ab, wenn einer fehlt.
- Nur Cotopaxi und Chimborazo teilen einen Ausschnitt. Er steht als Konstante mit Bogen im Kartenskript, wie bei Java und Bali, und die Beschriftungen stehen in einem Modul `ecuador-plate-map.ts`.
- Die anderen fünf Karten haben ihre Beschriftungen in der eigenen Inhaltsdatei, wie Popocatépetl.
- **Ojos del Salado:** Das Skript findet den Hauptvulkan über die GVP-Nummer, wie bei Mount St. Helens. Er darf nicht zusätzlich unter `ojos-del-salado-nevados` als Nachbar erscheinen, sonst stünde er doppelt auf der Karte.
- **Alternative verworfen:** eine Karte für Kolumbien und Ecuador zusammen. Der Ausschnitt von Ruiz bis Chimborazo wäre über 700 km hoch und hätte zusammen mit dem Graben im Westen ein Hochformat, das nicht in die Karte passt.

### 3. Grenzen ohne Zacken über Land
PB2002 zeichnet in Ecuador die Grenze des Nordandenblocks quer durch die Anden, fast durch Cotopaxi, und in Costa Rica die Grenze der Panama-Platte nahe Arenal. Die Karten zeigen diese Linien wie alle Grenzen des Modells. Die Bildunterschrift sagt, dass das Plattenmodell dort stark vereinfacht, wie bei Luzon (siehe Spec). Die Sichtprüfung achtet darauf, dass die Linie den Marker des Cotopaxi nicht verdeckt und seine Beschriftung lesbar bleibt.
- **Alternative verworfen:** eine Werkstatt-Option zum Ausblenden einzelner Grenzen. Sie würde die Karte gegenüber dem Plattenmodell der Weltkarte verfälschen. Für die zwei Fälle reicht die Erklärung in Worten.

### 4. Querschnitte aus Vorlagen mit Besonderheit
Alle sieben nutzen die Vorlage `stratovolcano`.

| Vulkan | Anpassung |
|---|---|
| Cotopaxi | große Höhe, schmaler Krater; Gletscher am Gipfel als Teil aus Eis; Ablagerungen von Schlammströmen im Tal als eigener Teil |
| Chimborazo | größte Höhe; Gletscher als Teil aus Eis; Krater umbenannt oder verkleinert, da kein offener Gipfelkrater; eine belegte Besonderheit wie Ablagerungen eines alten Flankenabbruchs als eigener Teil |
| Nevado del Ruiz | breiter, flacherer Kegel; Arenas-Krater; Gletscher als Teil aus Eis; Ablagerungen des Schlammstroms von 1985 im Tal als eigener Teil |
| Ojos del Salado | große Höhe auf hohem Sockel; kein Gletscher; Gipfelkrater mit Fumarolen oder eine andere belegte Besonderheit als eigener Teil |
| Villarrica | mittlere Höhe; Lavasee im Gipfelkrater als Teil aus glühender Schmelze (Material wie Magma, wie der Lavasee des Kīlauea); Gletscher an den Flanken als Teil aus Eis |
| Fuego | große Höhe; Ablagerungen der Glutlawinen von 2018 in einer Schlucht als eigener Teil |
| Arenal | geringe Höhe, junger, steiler Kegel; Lavaströme von 1968 bis 2010 an den Flanken als Teil aus Lava |

- Formen zusätzlicher Teile sind eigene Pfade im viewBox 960 × 440.
- **Lehre aus Popocatépetl, Mayon und Agung:** Ändert sich die Höhe, wandern Gipfel und Krater. Zusätzliche Teile und Marker am Gipfel werden deshalb erst nach der endgültigen Höhe gesetzt. Kein Marker liegt näher als 16 Einheiten am oberen Rand. Bei Gletschern am Gipfel gilt das ausdrücklich.

### 5. Kopfbilder von Wikimedia Commons
Wie bei den bisherigen Paketen:
- je Vulkan ein Foto, das den Vulkan selbst zeigt
- mindestens 1600 px breit nach dem 3:2-Zuschnitt
- nur freie Lizenzen
- mr-white prüft jeden Bildnachweis einzeln

Fotos von USGS oder NASA, etwa Aufnahmen aus der Raumstation, sind meist gemeinfrei. mr-white prüft trotzdem bei jedem, wer es aufgenommen hat.

### 6. Ablauf mit den Agenten
1. **mr-brown** schreibt die Seiten in zwei Gruppen:
   - Nordanden: Nevado del Ruiz, Cotopaxi, Chimborazo
   - Südanden und Mittelamerika: Ojos del Salado, Villarrica, Fuego, Arenal

   Er erzeugt Karten und Bilder mit den Skripten, schreibt die Kurzbeschreibungen für Chimborazo, Nevado del Ruiz, Villarrica, Fuego und Arenal und meldet fehlende Belege.
2. **mr-blue** prüft je Gruppe alle Faktenaussagen und die Darstellung in Karte und Querschnitt. Ausdrücklich prüft er:
   - die Richtung der Zacken an allen Gräben
   - die Opferzahlen von Armero und Fuego
   - die Höhe und den Rang des Ojos del Salado
   - die Aussage zum Chimborazo und dem Erdmittelpunkt
   - welche Platte unter welcher abtaucht
3. **mr-white** prüft Bild- und Datenrechte.
4. Befunde „falsch“, „widersprüchlich“ oder „kritisch“ werden behoben und erneut geprüft.
5. Danach folgen Sichtprüfung, Tests, mr-orange (e2e) und mr-pink (Review), wie üblich.

## Risks / Trade-offs

- **[Opferzahlen gehen auseinander]** (Armero 1985 rund 23.000 bis über 25.000; Fuego 2018 mit amtlich bestätigten Toten und vielen Vermissten) → Der Text nennt eine Spanne oder die Herkunft der Zahl. mr-blue prüft jede Zahl.
- **[Höhe und Rang des Ojos del Salado]** (GVP 6.879 m, neuere Vermessungen bis rund 6.893 m; „höchster Vulkan“ und „höchster aktiver Vulkan“ werden in Quellen verschieden verwendet) → Der Text nennt die Herkunft der Höhe und sagt genau, in welchem Sinn er der höchste ist. Die Höhe in `volcanoes.ts` bleibt bei der GVP-Angabe, es sei denn, mr-blue begründet eine Änderung.
- **[Chimborazo und der Erdmittelpunkt]** → Die Aussage beruht auf der Abplattung der Erde. Der Text belegt sie mit einer Quelle und rechnet keine eigene Zahl.
- **[Ungenaue Plattennamen]** (PB2002 führt Nordandenblock und Panama-Platte als eigene Platten; der Text spricht von Nazca-Platte unter Südamerika und Cocos-Platte unter Mittelamerika) → Bildunterschrift nach Entscheidung 3; mr-blue prüft, dass Karte und Text sich nicht widersprechen.
- **[Grenze durch Cotopaxi verdeckt den Marker]** → Sichtprüfung auf Smartphone und Desktop. Notfalls werden der Ausschnitt oder der Versatz der Beschriftung angepasst.
- **[Fuego, Villarrica, Ruiz und Cotopaxi sind oft aktiv, Warnstufen ändern sich schnell]** → Stand-Datum ist Pflicht. Der Text nennt keine Warnstufe und verweist auf die zuständige Stelle.
- **[Quellen der Überwachungsstellen nur auf Spanisch]** → GVP-Berichte fassen sie auf Englisch zusammen. mr-brown nennt die Stelle und belegt mit dem erreichbaren Bericht. Spanische Titel stehen in den Quellen unverändert.
- **[Glauben und Namen der Menschen vor Ort]** (Mapuche-Name des Villarrica, Bedeutung der Berge für die Menschen in Ecuador) → Sachlich und mit Quelle, ohne Wertung und ohne Exotik. Aussagen über Glauben stehen nur mit Beleg im Text.
- **[Hohe Kegel stoßen oben an den Rand]** (Chimborazo, Cotopaxi, Ojos del Salado, Fuego) → Entscheidung 4; die Sichtprüfung achtet ausdrücklich auf den oberen Rand.
- **[Hauptvulkan doppelt auf der Karte]** (Ojos del Salado) → Entscheidung 2; die Sichtprüfung zeigt, ob er einmal erscheint.

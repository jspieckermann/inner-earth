## Context

Motivation: siehe proposal.md. Für den Ansatz wichtig:

- **Querschnitt:** `CrossSection` beschreibt je Teil einen SVG-Pfad und ein Material (`magma`, `conduit`, `water`, `strata`, `lava`, `ice`), dazu das Gelände. Alle Querschnitte nutzen den `viewBox` 960 × 440. `cross-section.ts` füllt die Pfade heute mit Verläufen und Mustern.
- **Mini-Karte:** Ausschnitte stehen in `scripts/detail-maps.config.mjs`, die Geometrie entsteht in `scripts/lib/detail-map.mjs` (abstandstreue Zylinderprojektion mit Breitenkorrektur).
- **Vorhanden:** `scripts/lib/knowledge-scenes.mjs` und `render-knowledge-images.mjs` rendern GLSL-Szenen im Playwright-Browser. `detailImageLoader` lädt `-800` und `-1600`.
- Muster für Fuji, Santorin und Eyjafjallajökull (Querschnitt) sowie Fuji und Santorin (Karte) sind gerendert und vom Auftraggeber gutgeheißen.

## Goals / Non-Goals

**Goals:**
- Alle 50 Seiten ohne Handarbeit je Vulkan; eine neue Seite braucht nur zwei Skriptaufrufe.
- Bedienung, Texte, Umrisse und Barrierefreiheit bleiben gleich.

**Non-Goals:**
- Kein Rendern im Browser des Nutzers.
- Keine höhere Genauigkeit der Plattengrenzen oder Umrisse.

## Decisions

### 1. Fertige Bilder statt Rendern zur Laufzeit
- **Was:** WebP-Dateien `cross-section-{800,1600}` und `map-{640,1280}` unter `public/images/volcanoes/<id>/`, eingebunden mit `NgOptimizedImage`, nicht vorrangig geladen. Das SVG liegt deckungsgleich darüber.
- **Alternative:** WebGL auf der Seite. Verworfen: braucht Akku und GPU, fällt auf manchen Geräten aus und würde die e2e-Tests stark verlangsamen.

### 2. Querschnitt aus Materialmasken
- **Was:** `scripts/render-cross-sections.mjs` lädt den Inhalt jedes Vulkans, zeichnet die Pfade je Material als Maske und berechnet Abstandsfelder (Tiefe unter der Oberfläche, Abstand zu Magma und Schlot). Ein Shader malt daraus die Oberflächen. Die Zeichenreihenfolge entspricht `MATERIAL_ORDER`, die deshalb in eine gemeinsame Datei zieht.
- **Schichten:** Jeder Teil hat seine eigenen Schichten. Sie folgen seiner Oberkante; `shape.layers` legt Abweichungen fest: `'flat'` für waagrechte Lagen (Calderawände der Vorlage, Las Cañadas) oder einen Linienzug, dem sie folgen (Mount St. Helens: Kegel vor 1980; Monte Somma: Hang nach Norden; Mauna Loa: durchgebogener Meeresboden). Das Gelände ist oben geschichtet, unter Vulkanfeldern und Lavadomen eben, bei Calderen durchgehend massig.
- **Benachbarte Teile aus gleichem Material** (etwa Fujis jüngere Schichten und die älteren Vulkane darunter) erhalten eine sichtbare Grenze und leicht verschiedene Tönung. Im Muster fehlte das noch.
- **Eis** behält neben der Farbe eine eigene Struktur aus Spalten und eine helle Kante.
- **Alternative:** Bilder einzeln zeichnen oder von einer Bild-KI erzeugen lassen. Verworfen: Umrisse und Klickflächen würden nicht mehr sicher zusammenpassen, die Fachprüfung wäre je Bild nötig.

### 3. Kartenrelief aus Höhendaten
- **Was:** `scripts/render-map-relief.mjs` lädt die Höhenkacheln für den Ausschnitt, rechnet sie in die Projektion der Karte um, schattiert Land und Meeresboden und färbt Land nach NASA Blue Marble ein. Die Umrechnung kommt aus `detail-map.mjs`, damit Bild und Linien nicht auseinanderlaufen. Heruntergeladene Kacheln bleiben in einem ignorierten Zwischenordner.
- **Meer oder Land:** Nicht jeder Punkt unter null ist Meer. Als Meer gilt nur, was unter null liegt und mit offenem Wasser außerhalb der Natural-Earth-Küste zusammenhängt. Sonst stünde etwa die Afar-Senke am Erta Ale unter Wasser.
- **Eingedeichtes Tiefland:** Flaches Land knapp unter null (Niederlande) bleibt Land, wenn das Satellitenbild dort kein Wasser zeigt.
- **Fehler in den Vorlagen:** Drei Sonderfälle stehen als Option am Kartenausschnitt: `ice` (die Höhendaten zeigen in der Antarktis den Fels unter dem Eis), `seabed: false` (fehlerhafte Tiefen im Kaspischen Meer, Messspuren vor dem Erebus) und `haze` (Wolkenreste über dem Tiefland Ecuadors und Kolumbiens). Kacheln direkt an der Datumsgrenze sind ab Zoomstufe 8 verschoben und werden aus Stufe 7 gebildet.
- **Seen** stammen aus Natural Earth 1:10 Mio. und dem Satellitenbild. Fehlt ein See in beiden (Arenal, Afrera), nennt der Kartenausschnitt unter `lakes` einen Punkt darin; gefüllt wird die ebene Fläche in den Höhendaten. In der Antarktis kommen Küste und Schelfeis ebenfalls aus Natural Earth 1:10 Mio.
- **Küstenlinie:** Sie ergibt sich aus dem Relief. Die gröbere Natural-Earth-Fläche wird nicht mehr gezeichnet und dient nur noch der Zuordnung von Meer und Land; `land` entfällt damit aus den ausgelieferten Kartendaten.
- **Alternative:** nur Blue Marble. Verworfen: rund 2 km je Pixel, bei diesen Ausschnitten unscharf.

### 4. Lesbarkeit
Linien und Pfeile bekommen eine dunkle Kontur, Texte behalten ihre. Das Relief wird abgedunkelt; Schnee und Wüsten werden in der Helligkeit begrenzt. Ein Unit-Test im Skript prüft, dass kein Bereich des Kartenbilds eine festgelegte Helligkeit überschreitet, sodass die hellen Linien und Texte mindestens 3:1 bzw. mit Kontur 4,5:1 erreichen.

### 5. Veraltete Bilder erkennen
Jedes Skript schreibt einen Prüfwert über seine Eingaben (Pfade, Materialien und Vorlage bzw. Kartenausschnitt) nach `scripts/detail-graphics.lock.json`. Ein Unit-Test berechnet die Prüfwerte neu und nennt Vulkane, deren Bild fehlt oder veraltet ist. Der Test braucht weder Netz noch Browser.

### 6. Rechte
Terrain Tiles bündeln mehrere Quellen (unter anderem SRTM, GMTED und ETOPO1), einzelne regionale Datensätze verlangen Namensnennung. mr-white klärt vor dem Erzeugen aller Karten, welche Nennungen nötig sind. Der Nachweis kommt als gemeinsamer Eintrag in `COMMON_SOURCES`. Das Skript liest je Kachel die Einzelquellen und bricht ab, wenn eine nicht genannte darunter ist.

## Risks / Trade-offs

- [Repo wächst um 12–15 MB, heute 15 MB Bilder] → Qualität 80 (bei sehr zerklüftetem Relief bis 64), höchstens 170 kB je Kartenbild; das Skript bricht bei größeren Dateien ab.
- [Realistische Bilder wirken wie Messungen] → Der Hinweis „Höhen stark überhöht, nicht maßstabsgetreu“ bleibt an jedem Querschnitt.
- [Plattengrenzen sind gröber als das Relief und können sichtbar neben einem Graben liegen] → mr-blue prüft alle Karten. Auffällige Fälle werden berichtet, nicht von Hand verschoben.
- [Sehr hohe oder polnahe Ausschnitte wie Erebus haben schlechtere Höhendaten] → Sichtprüfung aller 50 Karten; notfalls gröberes Relief mit mehr Weichzeichnung.
- [Mehr Rechenzeit in der e2e-Suite durch Bilder] → Bilder laden verzögert, keine neuen Tests je Vulkan.

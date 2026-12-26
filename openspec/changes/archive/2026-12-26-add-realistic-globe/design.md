## Context

MapLibre zeichnet den Globus aus zwei GeoJSON-Dateien (`map-style.ts`): Hintergrund, Landfläche, Küste, Grenzen. Das Relief der Mini-Karten entsteht in `scripts/lib/map-relief.mjs`, dort sind Schattierung, Farben und Helligkeitsgrenze schon gelöst und getestet. Höhenkacheln und Blue Marble liegen im Zwischenordner `tmp/`.

Ein Muster in der gebauten App (`vorher-nachher.webp`) hat gezeigt: Kachelebene, Atmosphäre und Sterne funktionieren mit der vorhandenen MapLibre-Version zusammen mit Globus, Markern und Bedienung. Zwei Mängel des Musters sind hier gelöst: Streifen an den Polen (Entscheidung 3) und ein zu heller Atmosphärenrand (Entscheidung 5).

## Goals / Non-Goals

**Goals:** ein Relief für alle Zoomstufen aus eigenen Dateien; kein späterer Start der Karte als heute; Kontraste rechnerisch abgesichert.

**Non-Goals:** Relief schärfer als etwa 2,4 km je Bildpunkt; 3D-Gelände; Umschalter zur alten Darstellung.

## Decisions

### 1. Fertige Rasterkacheln statt Schattierung im Browser
Ein Skript erzeugt WebP-Kacheln (512 px, Web Mercator, Zoom 0–5) nach `public/data/globe/{z}/{x}/{y}.webp`.
- **Statt `raster-dem` mit `hillshade` in MapLibre:** Das bräuchte zusätzlich Farbkacheln, also zwei Kachelsätze, und Helligkeit und Kontrast ließen sich nicht vorab begrenzen.
- **Statt eines einzigen großen Bilds:** Es wäre auf dem Smartphone zu groß und beim Hineinzoomen trotzdem unscharf.
- **Statt fremder Kacheldienste:** Datenschutz, Verfügbarkeit und Nutzungsbedingungen.

**Zoom 5 als Grenze:** entspricht mit 2,4 km je Bildpunkt am Äquator fast der Auflösung von Blue Marble (1,9 km). Zoom 6 würde die Datenmenge etwa verdreifachen, ohne schärfere Farben. Darüber vergrößert MapLibre die Kacheln weich.

Größe laut Stichprobe: Zoom 0–3 zusammen 1,5 MB (gemessen), Zoom 5 rund 9 MB (24 von 1.024 Kacheln, Standardfehler ± 1,5 MB), Zoom 4 rund 3,5 MB (geschätzt). Zusammen etwa 14 MB. Grenze: 20 MB insgesamt und 60 kB je Kachel; das Skript komprimiert einzelne zu große Kacheln (Hochgebirge) stärker und bricht erst ab, wenn das nicht reicht.

### 2. Gemeinsame Rechenlogik, eigene Einstellungen
Das Skript `scripts/render-globe-tiles.mjs` nutzt `shade`, `bilinear` und `limitBrightness` aus `map-relief.mjs`. Neu sind:
- **Meer und Land** nach derselben `land.geojson`, aus der auch die Küstenlinie kommt, damit beide deckungsgleich sind. Senken im Landesinneren bleiben so ohne Sonderregel Land. Seen, Gletscher, Schelfeis und kleine Inseln, die `land.geojson` nicht kennt (etwa Stromboli), aus Natural Earth 1:10 Mio.
- **Überhöhung je Zoomstufe:** Aus großer Entfernung wirken Gebirge sonst flach. Jede Stufe wird darum aus eigenen Höhen berechnet und nicht nur verkleinert, soweit das Ergebnis im Vergleich besser ist.
- **Eis** in Antarktis und Grönland als Eisfläche; die bekannten Fehler der Höhendaten (Fels unter dem Eis, Kachelrand an der Datumsgrenze, Kaspisches Meer) werden wie bei den Mini-Karten behandelt. Neu: Sprünge zwischen zwei Quellen im Polareis werden nicht schattiert, und Lücken zwischen Küste und Schelfeis südlich von 78,8° S gelten als Eis.
- **Bekannte Farbfehler:** Wolkenreste über Ecuador und Kolumbien werden wie dort durch Grün ersetzt. Schneebedeckte Küsten der Arktis erscheinen grau statt grün, das ausgetrocknete Ostbecken des Aralsees als Wüste.
- **Flächenarten:** Höhenunterschiede zwischen Meer, Land, See und Schelfeis werden nicht schattiert, sonst entstehen schwarze Kanten. Gräben dunkeln unter 5.500 m weiter ab.

Das Skript prüft wie `render-map-relief.mjs` die Einzelquelle jeder Kachel. In der Stichprobe waren es nur ETOPO1 und GMTED2010. Die Quellenangabe liegt als Textdatei neben jeder zwischengespeicherten Kachel, damit die Prüfung auch ohne Netz greift.

### 3. Pole
Web Mercator endet bei 85,05°, MapLibre zieht die letzte Zeile bis zum Pol. Oberhalb von 83° blendet das Skript darum in eine einheitliche Farbe über: Tiefseeblau im Norden, Eis im Süden. Eine Zeile mit nur einer Farbe ergibt gestreckt keine Streifen.

### 4. Relief erst nach dem Start einhängen
Die bisherigen Ebenen bleiben die Grundlage. Das Relief kommt nach `onLoad` über eine neue Methode der Kartenschnittstelle zwischen Landfläche und Küstenlinie und blendet über 300 ms ein, bei reduzierter Bewegung sofort. So verzögern die Kacheln weder den Status „ready“ noch lösen sie den Fehlerzustand aus, der bei jedem Fehler vor dem ersten Laden greift. Fehlt eine Kachel, sieht man die einfarbigen Flächen darunter. Ist der Ausschnitt vollständig geladen, wird die verdeckte Landfläche nicht mehr gezeichnet: So bleibt die Zahl der Ebenen je Bild wie bisher, was auf langsamen Geräten messbar ist.

### 5. Atmosphäre und Sterne
- Atmosphäre: ein weicher Ring aus CSS **hinter** der durchsichtigen Zeichenfläche, der nur neben der Kugel zu sehen ist. Er hat eine feste Größe und wird auf die Kugel skaliert, damit der Browser beim Zoomen nichts neu zeichnet; er blendet bis zum Ende des Übergangs zur flachen Karte aus.
  - **Statt `sky` im Kartenstil (wie im Muster):** MapLibre zeichnet diesen Schein über die Karte. Nachgerechnet mit dem Shader fallen Plattengrenzen und Feuerring am äußersten Rand über hellen Flächen selbst bei 20 % Stärke auf 2,4:1 bis 2,6:1. Hinter der Kugel bleibt jeder Bildpunkt der Karte unverändert, und die Berechnung je Bildpunkt entfällt.
- Sterne: ein kleines, wiederholtes SVG als CSS-Hintergrund der Kartenfläche. Es ist statisch und braucht weder Skript noch Barrierefreiheits-Text. Zwischen Kugel und Kartenrand ist die Zeichenfläche durchsichtig.

### 6. Kontrast durch Helligkeitsgrenze der Kacheln
Texte auf der Karte (`#f2ede6`) brauchen 4,5:1, das Relief darf darum höchstens die relative Leuchtdichte 0,145 haben. Das ist strenger als bei den Mini-Karten (0,21). Damit bleiben auch Plattengrenzen und Feuerring über 3:1. Die Grenze ist eine gemeinsame Konstante. Ein Skripttest prüft alle Kacheln auf den hellsten Bereich, `map-support.spec.ts` rechnet die Linien- und Textfarben gegen die Grenze.

### 7. Prüfwerte und Cache
Ein Eintrag mit Prüfwert über die Einstellungen kommt in eine eigene Lock-Datei; ein Test meldet fehlende oder veraltete Kacheln ohne Netz. `/data/*` ist in `_headers` bereits für einen Tag zwischengespeichert; für die Kacheln gilt eine längere Dauer (30 Tage).

### 8. Rechte
Dieselben Quellen wie bei den Mini-Karten, die mr-white bereits geprüft hat. Neu ist nur die Nennung auf der Karte und in den Einstellungen; mr-white bestätigt den Wortlaut. Auf schmalen Bildschirmen muss die längere Quellenangabe umbrechen können, ohne den Willkommenstext oder die Vorschau-Karte zu überdecken.

## Risks / Trade-offs

- [Nahansicht wirkt ab etwa Zoomstufe 7 unscharf] → Küstenlinien, Marker und Namen bleiben scharf. Wer Details will, öffnet die Detailseite.
- [Mehr Datenverkehr auf dem Smartphone] → Es lädt nur sichtbare Kacheln; nach dem Start sollen es höchstens 1,5 MB sein, gemessen im Test.
- [Ältere Smartphones werden langsamer] → Messung der Bildrate beim Drehen vor und nach der Änderung. Ist sie spürbar schlechter, fällt zuerst die Atmosphäre weg.
- [E2E-Tests werden durch zusätzliche Kacheln langsamer] → Laufzeit vor und nach der Änderung vergleichen; Tests, die das Relief nicht brauchen, lassen dessen Dateien unbeantwortet. Abgelehnte Kacheln lösten jedes Mal ein neues Zeichnen aus.
- [14 MB mehr im Repo, bei jeder Neuberechnung erneut] → Kacheln erst einchecken, wenn Farben und Einstellungen feststehen.

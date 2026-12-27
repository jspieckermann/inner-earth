# Kartengrundlage

`land.geojson` und `country-borders.geojson` stammen aus **Natural Earth** (Maßstab 1:50 Mio.),
https://www.naturalearthdata.com/ – gemeinfrei (Public Domain).

Erzeugt mit `node scripts/prepare-map-data.mjs` (Koordinaten auf 2 Nachkommastellen gerundet).

# Relief der Weltkugel (`globe/`)

Bildkacheln `globe/<z>/<x>/<y>.webp` (Web Mercator, 512 px, Zoom 0–5): schattiertes Relief von Land und Meeresboden in
natürlichen Farben. Quellen:

- **ETOPO1** (Höhen und Meerestiefen): NOAA National Centers for Environmental Information; Amante, C. und B. W. Eakins
  (2009), https://doi.org/10.7289/V5C8276M – in den USA nicht urheberrechtlich geschützt.
- **GMTED2010** (Höhen an Land): _GMTED2010 data courtesy of the U.S. Geological Survey_,
  https://www.usgs.gov/coastal-changes-and-impacts/gmted2010 – gemeinfrei (Public Domain).
- **NASA Blue Marble (2002)** (Farben): NASA Goddard Space Flight Center, Bild von Reto Stöckli, Bearbeitung von Robert
  Simmon, https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg – in den USA gemeinfrei (Public Domain).
- **Natural Earth** (Küsten, kleine Inseln, Seen, Gletscher, Schelfeis), https://www.naturalearthdata.com/ – gemeinfrei (Public
  Domain).

ETOPO1 und GMTED2010 stammen aus den **Terrain Tiles** auf AWS (https://registry.opendata.aws/terrain-tiles/,
[Lizenzhinweise](https://github.com/tilezen/joerd/blob/master/docs/attribution.md)). Das Skript bricht ab, wenn eine
Kachel eine andere Einzelquelle enthält.

**Änderungen durch Inside Earth:** neu projiziert, schattiert, überhöht und eingefärbt; Farben angepasst und abgedunkelt;
Wolkenreste ersetzt; Pole, Eisflächen und arktische Küsten angepasst; das Kaspische Meer als glatte Fläche, das
ausgetrocknete Ostbecken des Aralsees als Wüste. Nicht zur Navigation geeignet.

Erzeugt mit `node scripts/render-globe-tiles.mjs --color <Datei>`; `npm run test:scripts` meldet fehlende und veraltete
Kacheln.

# Vulkandaten (`volcanoes.json`)

Liste der Vulkane mit belegter oder vermuteter Aktivität im Holozän (seit rund 11.700 Jahren) aus der Datenbank **„Volcanoes of the World“** des
Smithsonian Global Volcanism Program (GVP), abgerufen über dessen WFS-Dienst (Ebene
`GVP-VOTW:Smithsonian_VOTW_Holocene_Volcanoes`).

Zitierweise (Version, Datum und DOI stehen auch in `meta` der Datei):

> Global Volcanism Program, 2026. [Database] Volcanoes of the World (v. 5.4.1; 15 Nov 2026). Distributed by
> Smithsonian Institution, compiled by Venzke, E. https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4

**Nutzungsbedingungen:** [Smithsonian Terms of Use](https://volcano.si.edu/gvp_termsofuse.cfm) – nichtkommerzielle
Nutzung mit Quellenangabe, keine offene Lizenz. Quellenangaben dürfen nicht entfernt werden.

**Änderungen durch Inside Earth:** nur ausgewählte Felder (Nummer, Name, Land, Lage, Höhe, Haupttyp, letzter
Ausbruch); Ländernamen übersetzt; Vulkantypen zu 7 Gruppen zusammengefasst (Gipfel unter dem Meeresspiegel im Meer =
Unterseevulkan; Dallol und Salton Buttes liegen an Land und behalten ihren Typ); Aktivitätsstatus von Inside Earth aus dem letzten Ausbruchsjahr abgeleitet (Bezugsjahr = Abrufjahr);
Koordinaten auf 3 Nachkommastellen gerundet. Texte (`Geological_Summary`) und Fotos des GVP sind bewusst **nicht**
enthalten, da sie eigene Rechte haben.

Erzeugt mit `node scripts/prepare-volcano-data.mjs`. Version, Zitierdatum, Zitierjahr und DOI liefert der Dienst nicht
mit: Sie stehen als Konstante `GVP` im Skript und werden bei jedem Abruf von Hand nach
https://volcano.si.edu/gvp_votw.cfm gesetzt. Das Skript schreibt zusätzlich `src/app/core/volcanoes/volcano-data-meta.ts`.

# Ebenendaten (`plates.json`)

Plattengrenzen aus der Sammlung **„World tectonic plates and boundaries“** von
Hugo Ahlenius, Nordpil (GeoJSON-Fassung von csterling), https://github.com/fraxen/tectonicplates – Datei
`GeoJSON/PB2002_steps.json`. Grundlage ist das Modell PB2002 von Peter Bird:

> Bird, P. (2003), An updated digital model of plate boundaries, Geochemistry Geophysics Geosystems, 4(3), 1027,
> doi:10.1029/2001GC000252. Originaldaten: http://peterbird.name/oldFTP/PB2002/

**Lizenz:** Open Data Commons Attribution License v1.0 (ODC-BY 1.0),
https://opendatacommons.org/licenses/by/1-0/. Quellenangabe: Hugo Ahlenius, Nordpil und Peter Bird.
`plates.json` ist eine abgeleitete Datenbank und wird als Ganzes ebenfalls unter ODC-BY 1.0 weitergegeben; der
Lizenzhinweis steht auch in `meta` der Datei. Eine spätere Lizenz des Projekts darf diese Datei nicht einschränken.

**Änderungen durch Inside Earth:** Abschnitte je Grenze zu Linien verbunden, an der Datumsgrenze geteilt, vereinfacht
(Douglas-Peucker, Toleranz etwa 0,05°), Koordinaten auf 2 Nachkommastellen gerundet; alle Merkmale entfernt.

**Eigene Inhalte von Inside Earth** (ebenfalls in `plates.json`, ebenfalls unter ODC-BY 1.0): Verlauf des
Pazifischen Feuerrings (eigene, vereinfachte Linienzüge) und Plattennamen mit Beschriftungspunkten.

Erzeugt mit `node scripts/prepare-plate-data.mjs`.

# Plattenkarte im Kapitel „Wie entsteht ein Vulkan?“

`public/images/knowledge/how-volcanoes-form/plate-map-{800,1600}.webp` zeigt die Lage der Vulkane aus `volcanoes.json`
(Smithsonian Terms of Use, nur nichtkommerzielle Nutzung), die Plattengrenzen aus `plates.json` (ODC-BY 1.0) und die NASA
Blue Marble (gemeinfrei). Das Bild steht nicht unter einer offenen Lizenz; eine spätere Lizenz des Projekts muss es
ausnehmen.

Erzeugt mit `node scripts/render-plate-map.mjs --earth <Datei>`.

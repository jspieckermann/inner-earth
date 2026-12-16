# Kartengrundlage

`land.geojson` und `country-borders.geojson` stammen aus **Natural Earth** (Maßstab 1:50m),
https://www.naturalearthdata.com/ – gemeinfrei (Public Domain).

Erzeugt mit `node scripts/prepare-map-data.mjs` (Koordinaten auf 2 Nachkommastellen gerundet).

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

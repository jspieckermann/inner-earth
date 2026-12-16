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

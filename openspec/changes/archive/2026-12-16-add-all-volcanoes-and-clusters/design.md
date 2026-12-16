## Context

Ausgangslage ist der Stand nach `add-volcano-markers`. Die 25 Vulkane der Startauswahl liegen als typisiertes Modul in `src/app/core/volcanoes/volcanoes.ts`. `VolcanoMarkerLayer` legt für jeden Vulkan einmal eine Angular-Komponente als MapLibre-`Marker` (HTML-`<button>`) an. Die Karte läuft hinter dem schmalen Adapter `WorldMapInstance` (`MAP_FACTORY`) und lässt sich deshalb in jsdom mit einer Fake-Map testen. Der Globus geht zwischen Zoom 4 und 5,5 in Mercator über. Verdeckte Marker blendet MapLibre über `opacityWhenCovered: '0'` aus, `pointer-events: none` macht sie unklickbar. Die Kartendarstellung hat keine Schrift-Glyphen, Texte auf der Karte sind daher nur als HTML möglich. Einen `HttpClient` gibt es nicht. Die Kartengrundlage wird mit `scripts/prepare-map-data.mjs` vorbereitet und liegt statisch unter `public/data/`.

Motivation und Umfang stehen in proposal.md, das Verhalten in specs/.

## Goals / Non-Goals

**Goals:**
- Die Gruppenbildung ist deterministisch und ohne WebGL testbar, also unabhängig von MapLibre-Interna.
- Im DOM liegen immer nur die gerade relevanten Marker und Gruppen (Richtwert: höchstens rund 300 Elemente), damit es auch auf älteren Smartphones flüssig bleibt.
- Marker und Gruppen bleiben echte Schaltflächen (Fokus, Name, Tastatur), wie bisher.
- Der Datenimport ist reproduzierbar (Skript), und Kennungen bleiben über Importe hinweg stabil.

**Non-Goals:**
- Filter auf Gruppen: Die Aggregation wird so gebaut, dass später ein Filter vor dem Index greifen kann. Gebaut wird der Filter aber nicht.
- Clusterbildung auf der Kugel nach Großkreisabständen: Gruppen werden in der Mercator-Pixelebene gebildet (siehe Risiken).
- Kollisionsfreie Beschriftung: Namen auf der Zoomstufe „Nah“ dürfen sich in sehr dichten Feldern überlappen.
- Aktualisierung der GVP-Daten zur Laufzeit: Die Daten sind ein festes Abbild mit Datenstand.

## Decisions

### 1. Datenimport per Skript, Ergebnis als statische JSON-Datei
`scripts/prepare-volcano-data.mjs` lädt die Holozän-Vulkane über den öffentlichen GeoServer-Dienst (WFS, GeoJSON) des GVP („Volcanoes of the World“) und schreibt `public/data/volcanoes.json`. Die Datei hat folgenden Aufbau:
- `meta`: Quelle, Version, Zitierdatum, DOI, vollständige Zitierweise, Nutzungsbedingungen, Liste der Änderungen durch Inside Earth, Abrufdatum, Anzahl. Version und DOI liefert der Dienst nicht mit; sie stehen als von Hand gepflegte Konstante im Skript.
- `countries`: GVP-Länderbezeichnung → `{ de, en }`. Die deutsche Übersetzung steht als Tabelle im Skript; fehlt eine, bricht das Skript ab.
- `volcanoes`: kompakte Datensätze mit `id`, `gvp` (Volcano Number), `name`, `country` (Schlüssel in `countries`), `coordinates` (3 Nachkommastellen), `elevation` (Meter, negativ unter dem Meeresspiegel, `null` wenn unbekannt), `type`, `status`, `lastEruption`

Zusätzlich erzeugt das Skript `src/app/core/volcanoes/volcano-data-meta.ts` mit Version und Datenstand. So kann die Einstellungsseite die Quellenangabe zeigen, ohne die große Datei zu laden.

- *Kennungen*: kebab-case aus dem GVP-Namen (ASCII, Diakritika entfernt). Gibt es einen Namen mehrfach, wird die Volcano Number angehängt. Das Skript liest eine vorhandene `volcanoes.json` und übernimmt deren Kennungen anhand der Volcano Number, damit Adressen stabil bleiben.
- *Status*: wird im Skript nach den Regeln aus `volcano.ts` abgeleitet, mit dem Abrufjahr als Bezugsjahr (aktiv ≥ Bezugsjahr − 10, schlummernd ≥ Bezugsjahr − 500, sonst schlafend). Ohne Ausbruchsjahr gilt „schlafend“ mit `lastEruption: unknown`. Die Regel liegt als reine Funktion in einem gemeinsamen Modul, das Skript und Unit-Tests gleichermaßen nutzen.
- *Typen*: Die GVP-Primärtypen werden auf sieben Kategorien abgebildet:
  - `stratovolcano`: Stratovolcano(es)
  - `shield`: Shield(s), Shield(pyroclastic) bzw. Pyroclastic shield
  - `caldera`: Caldera(s)
  - `lava-dome`: Lava dome(s)
  - `volcanic-field` (Anzeige „Vulkanfeld, Kegel oder Spalte“): Volcanic field, Pyroclastic cone(s), Cone, Maar(s), Fissure vent(s), Tuff cone(s), Tuff ring(s), Lava cone(s), Crater rows, Explosion crater(s)
  - `submarine`: Das GVP kennt keinen eigenen Typ dafür. Jeder Vulkan mit Gipfel unter dem Meeresspiegel (negative Höhe) wird unabhängig vom GVP-Typ als Unterseevulkan eingeordnet, ausgenommen eine kleine Liste von Vulkanen an Land in Senken (Dallol, Salton Buttes).
  - `other` (Anzeige „Vulkankomplex“): Complex, Compound, Subglacial und alles Übrige

  Ein unbekannter GVP-Typ landet bei `other` und erzeugt eine Warnung im Skript. Die Zuordnung prüft mr-blue.
- *Alternative*: Daten wie bisher als TS-Modul. Verworfen, weil rund 1.300 Datensätze das lazy Kartenbundle unnötig aufblähen würden und JSON parallel zur Karte geladen und gecacht werden kann.
- *Alternative*: GVP-Daten zur Laufzeit direkt abrufen. Verworfen wegen Verfügbarkeit, CORS, Datenschutz (Aufruf eines Drittanbieters) und fehlender Kontrolle über den Datenstand.

### 2. Modell und Zusammenführung mit der Startauswahl
`Volcano` wird erweitert: `type` umfasst die sieben Kategorien, `elevation: number | null`, `summary?: Localized` (nur bei der Startauswahl), neu sind `hasDetailPage: boolean` und `gvpNumber`. Die 25 kuratierten Datensätze bekommen ihre `gvpNumber` und bleiben die maßgebliche Quelle, denn ihre Fakten sind geprüft. Beim Laden ersetzt der kuratierte Datensatz den GVP-Datensatz mit derselben Volcano Number, mit Kennung, deutschem Namen, Kurztext und `hasDetailPage: true`. Yellowstone, Kilimanjaro und Laacher See (East Eifel) führt das GVP nicht im Holozän, sondern im Pleistozän. Sie stehen deshalb nicht in `volcanoes.json` und werden beim Zusammenführen angehängt, damit alle 25 auf der Karte bleiben. Ein Unit-Test stellt sicher, dass alle übrigen kuratierten `gvpNumber`s in den Daten vorkommen.

### 3. Laden über einen Katalog-Dienst
`VolcanoCatalog` (`@Service`) lädt `data/volcanoes.json` einmal pro Sitzung per `fetch`. Für Tests ist der Abruf über ein `InjectionToken` austauschbar, ein `HttpClient` wird dafür nicht eingeführt. Der Dienst stellt Signale bereit: `status` (`loading | ready | error`), `volcanoes` (bis zum Laden und bei Fehler: die Startauswahl) und `byId(id)`. Die Karte startet sofort mit der Startauswahl und tauscht den Index aus, sobald die Daten da sind. So erfüllt sie „Karte bedienbar, bevor die Daten geladen sind“.

### 4. Gruppenbildung mit `supercluster` statt MapLibre-Clusterquelle
Ein `VolcanoClusterIndex` kapselt `supercluster`. Er nutzt `radius` ≈ 48 px und `maxZoom` = maximale Kartenzoomstufe (12). `map`/`reduce` zählen die aktiven Vulkane und merken sich den bekanntesten Vulkan, also den mit dem kleinsten Rang in der Startauswahl. Der Rang ist die Reihenfolge einer kleinen, redaktionell gepflegten Bekanntheitsliste der 25. Der Index liefert für Zoom und Ausschnitt Gruppen und einzelne Vulkane, die Zoomstufe für das Auflösen einer Gruppe, ihre direkten Kinder und alle Blätter.
- *Warum nicht MapLibres GeoJSON-Cluster*: Deren Ergebnisse gibt es nur asynchron über gerenderte Kacheln (`querySourceFeatures`). Ohne WebGL sind sie nicht testbar, sie liefern Duplikate an Kachelgrenzen und erlauben keinen synchronen Zugriff auf Kinder für die Fokusführung. `supercluster` ist dieselbe Bibliothek, die MapLibre intern verwendet: klein, ISC-lizenziert und ohne DOM.
- *Ausschnitt*: Solange der Globus sichtbar ist (Zoom < 5,5), wird die ganze Welt abgefragt. Die Zahl der Gruppen ist auf diesen Stufen klein, und MapLibre blendet die Rückseite aus. In der flachen Darstellung wird der sichtbare Ausschnitt plus 25 % Rand abgefragt.
- *Zoomstufen*: Die Schwellen werden als benannte Konstanten in `map-style.ts` festgelegt: Welt < 2,5 ≤ Kontinent/Region < 4 ≤ Land/Gebiet < 7 ≤ Nah. Es sind Richtwerte, die im Prototyp justiert werden.

### 5. Eine Ebene für Gruppen und Marker mit Abgleich nach Schlüssel
`VolcanoMarkerLayer` wird zu einer Ebene, die bei jeder Aktualisierung den Soll-Zustand aus dem Index mit den vorhandenen Elementen abgleicht. Der Schlüssel ist `v:<id>` für einzelne Vulkane und `c:<zoom>:<clusterId>` für Gruppen. Vorhandene Elemente bleiben erhalten (der Fokus bleibt stehen), neue werden angelegt, überzählige entfernt.
- *Auslöser*: `moveend` sowie während einer Bewegung, sobald sich die ganzzahlige Zoomstufe ändert (gedrosselt per `requestAnimationFrame`). Der Adapter erhält dafür `onMove`/`onMoveEnd` und `getBounds()`.
- *Tab-Reihenfolge*: Nach dem Abgleich werden die Marker-Elemente im Container nach Längengrad sortiert (West → Ost). Das fokussierte Element wird dabei nicht verschoben, die übrigen werden um es herum einsortiert. So bleibt der Fokus erhalten.
- *Fokus, wenn das fokussierte Element verschwindet*: Verschwindet ein fokussierter Marker beim Herauszoomen in einer Gruppe, geht der Fokus auf diese Gruppe. Die Ebene ermittelt sie über die Blätter der neuen Gruppen in der Nähe. Ist keine Gruppe zu finden, geht der Fokus auf die Karte. Dasselbe gilt für die Rückgabe des Fokus beim Schließen der Vorschau-Karte.
- Neue Komponente `VolcanoCluster`: ein `<button>` mit Kreis in vier Größen (≤ 10 / ≤ 50 / ≤ 200 / > 200), Anzahl in `Intl.NumberFormat` und rotem Außenring, wenn ein Vulkan der Gruppe aktiv ist. Dazu kommen ein `aria-label` und eine Vorschau (Tooltip). Der Tooltip ist `aria-hidden`, weil das `aria-label` dieselbe Information trägt. Er erscheint bei `mouseenter`, `focus` und langem Drücken (500 ms), bleibt sichtbar, solange der Zeiger auf ihm liegt, und lässt sich per Escape schließen (WCAG 1.4.13). Escape am Tooltip stoppt die Weitergabe, damit nicht zugleich die Vorschau-Karte schließt.

### 6. Gruppe auflösen und Auffächern
- Ein Klick auf eine Gruppe ruft die Zoomstufe für das Auflösen ab und führt `easeTo(center, { zoom, animate })` aus. Der Adapter bekommt dafür die Option `zoom`. Bei Auslösung per Tastatur merkt sich die Ebene die Kinder der Gruppe und fokussiert nach dem nächsten `moveend` das westlichste davon.
- Liegt die Zoomstufe für das Auflösen über der maximalen Kartenzoomstufe, wird aufgefächert statt gezoomt. Die Blätter erscheinen als normale Vulkan-Marker auf einem Kreis um die gemeinsame Position (MapLibre-`Marker` mit Pixel-`offset`, Radius abhängig von der Anzahl). Die Verbindungslinien zeichnet ein SVG im Element der Gruppe. Escape, ein Klick ins Leere und `zoomstart` schließen das Auffächern. Der Fokus geht beim Öffnen auf den ersten aufgefächerten Marker und beim Schließen zurück auf die Gruppe.
- Der Klick auf eine Gruppe zählt nicht als „Klick ins Leere“, denn `onMapClick` ignoriert bereits alle Klicks auf `.maplibregl-marker`.

### 7. Marker-Varianten und Namen
- `VolcanoMarker` und `VolcanoSymbol` bekommen vier neue Typsymbole: Lavadom = gerundete Kuppe auf einem Sockel, Vulkanfeld = drei kleine Kegel, Unterseevulkan = Kegel unter einer Wellenlinie, Vulkankomplex = Kegel mit Punkt. Hinzu kommt eine Variante `hasDetailPage` mit 26 px statt 20 px sichtbarer Größe und dickerem `ink`-Rand. Die Zielfläche bleibt bei mindestens 28 px.
- Den Namen trägt der Marker als `<span aria-hidden="true">` neben dem Symbol. Das `aria-label` nennt den Namen ohnehin, eine Wiederholung durch den Screenreader wird so vermieden. Die Sichtbarkeit steuert eine Klasse am Kartencontainer (`data-zoom-level="near"`), damit nichts neu gerendert werden muss. Für 4,5:1 auf Ozean und Land sorgen helle Schrift und ein dunkler Halo (`text-shadow`/`paint-order`).
- Die Legende ergänzt die vier Typen, „Mit Detailseite“ und eine Beispielgruppe. Sie bleibt ein `<details>` und wird zweispaltig, damit sie aufgeklappt nicht zu hoch wird.

### 8. Vorschau-Karte und Höhe
- „Mehr erfahren“ wird nur bei `hasDetailPage` gerendert.
- `formatElevation` behandelt `null` („unbekannt“) und negative Werte („1.200 m unter dem Meeresspiegel“ bzw. „1,200 m below sea level“).

### 9. Quellen
Der GVP-Eintrag auf der Einstellungsseite ergänzt Version und Datenstand aus `volcano-data-meta.ts`. Ob die Nutzungsbedingungen die vollständige Übernahme der Datenbank (statt einer Auswahl) abdecken und welcher Zitierhinweis mit Version nötig ist, prüft mr-white.

## Risks / Trade-offs

- [Der GVP-WFS-Dienst ändert Adresse oder Felder] → Er wird nur im Skript genutzt, nicht zur Laufzeit. Das Ergebnis ist eingecheckt, und das Skript prüft die Pflichtfelder und bricht verständlich ab.
- [Nutzungsbedingungen erlauben keine vollständige Weitergabe] → Prüfung durch mr-white vor der Veröffentlichung. Im schlimmsten Fall bleiben nur Lage, Name und Typ, oder eine andere freie Quelle wird genutzt. Das Datenmodell bleibt dabei gleich.
- [Gruppen in der Mercator-Ebene passen auf dem Globus nahe dem Rand und den Polen nicht genau zur Bildschirmdistanz] → Auf den Globus-Stufen wirkt das nur als etwas zu große oder zu kleine Gruppe. Gezählt wird trotzdem korrekt, und mit dem Übergang zur flachen Karte verschwindet der Effekt.
- [Viele DOM-Marker beim schnellen Zoomen] → Abgleich nach Schlüssel, Aktualisierung nur bei Wechsel der ganzzahligen Zoomstufe und am Ende der Bewegung, auf der Globus-Stufe nur Gruppen. Ein E2E-Test prüft die Obergrenze der Elemente.
- [Fehlerhafte Typzuordnung oder Statusableitung bei über 1.000 automatisch übernommenen Datensätzen] → mr-blue prüft die Abbildungstabelle und Stichproben. Bekannte Abweichungen werden für das Expertengremium gesammelt. Die geprüften Fakten der Startauswahl haben Vorrang.
- [Der Status veraltet, weil er auf ein Bezugsjahr bezogen ist] → Das Bezugsjahr ist das Abrufjahr und steht als Datenstand in den Quellen. Ein erneuter Lauf des Skripts aktualisiert ihn.
- [Das Umsortieren der DOM-Marker stört Screenreader-Cursor] → Das fokussierte Element wird nie verschoben, und umsortiert wird nur nach dem Abgleich, nicht während einer Bewegung.

## Migration Plan

Keine Datenmigration. Die Kennungen der Startauswahl bleiben gleich, also bleiben auch die Adressen `/volcano/<kennung>` gültig. Rückweg: Commit zurücknehmen. Die Karte fällt dann auf die 25 Marker zurück.

## Open Questions

- Die genauen Werte für Clusterradius und Zoomschwellen werden im Prototyp und Nutzertest justiert. Sie sind Konstanten und ändern weder Specs noch Aufgaben.
- Ob „Leuchttürme“ und ältere Vulkane (Pleistozän) kommen, bleibt offene Frage des Konzepts und ist eine eigene spätere Änderung.

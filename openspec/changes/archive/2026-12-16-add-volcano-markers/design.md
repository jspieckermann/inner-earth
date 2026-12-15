## Context

Die Weltkarte ist eine MapLibre-GL-JS-Karte (v6) hinter einem schmalen Adapter (`WorldMapInstance`, erzeugt über das Token `MAP_FACTORY`). So bleibt die Komponente in jsdom ohne WebGL testbar. Die Projektion ist fest: ein Globus, der zwischen Zoom 4 und 5,5 in Mercator übergeht (`GLOBE_PROJECTION`, `GLOBE_TO_FLAT_START_ZOOM`). Sitzungszustand (Kartenausschnitt, Willkommenstext) liegt in `MapStateService`. `ReducedMotionService` liefert die Systemeinstellung „Bewegung reduzieren“ als Signal. Texte kommen aus den typisierten Wörterbüchern `de.ts`/`en.ts`. Die Kartendarstellung hat keine Schrift-Glyphen, also gibt es keine Text-Layer in MapLibre.

Motivation und Umfang: siehe proposal.md. Verhalten: siehe specs/.

## Goals / Non-Goals

**Goals:**
- Marker, die wie normale Schaltflächen barrierefrei sind (Fokus, Name, Tastatur) und dabei korrekt auf dem Globus sitzen.
- Ein Datenmodell, das die spätere Detailseite und der spätere Ausbau auf alle GVP-Vulkane wiederverwenden können.

**Non-Goals:**
- Namen an den Markern auf der Zoomstufe „Nah“: Das würde Text-Layer oder Beschriftungslogik verlangen. Es folgt mit dem Cluster-Ausbau.
- Datenimport aus der GVP-Datenbank: Die 25 Datensätze werden von Hand gepflegt.
- Der Zielwert „Karte bleibt nach Zurückkehren von der Detailseite auf dem Vulkan stehen“ wird über den vorhandenen Sitzungszustand erreicht. Ein Deep Link (`/map?volcano=…`) folgt später.

## Decisions

### 1. Vulkandaten als typisiertes TypeScript-Modul
`src/app/core/volcanoes/` enthält das Modell (`volcano.ts`) und die Daten (`volcanoes.ts`). Ein Datensatz hat:
- `id` (kebab-case, ASCII, z. B. `vesuvius`, `kilauea`)
- `name` und `country` je als `{ de, en }`
- `coordinates` als `[lng, lat]` und `elevation` in Metern
- `type`: `'stratovolcano' | 'shield' | 'caldera'`
- `status`: `'active' | 'dozing' | 'sleeping'`
- `lastEruption`: `{ kind: 'ongoing' } | { kind: 'year', year } | { kind: 'yearsAgo', years } | { kind: 'unknown' }`. Negative Jahre bedeuten „v. Chr.“.
- `summary` als `{ de, en }`

Übersetzt werden die Typ- und Statusbezeichnungen über Wörterbuchschlüssel (`volcano.type.*`, `volcano.status.*`). Ausbruchsangabe und Höhe formatiert je eine reine Funktion mit `Intl.NumberFormat` der aktiven Sprache.

Startauswahl (25): Vesuv, Ätna, Stromboli, Santorin, Teide, Eyjafjallajökull, Hekla, Laacher See, Mauna Loa, Kīlauea, Mount St. Helens, Yellowstone, Popocatépetl, Cotopaxi, Ojos del Salado, Kilimandscharo, Nyiragongo, Fuji, Kljutschewskaja Sopka, Krakatau, Tambora, Merapi, Pinatubo, Taupō, Erebus. Das sind die 21 Vulkane aus `02-vulkan-detailseiten.md` sowie Santorin, Teide, Merapi und Kljutschewskaja Sopka. Die Fakten stammen aus dem GVP („Volcanoes of the World“) und werden vor dem Abschluss fachlich geprüft.
- *Warum TS statt JSON unter `public/data/`:* Der Compiler prüft Vollständigkeit und Typen, beide Sprachen sind erzwungen, und es gibt keinen Lade- oder Fehlerzustand. Die wenigen kB landen im lazy Kartenchunk. Für den späteren Ausbau auf über 1.000 Vulkane wird auf GeoJSON unter `public/data/` umgestellt. Das Modell bleibt dabei gleich.

### 2. Marker als HTML-Schaltflächen (MapLibre `Marker`) statt Kartenlayer
Jeder Vulkan wird ein `maplibregl.Marker` mit eigenem Element: ein `<button type="button">` mit `aria-label` (Name, Land, Typ, Status in der aktiven Sprache) und Inline-SVG (`aria-hidden`). Klick oder Enter/Leertaste öffnet die Vorschau. Der Karten-Adapter wertet Klicks auf Marker nicht als „Klick ins Leere“.
- *Warum:* Canvas-Layer (circle/symbol) sind weder fokussierbar noch für Screenreader sichtbar, man bräuchte eine parallele, versteckte Liste. Bei rund 25 Markern sind die DOM-Kosten vernachlässigbar.
- *Alternative für später:* Beim Cluster-Ausbau mit über 1.000 Vulkanen GeoJSON-Quelle plus Cluster-Layer, wobei einzelne Vulkane auf hohen Zoomstufen als HTML-Marker erscheinen.
- Die Marker werden in der Reihenfolge West → Ost angelegt. So ist auch die Tab-Reihenfolge vorhersehbar.
- Ein Sprachwechsel aktualisiert nur das `aria-label` der vorhandenen Elemente. Die Marker werden nicht neu erzeugt.

### 3. Markerform und Farben
- Status über Farbe **und** Form: Aktiv = rot (`ember`) gefüllt mit äußerem Ring, Schlummernd = orange (`lava`) gefüllt, Schlafend = grau, nur Umriss (hohl).
- Typsymbol im Marker: Schichtvulkan = spitzer Kegel, Schildvulkan = flache Kuppel, Caldera = Kegel mit eingesunkenem Gipfel.
- Alle Marker haben einen hellen Rand (`ink`), damit sie auf Ozeanblau **und** auf dem grau-braunen Land einen Kontrast von mindestens 3:1 halten. Sichtbare Größe 22 px, Zielfläche 28 px (über Padding des Buttons).
- Legende als natives `<details>`/`<summary>` (ohne eigene ARIA-Logik auf- und zuklappbar) oben links. Sie nutzt dieselbe SVG-Komponente wie die Marker.

### 4. Verdeckte Marker auf der Rückseite des Globus
MapLibre (v6) prüft bei jeder Kamerabewegung mit dem echten Horizont, ob ein Marker hinter dem Globus liegt. Es setzt dann die Deckkraft auf `opacityWhenCovered` und die Klasse `maplibregl-marker-covered`. Klickbar und fokussierbar bleiben solche Marker aber. Deshalb gilt:
- Die Option `opacityWhenCovered: '0'` wird gesetzt.
- Eine CSS-Regel setzt für `.maplibregl-marker-covered` `pointer-events: none`. So landen Klicks nie auf unsichtbaren Markern.
- Verdeckte Marker bleiben fokussierbar. Bei `focus` prüft das Marker-Handle (`isVisible()`: nicht verdeckt und im sichtbaren Ausschnitt), ob der Marker zu sehen ist. Wenn nicht, richtet die Karte sich auf ihn aus (`easeTo`, ohne Animation bei reduzierter Bewegung). Das erfüllt das Szenario „Fokus auf verdeckten Marker“.
- *Alternative 1:* eine eigene Hemisphären-Näherung per Großkreisabstand. Sie wäre ungenauer als MapLibres Horizontberechnung und doppelte Logik.
- *Alternative 2:* `visibility: hidden` würde verdeckte Marker aus der Tab-Reihenfolge nehmen. Dann ändert sich die Reihenfolge mit jeder Kamerabewegung, und Tastaturnutzer erreichen nur die Hälfte der Vulkane.

### 5. Vorschau-Karte
- Eigene Komponente `VolcanoPreview` (Input: Vulkan, Output: `closed`). Sie ist ein `<section>` mit `aria-labelledby` auf die Überschrift (Vulkanname) und hat keine Dialog-Semantik, da sie nicht modal ist.
- Auswahlzustand: `selectedVolcanoId` in `MapStateService` (Sitzung). Nach „Mehr erfahren“ und Rückkehr zur Karte ist die Vorschau daher noch offen.
- Öffnen: Der Willkommenstext wird geschlossen, und der Globus dreht sich per `easeTo` zum Vulkan. Ein `offset` legt fest, wo der Vulkan danach erscheint: ab `md` mittig in der freien Fläche links der Vorschau-Karte, auf dem Smartphone im oberen Viertel. Anders als `padding` verschiebt `offset` nicht den Globus, sondern dreht ihn nur; der Globus bleibt mittig. Bei kleinem Globus wird der `offset` auf 60 % des Globusradius gekürzt, damit der Vulkan nicht an den Rand der Kugel kippt. Der Fokus geht auf die Überschrift (`tabindex="-1"`).
- Schließen: Schaltfläche, `Escape` (Tastendruck am Host) oder MapLibre-`click` auf die Karte. Der `click` von MapLibre feuert nach einem Ziehen nicht, also schließt Verschieben die Vorschau nicht. Danach geht der Fokus zurück auf das Marker-Element, das die Vorschau geöffnet hat.
- Layout: ab `md` unten rechts mit fester Breite (ca. 22 rem), darunter als Leiste am unteren Rand über die volle Breite. Den Platz des Willkommenstexts unten links nimmt sie nicht ein.
- „Mehr erfahren“ ist ein `routerLink` auf `/volcano/:id`.

### 6. Erweiterung des Karten-Adapters
`WorldMapInstance` bekommt nur, was die Komponente braucht (Mitte und Zoom liefert das vorhandene `getView()`):
- `addMarker(lngLat, element)` liefert ein Handle mit `isVisible()` und `remove()`.
- `easeTo(center, { animate, offset })` für Vorschau und Markerfokus
- `onMapClick(listener)` für den Klick ins Leere (mit dem Ziel des Klicks, damit Klicks auf Marker nicht als „ins Leere“ zählen)

Der Fake in den Unit-Tests wird entsprechend erweitert.

### 7. Quellenangabe
Unter „Quellen“ auf der Einstellungsseite steht ein dritter Eintrag „Smithsonian Global Volcanism Program“ (https://volcano.si.edu/) mit dem Zitierhinweis der Datenbank. Die genauen Nutzungsbedingungen prüft der Rechts-Agent (mr-white), bevor der Text festgelegt wird.

## Risks / Trade-offs

- [Die Verdeckungsklasse `maplibregl-marker-covered` ist kein dokumentiertes API und kann sich mit einem MapLibre-Update ändern] → Ein E2E-Test prüft, dass verdeckte Marker unsichtbar und nicht klickbar sind.
- [Fehlerhafte Fakten, z. B. Status oder letzter Ausbruch] → fachliche Prüfung durch den Geologie-Agenten (mr-blue) als eigene Aufgabe vor dem Abschluss. Die Werte stehen an einer Stelle (`volcanoes.ts`).
- [Die Statuskategorien sind unscharf, z. B. was „aktiv“ heißt] → Die Kriterien werden in `volcano.ts` als Kommentar festgehalten und mit der fachlichen Prüfung abgestimmt.
- [Vorschau und Willkommenstext überlagern sich auf dem Smartphone] → Das Öffnen der Vorschau schließt den Willkommenstext.
- [Die Nutzungsbedingungen der GVP-Daten erlauben die Nutzung nicht wie gedacht] → Prüfung durch mr-white. Notfalls werden die Fakten aus anderen freien Quellen belegt, das Datenmodell bleibt.

## Open Questions

- Keine. Die Abgrenzung ist festgelegt: Aktiv = Ausbruch dauert an oder endete in den letzten 10 Jahren, Schlummernd = letzter Ausbruch vor weniger als 500 Jahren, Schlafend = älter.

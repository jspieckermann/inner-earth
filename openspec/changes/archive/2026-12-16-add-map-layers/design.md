## Context

Die Gründe für die Änderung stehen in proposal.md, die Anforderungen in `specs/map-layers` und `specs/user-settings`.

**Heutiger Aufbau der Karte:**
- MapLibre GL steckt hinter dem Adapter `WorldMapInstance` / `MAP_FACTORY`, damit die Karte in jsdom mit einer Fake-Map testbar bleibt.
- Der Stil (`buildMapStyle`) kennt nur die Quellen `land` und `country-borders`, beide Natural Earth als GeoJSON aus `public/data/`.
- Der Stil hat **keine Glyphs**, Text kann MapLibre also nicht zeichnen. Vulkane und Gruppen sind DOM-Marker (Angular-Komponenten) über dem Canvas. Mit `opacityWhenCovered: '0'` verschwinden sie auf der Rückseite des Globus.
- Oben links steht die Legende als `<details>`-Panel, oben rechts die Zoom-Schaltflächen.
- `MapStateService` hält den Sitzungszustand: Ausschnitt, Willkommenstext, gewählter Vulkan.
- Die Vulkandaten lädt `VolcanoCatalog` über das Token `VOLCANO_DATA_LOADER`, mit Lade- und Fehlerzustand.
- Die Farben der Karte: Ozean `#0f3354`, Land `#6e6152`. Rot und Orange sind für den Status der Vulkane vergeben.

## Goals / Non-Goals

**Goals:**
- Die Ebenen nutzen dieselben Bausteine wie die Vulkane: Adapter, Loader-Token mit Status, Session-Zustand. Neue Muster kommen nur dort hinzu, wo es nötig ist.
- Ohne Ebenen bleibt die Karte so schnell wie heute. Ebenendaten werden nur geladen, wenn jemand eine Ebene einschaltet.
- Alle fachlichen Inhalte sind an einer Stelle gepflegt, im Aufbereitungsskript, und vor der Übernahme fachlich und rechtlich geprüft: Feuerring, Plattennamen und Erklärtexte.

**Non-Goals:**
- Keine Plattenbewegung (Pfeile, Geschwindigkeiten) und keine Erdbeben.
- Ebenenelemente lassen sich nicht anklicken. Die Erklärung kommt über das Info-Symbol in der Ebenen-Auswahl.
- Keine Schriftarten-Kacheln (Glyphs) und keine fremden Kachelserver.

## Decisions

### 1. Plattendaten: PB2002 (Bird 2003)
- **Was:** Die Plattengrenzen stammen aus dem Modell PB2002 (Bird 2003, G³). Sie werden einheitlich gezeichnet; die Art der Plattenbewegung zeigt die Karte bewusst nicht (Entscheidung der Produktverantwortung: für Laien nicht wichtig). Grundlage ist die Schrittdatei des Modells; das Skript verbindet ihre Abschnitte je Grenze zu Linien.
- **Quelle:** die frei lizenzierte GeoJSON-Fassung „tectonicplates“ von Hugo Ahlenius, Nordpil (ODC-BY 1.0).
- **Prüfung:** mr-white prüft Lizenz und Pflichten zur Quellenangabe, bevor die Daten übernommen werden (Aufgabe 1.1).
- **Alternativen:**
  - Selbst digitalisierte Grenzen: unnötiger Aufwand und fachlich riskanter.
  - USGS-Kartenwerke: liegen nicht als offener Vektordatensatz vor.

### 2. Keine Hotspots und keine Mittelozeanischen Rücken
- **Was:** Die zunächst geplanten und umgesetzten Ebenen „Hotspots“ und „Mittelozeanische Rücken“ entfallen (Entscheidung der Produktverantwortung nach der ersten Umsetzung). Damit entfallen auch die Markierung der Rücken in den Daten, die Hotspot-Liste und deren Quellenangabe.

### 3. Feuerring als kuratierter Linienzug, nicht abgeleitet
- **Was:** Der Feuerring ist ein von Hand gepflegter, geglätteter Linienzug mit etwa 60 bis 80 Punkten im Skript. Er folgt den Tiefseegräben und Subduktionszonen von Neuseeland über Tonga, Indonesien, die Philippinen, Japan, Kamtschatka, die Aleuten und Alaska die amerikanische Westküste entlang bis zu den Anden.
- **Darstellung:** Eine breite, halbtransparente Linie mit Unschärfe, also ein Band. Ihre Breite wächst mit dem Zoom.
- **Warum:** Aus den Plattengrenzen automatisch abzuleiten liefert Lücken und Ausreißer, etwa Transformstörungen oder Mikroplatten. Ein gepflegter Verlauf ist ruhiger und leichter fachlich prüfbar.
- **Prüfung:** mr-blue prüft den Verlauf.

### 4. Plattennamen als kuratierte, zweisprachige Liste
- **Plattennamen:** Nur die großen Platten, etwa 12 bis 15, mit Namen in beiden Sprachen und einem Beschriftungspunkt. Den Punkt legen wir von Hand fest, weil der Schwerpunkt bei Platten wie der Pazifischen oft ungünstig liegt.

### 5. Plattennamen als DOM-Marker, Linien als MapLibre-Layer
- **Linien und Band:** Grenzen und Feuerring sind GeoJSON-`line`-Layer im Canvas. Sie folgen dem Globus und dem Übergang zur flachen Karte ohne Sonderbehandlung. Jede Linie besteht aus mehreren übereinanderliegenden Layern derselben Quelle: ein breiter, weichgezeichneter Schein (`line-blur`), darüber ein schmaler Kern. Breiten wachsen mit dem Zoom, Enden und Ecken sind rund.
- **Text:** Plattennamen sind DOM-Marker. Sie haben `pointer-events: none` und `aria-hidden`, liegen unter den Vulkan-Markern und verschwinden auf der Rückseite des Globus (`opacityWhenCovered`). Grund: Für Text im Canvas wären Glyphs nötig, also ein externer Font-Server oder eigene PBF-Fonts. Mit DOM-Markern verwenden wir die App-Schrift und erreichen einen sicheren Kontrast durch einen Halo, wie bei den Vulkannamen. Bei etwa 15 Elementen ist das unkritisch.
- **Alternative:** Glyphs selbst hosten. Das lohnt sich erst, wenn viele Beschriftungen im Canvas nötig werden.

### 6. Adapter-Erweiterung statt direktem MapLibre-Zugriff
- **Was:** `WorldMapInstance` bekommt zwei Methoden:
  - `addOverlay(id, data, layers)` fügt Quelle und Layer einmalig hinzu.
  - `setOverlayVisible(id, visible)` schaltet sie per `layout.visibility` sichtbar oder unsichtbar.
- **Warum:** Komponenten und Tests bleiben unabhängig von MapLibre. Die Fake-Map protokolliert nur Aufrufe.
- **Layer-Reihenfolge:** Die Ebenen kommen nach den Basis-Layern (Land, Küste, Grenzen). Die Reihenfolge untereinander ist fest: Band, Plattengrenzen.

### 7. Zustand, Laden, Quellenangabe
- **Sitzungszustand:** `MapStateService.layers` ist ein `signal<ReadonlySet<LayerId>>` und startet leer.
- **Laden:** `MapLayerCatalog` ist ein `@Service()` mit dem Token `MAP_LAYER_DATA_LOADER`. Standardmäßig lädt er `data/plates.json` relativ zu `baseURI`. Er hat die Zustände `idle | loading | ready | error`.
  - Beim ersten Einschalten startet `load()`.
  - Bei einem Fehler kehrt der Zustand auf `idle` zurück, damit ein erneutes Einschalten das Laden wieder versucht. Der Schalter springt auf „aus“, und ein `role="status"`-Hinweis erscheint.
- **Quellenangabe:** Die Quelle `plates` trägt ein eigenes `attribution`. Das Attributions-Steuerelement von MapLibre zeigt Quellen nur, solange einer ihrer Layer sichtbar ist. So entsteht „Quelle nur bei sichtbarer Ebene“ ohne eigene Logik.

### 8. Ebenen-Auswahl als eigene Komponente
- **Platz:** `MapLayerPanel` ist ein `<details>`-Panel wie die Legende und steht oben links unter der Legende. Beide stehen in einer gemeinsamen Spalte und füllen deren Breite; die Spalte richtet sich nach dem breiteren Panel. So sind Legende und Ebenen-Auswahl immer gleich breit, zugeklappt wie aufgeklappt.
- **Schalter:** Jede Ebene ist ein `<input type="checkbox" role="switch">` mit `<label>`. So meldet der Screenreader „Schalter, ein/aus“, und die Leertaste funktioniert ohne eigenen Code. Dazu kommen Musterbild und Info-Schaltfläche.
- **Erklärung:** Die Info-Schaltfläche (`aria-expanded`, `aria-controls`) klappt die Erklärung direkt unter der Ebene auf. Wir verwenden kein schwebendes Popover, weil auf schmalen Bildschirmen keine Positionierungslogik nötig ist und der Fokus einfach bleibt. Escape schließt die Erklärung, und der Fokus geht zurück auf die Schaltfläche.
- **Link:** „Mehr im Bereich Vulkanwissen“ führt per `routerLink` auf `/knowledge`, mit einem Fragment je Thema für die späteren Artikel.
- **Zustand „lädt“:** `aria-busy` und ein Text hinter dem Schalter.

### 9. Datenaufbereitung
- **Skript:** `scripts/prepare-plate-data.mjs` erzeugt `public/data/plates.json` mit folgendem Inhalt:
  - `meta`: Quelle, Lizenz, Zitat
  - `boundaries`: FeatureCollection der Plattengrenzen ohne weitere Merkmale
  - `ringOfFire`: LineString
  - `plates`: Name in beiden Sprachen und Punkt
- **Größe:** Die Linien werden vereinfacht (Douglas-Peucker, Toleranz etwa 0,05°) und auf 2 Nachkommastellen gerundet. Ziel sind unter 150 kB.
- **Datumsgrenze:** Linien, die die Datumsgrenze kreuzen, werden dort geteilt.
- **Wie beim Vulkanskript:** Das Skript holt die Daten einmalig. Die Datei wird eingecheckt, und `public/data/README.md` dokumentiert Herkunft und Änderungen.

### 10. Farben
- **Wahl:** Damit die Ebenen nicht mit dem Vulkanstatus (Rot/Orange) verwechselt werden, nutzen sie eine eigene Palette:
  - Plattengrenzen: dünne, gestrichelte Linie in warmem Weiß (`#fff4dc`, 1 bis 1,6 px) mit 70 % Deckkraft, ohne Schein und ohne Saum. Sie bleibt zurückhaltend und unterscheidet sich durch die Striche von den durchgezogenen Ländergrenzen.
  - Feuerring: warmes Magenta-Rosa als Band mit geringer Deckkraft
- **Kontrast:** Gegen Ozean und Land wird je ein Wert von mindestens 3:1 nachgewiesen, bei halbtransparenten Linien für die Mischfarbe mit dem Untergrund und als Kommentar dokumentiert. Ein Unit-Test rechnet die Kontraste nach.

## Risks / Trade-offs

- **[Lizenz der PB2002-Fassung unklar oder mit Auflagen]** → mr-white prüft vor der Übernahme (Aufgabe 1.1). Notfalls nehmen wir die Originaldaten von Bird mit Zitat.
- **[Fachliche Fehler bei Feuerringverlauf, Plattennamen oder Erklärtexten]** → mr-blue prüft (Aufgabe 1.2). Offene Punkte gehen an das Expertengremium.
- **[Beschriftungen überdecken Vulkane]** → Die Beschriftungen liegen unter den Markern, lassen Klicks durch (`pointer-events: none`) und sind klein.
- **[Feuerring und Plattengrenzen doppeln sich optisch]** → Das Band ist breit und transparent, die Grenzen sind schmal und liegen darüber. Beide bleiben unterscheidbar.

## Migration Plan

Keine Migration nötig. Neue Daten und ein neues Panel, ohne Abhängigkeiten zu bestehenden Daten. Rückbau: Das Panel und `plates.json` entfernen.

## Open Questions

Keine.

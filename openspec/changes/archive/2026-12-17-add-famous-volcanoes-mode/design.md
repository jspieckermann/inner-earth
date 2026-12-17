## Context

- **Katalog:** Der `VolcanoCatalog` enthält zuerst die Startauswahl (`VOLCANOES`, 25 Vulkane im Bundle). Die Weltkarte ruft beim Start `load()` auf und lädt `public/data/volcanoes.json` (rund 230 kB, 1.209 Vulkane). Danach ersetzt `mergeVolcanoes` die GVP-Datensätze der Startauswahl anhand der Volcano Number durch die kuratierten.
- **Marker und Gruppen:** Die Weltkarte baut aus der Vulkanliste einen `VolcanoClusterIndex` (Supercluster) und übergibt ihn an den `VolcanoMarkerLayer`. Der Layer zeichnet einzelne Marker und Gruppen als DOM-Marker.
- **Bekanntheit:** `FAME_ORDER` ordnet die Startauswahl nach Bekanntheit, nur für „bekanntester“ in der Gruppen-Vorschau.
- **Muster für Laden bei Bedarf:** Die Ebenen (`MapLayerCatalog`, Ebenen-Auswahl) laden ihre Daten erst beim ersten Zuschalten. Bei einem Fehler wird der Schalter zurückgesetzt. Dieses Muster wird hier übernommen.
- **Sitzungszustand:** Der `MapStateService` hält Ansicht, Auswahl und Ebenen für die Sitzung.

## Goals / Non-Goals

**Goals:**
- Die Startansicht braucht nur das Bundle, nicht `volcanoes.json`.
- Beide Modi nutzen denselben Marker-Layer. Es gibt keinen zweiten Darstellungsweg für Marker.

**Non-Goals:**
- Kein neues Datenformat und kein neues Aufbereitungsskript.
- Die Gruppenlogik im Modus „Alle Vulkane“ (Radius, Zerfallen, Auffächern) bleibt unverändert.

## Decisions

### 1. Die 25 weiteren Vulkane kommen als kuratierte Kurzdatensätze ins Bundle
- **Was:** In `src/app/core/volcanoes/` kommt eine Liste `FAMOUS_VOLCANOES` mit 25 Datensätzen. Jeder hat Kennung, Volcano Number, Namen auf Deutsch und Englisch, Land in beiden Sprachen, Koordinaten, Höhe, Typ, Status und letzten Ausbruch. Detailseite und Kurztext haben sie nicht. Ein neuer Typ `FamousVolcano` (ohne `summary`, `hasDetailPage: false`) beschreibt sie.
- **Inhalt:** Die Fakten werden aus der aktuellen `volcanoes.json` übernommen. Ein Unit-Test vergleicht sie mit der Datei, damit sie nicht auseinanderlaufen.
- **Zusammenführen:** `mergeVolcanoes` ersetzt GVP-Datensätze anhand der Volcano Number auch durch diese Liste. So tragen die 25 auch im Modus „Alle Vulkane“ ihre deutschen Namen, und die Kennung ist in beiden Modi dieselbe.
- **Liste:** `TOP_VOLCANOES = [...VOLCANOES, ...FAMOUS_VOLCANOES]`, sortiert von West nach Ost.
- **Alternative:** Eine kleine zweite Datei `famous-volcanoes.json`. Verworfen: Das wäre ein zusätzlicher Request beim Start für nur rund 5 kB.
- **Alternative:** Die 50 erst nach dem Laden aus `volcanoes.json` filtern. Verworfen: Dann bräuchte die Startansicht doch die große Datei.

### 2. Vorschlag für die 25 weiteren Vulkane
- **Kriterien:** Bekanntheit bei Laien (Medien, Schulbuch, Geschichte), Verteilung über die Kontinente und möglichst wenig Überlappung mit der Startauswahl. Die Startauswahl deckt die Antarktis schon ab (Erebus).
- **Vorschlag:**
  - **Nordamerika:** Mount Rainier, Novarupta
  - **Mittelamerika und Karibik:** Fuego, Arenal, Montagne Pelée, Soufrière Hills
  - **Südamerika:** Nevado del Ruiz, Chimborazo, Villarrica
  - **Europa:** Campi Flegrei, Grímsvötn, Reykjanes, Elbrus
  - **Asien:** Ararat, Damavand, Mayon, Taal, Sakurajima, Agung
  - **Afrika:** Erta Ale, Kamerunberg, Piton de la Fournaise, La Palma (Cumbre Vieja)
  - **Ozeanien:** Ruapehu, Hunga Tonga-Hunga Haʻapai
- **Prüfung:** mr-blue prüft die Auswahl, die Namensformen und die Zuordnung zum GVP. Fehlt ein Vulkan im GVP-Holozän-Datensatz, wird er gegen einen anderen bekannten Vulkan desselben Kontinents getauscht. Nach der Prüfung ersetzt Reykjanes (Ausbrüche bei Grindavík) Vulcano und La Palma (Cumbre Vieja, 2021) Ol Doinyo Lengai, weil beide Laien deutlich bekannter sind; Sakurajima steht im GVP unter der Aira-Caldera. Offene Punkte für das Expertengremium stehen am Kopf von `famous-volcanoes.ts`.

### 3. Ein Index ohne Gruppen für den Modus „Bekannteste Vulkane“
- **Was:** `VolcanoClusterIndex` bekommt eine Option `cluster: false`. Dann liefert `getItems` alle Vulkane im Abfragefenster als einzelne `VolcanoItem`, ohne Supercluster. Die Weltkarte baut den Index je nach Modus und übergibt ihn wie bisher mit `setIndex` an den `VolcanoMarkerLayer`.
- **Folgen:** Marker, Namen auf „Nah“, Rückseite des Globus, Tab-Reihenfolge und Fokus verhalten sich in beiden Modi gleich.
- **Alternative:** Supercluster mit Radius 0. Verworfen: Vulkane mit gleicher Position würden trotzdem gruppiert, und das Auffächern würde ausgelöst.

### 4. Modus im `MapStateService`, Laden über den Katalog
- **Zustand:** `MapStateService` bekommt `showAll = signal(false)`. Der Wert gilt für die Sitzung und wird nicht in `localStorage` gespeichert.
- **Katalog:** Der `VolcanoCatalog` enthält zuerst die 50 bekanntesten Vulkane und hat den Status `'idle'`. `load()` wird nicht mehr beim Start der Karte aufgerufen, sondern erst beim Einschalten des Schalters. Nach einem Fehler setzt `load()` den Start zurück, damit ein erneutes Einschalten neu lädt. Die Ebenen machen es ebenso.
- **Weltkarte:**
  - Die Weltkarte leitet die angezeigte Liste ab: Ist der Modus „Bekannteste Vulkane“ oder sind die Daten noch nicht geladen, zeigt sie die 50 bekanntesten. Sonst zeigt sie alle.
  - Ändert sich die Liste oder der Modus, baut sie den Index neu.
  - Die Kameraposition bleibt unverändert, weil nur der Index getauscht wird.
- **Fehler:** Ein Effekt erkennt den Wechsel des Status zu `'error'`, setzt `showAll` zurück und zeigt den vorhandenen Hinweis der Weltkarte (`role="status"`, auch bei geschlossenem Panel sichtbar). Den Text von `map.volcanoesError` passe ich an: „… Du siehst die bekanntesten Vulkane.“
- **Offene Vorschau:** Zeigt die Vorschau-Karte einen Vulkan, der nicht zu den 50 gehört, schließt sie beim Wechsel zu „Bekannteste Vulkane“. Sonst bliebe sie ohne Marker offen.

### 5. Kartenoptionen: ein runder Button mit Panel
- **Was:** Eine neue Komponente `MapOptions` ersetzt den Stapel aus Legende und Ebenen-Auswahl oben links. Sie besteht aus einem runden Button (52 px, Regler-Symbol als Inline-SVG, `aria-expanded`, `aria-controls`) und einem Panel darunter mit den Abschnitten „Ansicht“, „Ebenen“ und „Legende“, jeweils mit einer Überschrift `h2`. Mockup: „Kompakt“-Ansichten im Canvas.
- **Inhalte:** `MapLegend` und `MapLayerPanel` verlieren ihr eigenes `<details>` und werden reine Abschnitte, die `MapOptions` einbettet. Der Schalter „Alle Vulkane“ wird eine kleine Komponente `VolcanoModeSwitch` (`<input type="checkbox" role="switch">`) im Abschnitt „Ansicht“.
- **Offen/zu:** Ein lokales Signal in `MapOptions`. Es wird nicht im `MapStateService` gehalten, damit das Panel bei jedem Öffnen der Karte zu ist. Escape schließt es (Host-Listener wie bisher im Ebenen-Panel; eine offene Erklärung einer Ebene schließt Escape zuerst) und setzt den Fokus auf den Button. Ein Klick auf die Karte schließt es über das vorhandene Klick-Ereignis der Karte, ohne den Fokus zu verschieben.
- **Markierung:** `computed(() => state.showAll() || state.layers().size > 0)`. Sichtbar als Punkt mit dunklem Rand (Form, nicht nur Farbe). Der zugängliche Name wechselt dann zu „Kartenoptionen, Anpassungen aktiv“.
- **Größe:** Das Panel ist `w-80 max-w-[calc(100vw-1.5rem)]` breit und `max-h-[calc(100%-…)]` hoch mit `overflow-y-auto`. Die Abschnitte haben damit von selbst dieselbe Breite.
- **Alternative:** Drei eigene Panels untereinander (erste Mockup-Reihe). Verworfen: Der Bildschirm wird zu voll, vor allem auf dem Smartphone.
- **Alternative:** Ein Seitenpanel (Drawer) über die ganze Höhe. Verworfen: Es verdeckt auf dem Desktop unnötig viel Karte, und ein Popover unter dem Button reicht für drei kurze Abschnitte.

### 6. Legende je nach Modus und mit aufklappbaren Symbolen
- **Was:** Die Legende bekommt ein Input `showClusters`; der Eintrag „Gruppe“ erscheint nur, wenn es gesetzt ist. Aktivitätsstufen und „Mit Detailseite“ stehen immer da. Die sieben Typsymbole liegen in einem `<details>` „Alle Symbole“ innerhalb des Abschnitts.
- **Alternative:** Ein Link „Alle Vulkantypen und Symbole“ wie im Mockup. Verworfen: Es gibt dafür noch kein Ziel; das Aufklappen an derselben Stelle braucht keins.

## Risks / Trade-offs

- [Ohne Gruppen überlappen sich in der Weltansicht Marker nahe beieinanderliegender Vulkane, z. B. Vesuv und Campi Flegrei oder Hekla und Eyjafjallajökull] → Jeder Marker bleibt per Tastatur einzeln erreichbar. Beim Hineinzoomen trennen sie sich. Marker mit Detailseite liegen oben. Die Auswahl der 25 meidet weitere enge Nachbarn, wo es geht.
- [Die 25 Kurzdatensätze und `volcanoes.json` laufen nach einer Aktualisierung der GVP-Daten auseinander] → Ein Unit-Test vergleicht Status, letzten Ausbruch, Höhe und Koordinaten mit der Datei.
- [Andere Stellen setzen voraus, dass alle Vulkane nach dem Start da sind, z. B. „bekanntester“ in der Vorschau oder `byId`] → Die Gruppen-Vorschau gibt es nur im Modus „Alle Vulkane“, also nach dem Laden. `byId` kennt vor dem Laden die 50. Andere Nutzer des Katalogs gibt es derzeit nicht.
- [Die e2e-Tests für Gruppen setzen die Startansicht mit Gruppen voraus] → Sie schalten vorher „Alle Vulkane“ ein (Aufgabe von mr-orange).
- [Die vorhandenen e2e- und Unit-Tests der Ebenen und der Legende klappen eigene Panels auf, die es nicht mehr gibt] → Sie öffnen zuerst die Kartenoptionen; die Prüfung „gleich breit“ entfällt bzw. wird zur Prüfung im Panel.
- [Wer eine Ebene einschaltet und das Panel schließt, sieht die Erklärung der Ebene nicht mehr] → Gewollt: Die Ebene bleibt sichtbar, die Markierung am Button zeigt die aktive Anpassung.
- [Die Legende ist erst nach einem Klick sichtbar] → Die Marker tragen Farbe und Form und die Vorschau-Karte nennt den Status; die Legende ist Nachschlagewissen, kein Einstieg.

## Context

Santorin ist die einzige fertige Detailseite. Ihre Bausteine stecken heute an verschiedenen Stellen:

- **Mini-Karte:** `scripts/prepare-detail-maps.mjs` enthält die Santorin-Konfiguration direkt im Skript. Es schreibt `content/santorini-map.ts` (Küsten aus Natural Earth, Grenzen aus PB2002, Vulkane aus GVP).
- **Querschnitt:** handgezeichnete SVG-Pfade in `content/santorini.ts` (`structure`). Die Komponente `CrossSectionView` zeichnet nach Material (magma, water, strata, lava).
- **Kopfbild:** von Hand zugeschnitten nach `public/images/volcanoes/santorini/header-{800,1600}.webp`. Bildnachweis und Quelle sind von Hand eingetragen.
- **Prüfung:** `contentProblems()` steht nur in `volcano-detail-content.spec.ts` und prüft nur Santorin.
- **Liste fertiger Seiten:** Sie steht in `DETAIL_CONTENT` (`content/index.ts`). Unabhängig davon tragen die 25 Vulkane der Startauswahl `hasDetailPage: true` fest im Datensatz. Marker (`volcano-marker.ts`) und Vorschau-Karte (`volcano-preview.ts`) lesen dieses Feld.

## Goals / Non-Goals

**Goals:**
- Eine neue Detailseite braucht nur noch Inhalt:
  - Texte und Quellen
  - einen Karteneintrag
  - eine Vorlage mit Anpassungen
  - ein Bild mit Commons-Titel
- Die Qualität ist durch automatische Prüfung und festgelegte Fachprüfung gesichert.
- Es gibt genau eine Liste fertiger Seiten, und alle Anzeigen folgen ihr.
- Santorin sieht nach der Umstellung gleich aus.

**Non-Goals:**
- Keine neuen Detailseiten in diesem Change. Das erste Paket (Mittelmeer) folgt als eigener Change.
- Kein CMS, keine Inhalte aus dem Netz zur Laufzeit, kein automatisches Erzeugen von Texten in der App.
- Keine Basis- oder Teilseiten.
- Die Variante „Über diesen Vulkan ist wenig bekannt“ kommt erst, wenn sie gebraucht wird (nach den Top 50).

## Decisions

### 1. Liste fertiger Seiten in `core/volcanoes/detail-pages.ts`
`DETAIL_PAGE_IDS: ReadonlySet<string>` und `hasDetailPage(id)` liegen im Kern.
- Das Feld `hasDetailPage` verschwindet aus `Volcano`, `CuratedVolcano`, `FamousVolcano` und dem Katalog. Marker, Vorschau und Cluster-Index rufen `hasDetailPage(volcano.id)` auf.
- Ein Unit-Test sichert ab, dass die Schlüssel von `DETAIL_CONTENT` genau dieser Menge entsprechen.

*Alternative:* Der Kern liest `DETAIL_CONTENT` direkt. Verworfen: `core` darf nicht von `features` abhängen.

*Alternative:* Das Feld berechnet befüllen. Verworfen: Es würde Daten doppelt halten und verleitet wieder zum festen Eintragen.

### 2. Kartenausschnitte aus `scripts/detail-maps.config.mjs`
- Die Konfiguration wandert in eine eigene Datei: ein Eintrag je Vulkan mit
  - Ausschnitt: west, east, north, Breite, Höhe, refLat
  - optional subduction: subductionNear, teethSide
  - optional arc (Kennungen)
- Die Rechenlogik zieht nach `scripts/lib/detail-map.mjs` um, mit reinen Funktionen:
  - Clipping
  - Vereinfachen
  - Zähne
  - Bogen
  - Ausgabe
- `prepare-detail-maps.mjs` erzeugt `content/<id>-map.ts` für alle Einträge, oder nur für einen mit `--only <id>`.
- Unbekannte Kennungen brechen mit Meldung ab.
- Die Logik wird mit `node --test` getestet (`npm run test:scripts`), weil `ng test` nur `src/` erfasst.
- Für Santorin muss die erzeugte Datei byte-gleich bleiben. Das ist der Regressionstest.

### 3. Querschnitt-Vorlagen als reine Funktionen
`content/cross-section-templates.ts` exportiert `crossSectionFromTemplate(kind, options): CrossSection`.
- **Vorlagen:** `stratovolcano`, `shield`, `caldera`, `lava-dome`, `volcanic-field`, `submarine`. `other` (Vulkankomplex) wählt beim Aufruf die Vorlage des vorherrschenden Typs.
- **Geometrie:** Jede Vorlage baut Boden, Schlot und Teile parametrisch im festen viewBox `0 0 960 440`. Die Formen stammen aus dem Santorin-Querschnitt und gelten als Maßstab für Qualität und Stil. Die Materialien bleiben dieselben.
- **Optionen:**
  - `height` (0–1, relative Gipfelhöhe)
  - `craterWidth`
  - `seaLevel` (`'none'` | 0–1)
  - `title`
  - `sides` (Beschriftung West und Ost)
  - `extraParts` (zusätzliche Teile mit Form)
  - `overrides` (Beschriftung oder Text je Teil)
  - `omit` (Teile weglassen)
- **Texte:** Standardtexte sind zweisprachig und allgemein. Die Vorlage hängt immer den Hinweis „nicht maßstabsgetreu“ an.
- **Santorin:** nutzt `caldera` mit Meeresspiegel. Die Kameni-Inseln sind `extraParts`, Calderawand und Meer kommen aus der Vorlage. Der Vergleich erfolgt über Bildschirmfotos vorher und nachher. Die Komponente bleibt unverändert.

*Alternative:* weiter je Vulkan handgezeichnete Pfade. Verworfen: zu aufwendig und ungleichmäßig bei vielen Seiten.

### 4. Kopfbild-Skript `scripts/prepare-detail-image.mjs`
Aufruf: `node scripts/prepare-detail-image.mjs <id> "File:…" [--focus 0.5,0.4]`. Das Skript:
1. Holt über die Commons-API (`prop=imageinfo`, `iiprop=url|extmetadata|size`) Original-URL, `Artist`, `LicenseShortName` und `LicenseUrl`. HTML im Feld `Artist` wird entfernt.
2. Prüft die Lizenz gegen eine Liste zulässiger Lizenzen und lehnt alles andere mit Meldung ab:
   - Public domain / PD-*
   - CC0
   - CC BY x.y
   - CC BY-SA x.y
3. Lädt das Bild, schneidet es mit sharp im Seitenverhältnis 3:2 um den Fokuspunkt zu und schreibt `public/images/volcanoes/<id>/header-{800,1600}.webp`.
4. Schreibt `content/<id>-image.ts` mit `basePath`, Maßen, `credit` und einem fertigen Quelleneintrag. Den Alternativtext schreibt die Redaktion selbst.

Die Lizenzprüfung und die Textaufbereitung liegen als reine Funktionen in `scripts/lib/commons-image.mjs` und werden mit `node --test` getestet.

Die Anfragen tragen einen allgemeinen User-Agent (`InsideEarthTools/1.0`) ohne persönliche Daten. Netz braucht nur das Skript, nicht die App.

### 5. Qualitätsprüfung als Funktion im Quellcode
`content/detail-content-check.ts` exportiert `detailContentProblems(content, volcano): string[]`. Die Meldungen sind deutsch, z. B. „Text ohne Englisch“, „Kurzbeschreibung über 160 Zeichen“, „Quelle ohne Lizenz: …“.

Jede Quelle trägt dafür optional eine Rolle (`volcano-data`, `image`, `map`, `illustration`). Fachliteratur hat keine Rolle und braucht keine Lizenz, weil sie nur zitiert und nicht übernommen wird.

Neu gegenüber heute:
- Prüfung je Sprache
- Länge der Kurzbeschreibung
- Lizenz für übernommene Bilder und Kartendaten
- Pflichtquellen für Bild, Kartengrundlage und Vulkandaten
- Daten nicht in der Zukunft: Vergleich mit einem übergebenen Stichtag, damit die Prüfung kein `new Date()` braucht
- jede Querschnitt-Vorlage liefert Magmakammer und Schlot

Ein Unit-Test lädt alle Einträge von `DETAIL_CONTENT` und erwartet für jeden eine leere Liste. Bei Fehlschlag nennt er Kennung und Mängel.

### 6. Redaktions-Agent `mr-brown` und fester Paketablauf
`.claude/agents/mr-brown.md`, auf Englisch. Werkzeuge: Read, Write, Edit, Grep, Glob, Bash, WebSearch, WebFetch.

Er arbeitet ein Paket von höchstens acht Vulkanen in festen Schritten ab:
1. Inhalt nach `concepts/02-vulkan-detailseiten.md`
2. Karteneintrag und Kartenskript
3. Vorlage und Anpassungen
4. Bild per Skript
5. Quellen
6. Eintrag in `DETAIL_CONTENT` und `DETAIL_PAGE_IDS`
7. Prüfung und Tests

Fakten belegt er mit Quellen (GVP, USGS, Fachliteratur). Er erfindet nichts. Wo Belege fehlen, meldet er das, statt zu füllen.

Danach prüfen mr-blue und mr-white. Befunde werden behoben und erneut geprüft, bis keine Bewertung „falsch“ oder „widersprüchlich“ und kein kritischer Rechtebefund offen ist. Das Konzept beschreibt den Ablauf ohne Technik.

## Risks / Trade-offs

- **Vorlagen wirken gleichförmig.** → Die Optionen und `extraParts` erlauben Eigenheiten. Mr-blue prüft, ob der Querschnitt zum Vulkan passt.
- **Santorin-Querschnitt wird aus der Vorlage minimal anders.** → Abgleich über Bildschirmfotos. Kleine Unterschiede sind zulässig, wenn alle Teile, Beschriftungen und Erklärungen erhalten bleiben.
- **Commons-Metadaten sind uneinheitlich** (HTML im Urheberfeld, Lizenzschreibweisen). → Die Prüfung arbeitet mit einer festen Liste zulässiger Lizenzen. Im Zweifel lehnt sie ab, und mr-white prüft jeden Bildnachweis.
- **Agentenprüfungen sind nicht unfehlbar.** → Sie ersetzen nicht die spätere Prüfung durch Fachleute, die mr-blue ohnehin auflistet. Die automatische Prüfung fängt formale Fehler ab.
- **Startauswahl verliert „Mehr erfahren“.** 24 Vulkane, die bisher auf den Platzhalter führten, zeigen nur noch den Steckbrief. Das ist gewollt. Die e2e-Tests, die über den Vesuv zur Detailseite gehen, werden auf Santorin umgestellt.
- **Umfang.** 1200 Seiten bleiben viel Arbeit. Die Werkstatt senkt den Aufwand je Seite, verkürzt aber nicht die Fachprüfung.

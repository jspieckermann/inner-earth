## Context

Ausgangspunkt ist ein frisch generiertes Angular-22-Projekt (Standalone, Signals, Vitest-Unit-Tests über `@angular/build:unit-test`, Tailwind CSS 4). Es gibt weder Linting noch E2E-Tests; die OpenSpec-Konfiguration verlangt für die Umsetzung aber Lint ohne Fehler, Unit-Tests mit 85 % Line-Coverage und E2E-Tests. Motivation und Umfang: siehe proposal.md, Verhalten: siehe specs/.

Rahmenbedingungen aus dem Konzept: kostenlos, Deutsch/Englisch, Mobile first, Barrierefreiheit (WCAG AA, axe), Animationen abschaltbar, Globus mit fließendem Übergang zur flachen Karte.

## Goals / Non-Goals

**Goals:**
- Tragfähige Ordner- und Routenstruktur, in die die späteren Tabs ohne Umbau einziehen.
- Kartenintegration so kapseln, dass Marker, Cluster und Ebenen später als zusätzliche Layer/Quellen ergänzt werden können.
- Unit-testbar trotz WebGL-Karte (jsdom kennt kein WebGL).
- Keine Abhängigkeit von kostenpflichtigen oder schlüsselpflichtigen Kartendiensten.

**Non-Goals:**
- Kartenbeschriftungen (Länder-/Ortsnamen) – sie erfordern Schrift-Glyphen-Server; folgen mit einer späteren Kartenstufe.
- Relief-/Satellitenansicht, Offline-Zwischenspeicher (PWA), Server-Side Rendering.

## Decisions

### 1. Kartenbibliothek: MapLibre GL JS (v6)
MapLibre bietet seit v5 eine Globus-Projektion und erlaubt, die Projektion über einen Zoom-Ausdruck zu interpolieren. Damit lässt sich der geforderte fließende Übergang deklarativ abbilden:
- Modus „3D-Globus“: `projection: ["interpolate", ["linear"], ["zoom"], 4, "vertical-perspective", 5.5, "mercator"]` (Richtwerte; „Land / Gebiet“ beginnt etwa bei Zoom 5, im Prototyp zu justieren).
- Modus „Flache Karte“: `projection: "mercator"`.
Umschalten über `map.setProjection(...)`; der Kartenmittelpunkt bleibt dabei automatisch erhalten.
MapLibre bringt Tastatur-Handler und AttributionControl mit. Zoom-Schaltflächen sind eigene Angular-Buttons (statt NavigationControl), damit ihre Beschriftungen ohne Neuaufbau der Karte der Sprache folgen. Den zugänglichen Namen der Karte setzt die Komponente bei einem Sprachwechsel direkt am Canvas.
v6 lädt seinen Web-Worker als eigene Datei: `angular.json` kopiert `maplibre-gl-worker.mjs` nach `vendor/maplibre/`, die Factory setzt die URL per `setWorkerUrl`.
- *Alternativen:* CesiumJS (sehr groß, eigener 3D-Fokus, Übergang zu 2D umständlich), Mapbox GL (Lizenz/Token, kostenpflichtig), Leaflet/OpenLayers (kein echter Globus), globe.gl/three.js (kein Kartenzoom bis auf Gebietsebene).

### 2. Kartengrundlage: Natural Earth, lokal ausgeliefert
Land- und Länderflächen aus Natural Earth (1:50m, gemeinfrei) als GeoJSON unter `public/data/`. Eigener, minimaler MapLibre-Style im Code: Hintergrund = Ozeanblau, Füllung Land = erdiges Grau, Ländergrenzen dezent, keine Text-Layer.
- *Warum:* keine API-Schlüssel, keine Fremd-Requests (Datenschutz), volle Kontrolle über die dunkle Gestaltung, Lizenz unproblematisch.
- *Alternative:* OpenFreeMap/OSM-Vektorkacheln (detaillierter, aber externe Abhängigkeit und Datenschutzfragen) – kann später als Detailstufe ergänzt werden.

### 3. Kapselung der Karte hinter einem Adapter
`WorldMapComponent` erzeugt die Karte nicht direkt, sondern über einen injizierbaren `MapFactory`-Token (Standard: `new maplibregl.Map(...)`, dynamisch importiert). Unit-Tests stellen eine Fake-Map bereit. Eine reine Funktion `buildMapStyle()` und `projectionFor(mode)` sind separat testbar. WebGL-Prüfung (`isWebGLSupported`) ebenfalls als austauschbare Funktion → Fehlerhinweis laut Spec.
- *Warum:* WebGL fehlt in jsdom; ohne Adapter wäre 85 % Coverage nicht erreichbar. Echte Kartendarstellung wird per Playwright geprüft.

### 4. Lazy Loading und Bundle
Jeder Tab ist eine lazy Route (`loadComponent`). MapLibre wird zusätzlich per `import('maplibre-gl')` erst beim Erzeugen der Karte geladen, damit das Initial-Bundle unter dem 500-kB-Budget bleibt. MapLibre-CSS wird global in `styles.css` eingebunden (~10 kB gzip); das JS bleibt im lazy Chunk.

### 5. Zweisprachigkeit: eigener, signalbasierter Übersetzungsservice
`I18nService` (`@Service`) mit `language` als Signal, typisierten Wörterbüchern `de.ts`/`en.ts` (`en` muss die Schlüssel von `de` vollständig erfüllen → Compilerprüfung auf fehlende Übersetzungen) und einer `t(key)`-Funktion bzw. einer `t`-Pipe (`pure: false`, damit sie nach einem Sprachwechsel neu auswertet; die Abfrage ist ein einfacher Objektzugriff). Der Service setzt `document.documentElement.lang` und persistiert in `localStorage` (try/catch).
- *Alternativen:* `@angular/localize` (Build pro Sprache, kein Laufzeitwechsel → widerspricht Spec), Transloco/ngx-translate (zusätzliche Abhängigkeit, untypisierte Schlüssel). Wechsel auf eine Bibliothek bleibt möglich, da Komponenten nur `t()` nutzen.

### 6. Einstellungen und Kartenmodus
`SettingsService` hält `reduceMotion` (Signal; Standard aus `matchMedia('(prefers-reduced-motion: reduce)')`, eigene Wahl überschreibt und wird gespeichert). `MapStateService` hält den gewählten Kartenmodus und den Schließ-Status des Willkommenstexts für die Sitzung (nur im Speicher). Anfangsmodus = `reduceMotion ? 'flat' : 'globe'` als `linkedSignal`: Ändert sich die Animations-Einstellung, gilt wieder deren Startansicht. Der Kartenausschnitt wird für die Sitzung gemerkt. Bei `reduceMotion` zoomen die Schaltflächen ohne Animation (`animate: false`), `fadeDuration` ist 0, und eine global gesetzte CSS-Klasse unterbindet Übergänge.
Formular der Einstellungsseite mit Signal Forms; Sprache als Radio-Gruppe, Animationen als Checkbox-Schalter.

### 7. Shell, Routing und Barrierefreiheit
- Struktur: `src/app/core/` (Services, i18n), `src/app/layout/` (Header, Navigation), `src/app/features/<tab>/`, `src/app/shared/` (Platzhalterseite).
- Routen mit `title` über einen eigenen `TitleStrategy`, der Schlüssel übersetzt und bei Sprachwechsel neu setzt.
- Fokus nach Navigation: Listener auf `NavigationEnd` (außer bei Erstladen) fokussiert `<main tabindex="-1">`.
- Aktiver Tab: `routerLinkActive` + `ariaCurrentWhenActive="page"`; Hervorhebung über Farbe **und** Unterstrich/Fettung.
- Symbole: inline SVG mit `aria-hidden="true"` (kein Icon-Font, keine weitere Abhängigkeit).
- Layout: CSS Grid, Navigation unten bis `md`-Breakpoint (768 px), darüber im Header. Höhe über `100dvh`.

### 8. Design-Tokens
Tailwind 4 `@theme` in `styles.css`: `basalt` (Hintergrund/Flächen, Grau-Abstufungen), `ocean` (tiefes Blau), `lava` (Orange-Akzent), `ember` (Glutrot). Kontraste werden bei der Wahl der Werte gegen AA geprüft; Lava-Orange auf Basalt nur für Text ≥ 4,5:1 bzw. Akzente.

### 9. Qualitätswerkzeuge
- **Lint:** `angular-eslint` (über `ng add`), inkl. Template-Accessibility-Regeln; Skript `npm run lint`.
- **Unit-Tests:** bestehender Vitest-Builder, `@vitest/coverage-v8`, Coverage-Schwelle 85 % Lines (`ng test --coverage`).
- **E2E:** Playwright (Chromium, Desktop- und Mobile-Viewport), `@axe-core/playwright` für die Seiten aus der Spec; Skript `npm run e2e` startet den Dev-Server über `webServer`. WebGL läuft in Headless-Chromium über SwiftShader.

## Risks / Trade-offs

- [Globus-Interpolation und Zoom-Grenzen wirken auf Geräten unterschiedlich] → Schwellen als Konstanten zentralisieren, im Prototyp justieren.
- [MapLibre-Canvas meldet axe-Befunde oder ist ohne Fokusrahmen] → Canvas-Container mit `role="region"`/`aria-label`, eigener `:focus-visible`-Stil; ggf. MapLibre-Elemente gezielt prüfen statt global auszuschließen.
- [GeoJSON 1:50m ist einige MB groß, langsam auf Mobilgeräten] → vereinfachte/quantisierte Fassung erzeugen (Ziel < 1 MB gzip); bei Bedarf 1:110m für niedrige Zoomstufen.
- [WebGL in CI/Headless instabil] → E2E prüft Karten-Container, Umschalter-Zustand und Projektion über eine Test-Hilfe (`data-projection`-Attribut) statt Pixelvergleich.
- [Eigener i18n-Service fehlt Pluralisierung/ICU] → für den Umfang ausreichend; bei Bedarf späterer Wechsel, Schnittstelle `t()` bleibt.

## Open Questions

- Genaue Zoomschwellen des Globus-Übergangs (im Nutzertest zu bestimmen; ändert keine Spec).
- Ob die Kartenansicht dauerhaft (über die Sitzung hinaus) gemerkt werden soll – Konzept 05 nennt „Kartenansicht“ als Einstellung; folgt mit dem Ausbau der Einstellungen.

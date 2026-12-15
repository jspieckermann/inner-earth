## Why

Das Projekt ist bisher ein leeres Angular-Gerüst mit Platzhalterseite. Damit die Inhalte aus dem Grobkonzept (Weltkarte, Detailseiten, Vulkanwissen, Entdecken & Spielen, Einstellungen) schrittweise entstehen können, braucht es zuerst einen tragfähigen Rahmen: Navigation, Zweisprachigkeit, Grundgestaltung, Qualitätswerkzeuge – und als Startseite eine erste interaktive Weltkarte, auf der später die Vulkan-Marker aufsetzen.

## What Changes

- Platzhalterseite des Angular-Starters wird durch die **App-Shell** ersetzt: Kopfbereich mit Titel „Inside Earth“, Hauptnavigation mit den Tabs **Weltkarte**, **Vulkanwissen**, **Entdecken & Spielen** und **Einstellungen / Über / Quellen** (mobil unten, ab Tablet oben).
- Lazy geladene Routen für alle Tabs; Weltkarte ist die Startseite. Vulkanwissen, Entdecken & Spielen sowie Vulkan-Detailseite (`/volcano/:id`, kein Navigationspunkt) erhalten vorerst **Platzhalterseiten**. Unbekannte Adressen zeigen eine „Seite nicht gefunden“-Seite mit Weg zurück zur Karte.
- **Zweisprachigkeit Deutsch/Englisch** von Anfang an: Startsprache Deutsch, Umschaltung zur Laufzeit, Wahl wird gemerkt, `lang`-Attribut des Dokuments folgt der Sprache.
- **Einstellungen** (erste Ausbaustufe): Sprache und „Animationen abschalten“. Die Einstellungsseite enthält außerdem kurze Abschnitte „Über Inside Earth“ und „Quellen“ (mit Nachweis der Kartengrundlage).
- **Weltkarte ohne Markierungen**: Vollbildkarte als 3D-Globus (Standard), Umschalter „3D-Globus | Flache Karte“, fließender Übergang vom Globus zur flachen Karte beim Hineinzoomen, Start mit flacher Karte bei abgeschalteten Animationen, Willkommenstext, Zoom-Bedienelemente, Bedienung per Tastatur, Quellenangabe auf der Karte.
- **Grundgestaltung** nach Konzept: dunkler, erdiger Grundton, Ozeane in tiefem Blau, Akzente in Lava-Orange; responsiv (Mobile first); WCAG-AA-Kontraste.
- **Qualitätswerkzeuge**: Linting (`npm run lint`), Unit-Tests mit Coverage-Messung, End-to-End-Tests inklusive automatischer Barrierefreiheitsprüfung (axe).

Bewusst **nicht** Teil dieser Änderung: Vulkan-Marker und Cluster, Kartenebenen, Filter und Suche, Vorschau-Karte, Kamerafahrt mit Feuerring, „Vulkan des Tages“, Inhalte der Platzhalter-Tabs.

## Capabilities

### New Capabilities

- `app-shell`: Rahmen der Anwendung – Kopfbereich, Hauptnavigation, Routen und Platzhalterseiten, Seite „nicht gefunden“, Grundgestaltung, Barrierefreiheit des Rahmens (Sprunglink, Fokusführung bei Seitenwechsel, Seitentitel).
- `localization`: Zweisprachigkeit Deutsch/Englisch – Startsprache, Umschalten zur Laufzeit, Speichern der Wahl, Dokumentsprache.
- `user-settings`: Einstellungsseite mit Sprache und Animationen sowie die Abschnitte „Über“ und „Quellen“.
- `world-map`: Weltkarte als Startseite – Globus/flache Karte, Umschalter, zoomabhängiger Übergang, Verhalten bei abgeschalteten Animationen, Willkommenstext, Bedienung und Quellenangabe (noch ohne Vulkan-Marker).

### Modified Capabilities

_Keine – es existieren noch keine Specs._

## Impact

- **Code**: `src/app/` wird neu strukturiert (Shell, Feature-Ordner je Tab, Kern-Services für Sprache und Einstellungen); Starter-Template und -Test werden ersetzt. `src/index.html` (Titel, Sprache), `src/styles.css` (Design-Tokens).
- **Neue Abhängigkeiten**: Kartenbibliothek mit Globus-Projektion (MapLibre GL JS), ESLint für Angular, Playwright und axe-core für E2E-Tests, Coverage-Provider für Vitest.
- **Statische Daten**: freie Kartengrundlage (Natural Earth, gemeinfrei) unter `public/`.
- **Skripte**: neue npm-Skripte `lint` und `e2e`; `test` mit Coverage.
- **Bundle**: Kartenbibliothek wird nur im lazy geladenen Weltkarten-Bereich geladen.

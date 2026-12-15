## 1. Werkzeuge und Abhängigkeiten

- [x] 1.1 `angular-eslint` per `ng add @angular-eslint/schematics` einrichten (inkl. Template-Accessibility-Regeln) und `lint`-Skript ergänzen; verifizieren: `npm run lint` läuft auf dem Starterprojekt ohne Fehler
- [x] 1.2 `@vitest/coverage-v8` installieren, Coverage mit 85 %-Lines-Schwelle konfigurieren und `test`-Skript um `--coverage` ergänzen; verifizieren: `npm test -- --watch=false` erzeugt einen Coverage-Bericht
- [x] 1.3 Playwright und `@axe-core/playwright` installieren, `playwright.config.ts` mit `webServer` (Dev-Server), Chromium-Desktop- (1280 px) und Mobile-Projekt (375 px) anlegen, Skript `e2e` ergänzen; verifizieren: ein Rauchtest gegen `/` läuft mit `npm run e2e` grün
- [x] 1.4 `maplibre-gl` installieren; verifizieren: Paket in `package.json`, `npm run build` erfolgreich

## 2. Grundgestaltung und Projektstruktur

- [x] 2.1 Design-Tokens (basalt, ocean, lava, ember) per Tailwind `@theme` in `src/styles.css` anlegen, Basistypografie, sichtbaren `:focus-visible`-Stil und Reduced-Motion-Klasse definieren; verifizieren: Kontrastwerte der Text-/Hintergrundpaare ≥ 4,5:1 (im Kommentar dokumentiert)
- [x] 2.2 `src/index.html` anpassen (`lang="de"`, Titel „Inside Earth“), Starter-Template aus `app.html`/`app.css` entfernen, Ordner `core/`, `layout/`, `features/`, `shared/` anlegen; verifizieren: Build erfolgreich, kein Angular-Platzhalterinhalt mehr

## 3. Zweisprachigkeit (localization)

- [x] 3.1 Wörterbücher `de.ts` und `en.ts` anlegen, `en` typisiert gegen die Schlüssel von `de`; verifizieren: fehlender englischer Schlüssel erzeugt Compilerfehler
- [x] 3.2 `I18nService` mit `language`-Signal, `t()`, Persistenz in `localStorage` (fehlertolerant), Start auf Deutsch und Setzen von `document.documentElement.lang` umsetzen; verifizieren: Unit-Tests für Startsprache, Wechsel, Persistenz, blockierten Speicher und `lang`-Attribut
- [x] 3.3 `translate`-Pipe auf Basis des Services umsetzen; verifizieren: Unit-Test, dass die Ausgabe nach Sprachwechsel aktualisiert wird

## 4. App-Shell (app-shell)

- [x] 4.1 Routen anlegen: `''` → `/map`, `/map`, `/knowledge`, `/discover`, `/settings`, `/volcano/:id`, `**` – alle per `loadComponent`, mit Titelschlüsseln; verifizieren: Unit-Test der Routenkonfiguration und Build zeigt Lazy-Chunks
- [x] 4.2 Eigene `TitleStrategy` für „<Bereich> · Inside Earth“ in der aktuellen Sprache inkl. Aktualisierung bei Sprachwechsel; verifizieren: Unit-Tests für beide Sprachen
- [x] 4.3 Header-Komponente mit Titel-Link zur Karte; verifizieren: Unit-Test des Links
- [x] 4.4 Navigations-Komponente mit vier Einträgen, Inline-SVG-Symbolen (`aria-hidden`), `routerLinkActive` + `aria-current="page"`, Hervorhebung zusätzlich zur Farbe, Zielgröße ≥ 44 px, responsiv (unten < 768 px, im Header ab 768 px); verifizieren: Unit-Tests für Einträge, Reihenfolge, aktiven Zustand
- [x] 4.5 App-Layout mit Sprunglink „Zum Inhalt springen“, Landmarken (`header`, `nav`, `main`) und Fokussetzen auf `main` nach Navigation (nicht beim Erstladen); verifizieren: Unit-Tests für Sprunglink und Fokusverhalten
- [x] 4.6 Wiederverwendbare Platzhalterseite (Überschrift + „Dieser Bereich entsteht gerade.“) für Vulkanwissen, Entdecken & Spielen sowie Detail-Platzhalter mit Link „Zurück zur Weltkarte“; verifizieren: Unit-Tests der Seiten
- [x] 4.7 Seite „Seite nicht gefunden“ mit Link zur Weltkarte; verifizieren: Unit-Test

## 5. Einstellungen (user-settings)

- [x] 5.1 `SettingsService` mit `reduceMotion`-Signal (Standard aus `prefers-reduced-motion`, eigene Wahl gespeichert und vorrangig) und globaler Reduced-Motion-Klasse; verifizieren: Unit-Tests für Systemstandard, eigene Wahl, Persistenz
- [x] 5.2 Einstellungsseite mit Signal Forms: Sprachauswahl (Radio-Gruppe, Optionen in Eigensprache) und Schalter „Animationen abschalten“; verifizieren: Unit-Tests für Vorauswahl und Änderungen
- [x] 5.3 Abschnitte „Über Inside Earth“ (Vision, Leitsatz) und „Quellen“ (Natural Earth, MapLibre mit Lizenz und Links, externe Links mit Hinweis „öffnet in neuem Tab“); verifizieren: Unit-Test der Inhalte in beiden Sprachen

## 6. Weltkarte (world-map)

- [x] 6.1 Natural-Earth-Daten (Land, Ländergrenzen, 1:50m) beschaffen, vereinfachen/quantisieren und unter `public/data/` ablegen, Lizenzhinweis dokumentieren; verifizieren: Dateien im Build-Output, Größe < 1 MB gzip
- [x] 6.2 Reine Funktionen `buildMapStyle()` (Ozean, Land, Grenzen, keine Text-Layer) und `projectionFor(mode)` (Globus mit Zoom-Interpolation zu Mercator bzw. Mercator) mit zentralen Zoom-Konstanten; verifizieren: Unit-Tests
- [x] 6.3 `MapStateService` für Kartenmodus (Startwert abhängig von `reduceMotion`) und Willkommenstext-Status in der Sitzung; verifizieren: Unit-Tests
- [x] 6.4 `MapFactory`-Token und WebGL-Prüfung als austauschbare Abhängigkeiten, Standardimplementierung mit dynamischem `import('maplibre-gl')`; verifizieren: Unit-Test mit Fake-Map
- [x] 6.5 `WorldMapComponent`: Vollbild-Karte, zugänglicher Name, Fokusrahmen, NavigationControl (ohne Kompass) mit übersetzten Beschriftungen, AttributionControl, Tastatur-Handler, `data-projection`-Attribut für Tests, Aufräumen bei Zerstörung, Fehlerhinweis ohne WebGL/bei Ladefehler; verifizieren: Unit-Tests mit Fake-Map inkl. Fehlerfall
- [x] 6.6 Umschalter „3D-Globus | Flache Karte“ (Segment mit `aria-pressed`), wirkt per `setProjection` ohne Mittelpunktverlust, ohne Animation bei `reduceMotion`; Beschriftungen der Kartenbedienelemente folgen dem Sprachwechsel; verifizieren: Unit-Tests
- [x] 6.7 Schließbarer Willkommenstext (Overlay, das die Karte wenig verdeckt); verifizieren: Unit-Test, dass er nach Schließen in der Sitzung nicht erneut erscheint

## 7. End-to-End- und Abschlussprüfung

- [x] 7.1 E2E-Tests Shell: Weiterleitung `/` → `/map`, Navigation über alle Tabs, `aria-current`, Seitentitel, Sprunglink, Fokus nach Navigation, Platzhalter, „nicht gefunden“, Navigationsposition mobil/desktop; verifizieren: `npm run e2e` grün
- [x] 7.2 E2E-Tests Sprache und Einstellungen: Start auf Deutsch, Wechsel auf Englisch ohne Neuladen, `lang="en"`, Persistenz nach Reload, Animationen abschalten → Karte startet flach; verifizieren: `npm run e2e` grün
- [x] 7.3 E2E-Tests Weltkarte: Karte sichtbar, Globus als Standard, Umschalter wechselt Projektion und bleibt beim Tabwechsel erhalten, Zoom-Schaltflächen, Tastaturzoom, Willkommenstext schließen; verifizieren: `npm run e2e` grün
- [x] 7.4 axe-Prüfung (WCAG 2.1 A/AA) für alle Seiten aus der Spec in beiden Viewports; verifizieren: keine Verstöße
- [x] 7.5 Abschlussprüfung: `npm run lint` ohne Fehler, `npm test` mit ≥ 85 % Line-Coverage, `npm run build` ohne Budget-Fehler (Initial-Bundle ohne MapLibre); verifizieren: alle drei Befehle erfolgreich

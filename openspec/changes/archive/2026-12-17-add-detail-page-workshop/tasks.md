## 1. Eine Liste fertiger Detailseiten

- [x] 1.1 `core/volcanoes/detail-pages.ts` mit `DETAIL_PAGE_IDS` (zunächst nur `santorini`) und `hasDetailPage(id)` anlegen. Prüfung: Unit-Test für `hasDetailPage('santorini')` und `hasDetailPage('vesuvius')`.
- [x] 1.2 Feld `hasDetailPage` aus `Volcano`, `CuratedVolcano`, `FamousVolcano`, `volcanoes.ts`, `famous-volcanoes.ts` und `volcano-catalog.ts` entfernen. Marker, Vorschau-Karte und Cluster-Index auf `hasDetailPage(volcano.id)` umstellen. Prüfung: `ng build` ohne Fehler, Unit-Tests von Marker und Vorschau angepasst und grün.
- [x] 1.3 Unit-Test: Die Schlüssel von `DETAIL_CONTENT` entsprechen genau `DETAIL_PAGE_IDS`. Prüfung: Der Test schlägt fehl, wenn eine Kennung nur auf einer Seite steht.

## 2. Qualitätsprüfung

- [x] 2.1 `content/detail-content-check.ts` mit `detailContentProblems(content, volcano, today)` aus der bisherigen Testlogik herauslösen. Ergänzen: Prüfung je Sprache („Text ohne Englisch“ / „Text ohne Deutsch“), Kurzbeschreibung ≤ 160 Zeichen, Lizenz für übernommene Bilder und Kartendaten (Quellen mit Rolle), Pflichtquellen für Bild, Kartengrundlage und Vulkandaten, Daten nicht in der Zukunft. Prüfung: Unit-Tests mit absichtlich fehlerhaften Inhalten decken jede Meldung ab.
- [x] 2.2 `volcano-detail-content.spec.ts` prüft alle Einträge von `DETAIL_CONTENT` und nennt bei Fehlern Kennung und Mängel. Prüfung: Santorin besteht ohne Mangel.

## 3. Kartenausschnitte für jede Region

- [x] 3.1 Rechenlogik nach `scripts/lib/detail-map.mjs` (reine Funktionen) und Konfiguration nach `scripts/detail-maps.config.mjs` verschieben. `prepare-detail-maps.mjs` erzeugt alle Einträge oder mit `--only <id>` einen einzelnen. Unbekannte Kennungen brechen mit Meldung ab. Prüfung: `node scripts/prepare-detail-maps.mjs` erzeugt `content/santorini-map.ts` byte-gleich (`git diff` leer).
- [x] 3.2 `npm run test:scripts` (`node --test scripts/`) mit Tests für Clipping, Vereinfachen, Zähne, Bogen und die Meldung bei unbekannter Kennung. Prüfung: Befehl grün.

## 4. Querschnitt-Vorlagen

- [x] 4.1 `content/cross-section-templates.ts` mit `crossSectionFromTemplate(kind, options)` für `stratovolcano`, `shield`, `caldera`, `lava-dome`, `volcanic-field` und `submarine` anlegen. Jede Vorlage hat Teile mit Material und zweisprachige Standardtexte, mindestens Magmakammer und Schlot, plus den Hinweis „nicht maßstabsgetreu“. Optionen: `height`, `craterWidth`, `seaLevel`, `title`, `sides`, `extraParts`, `overrides`, `omit`. Prüfung: Unit-Tests je Vorlage (Pflichtteile, Texte DE/EN, Optionen wirken).
- [x] 4.2 Santorin auf die Caldera-Vorlage mit Kameni-Inseln als `extraParts` umstellen. Prüfung: Bildschirmfotos vorher und nachher (Smartphone, Desktop) zeigen alle Teile, Beschriftungen und Erklärungen. Die Unit-Tests des Querschnitts sind grün.
- [x] 4.3 Vorschau aller sechs Vorlagen als Bildschirmfoto im Scratchpad erzeugen und visuell prüfen. Prüfung: kein Überlappen von Beschriftungen, Stil wie Santorin.

## 5. Kopfbild-Skript

- [x] 5.1 `scripts/lib/commons-image.mjs` mit Lizenzprüfung (gemeinfrei, CC0, CC BY, CC BY-SA zugelassen, alles andere abgelehnt), Bereinigung des Urheberfelds und Erzeugung des Bildnachweises. Prüfung: `npm run test:scripts` mit Fällen für CC BY-NC (abgelehnt), CC BY-SA 4.0, PD und Urheber mit HTML.
- [x] 5.2 `scripts/prepare-detail-image.mjs <id> "File:…" [--focus x,y]`: Metadaten über die Commons-API holen, Bild laden, 3:2 zuschneiden, `header-800.webp` und `header-1600.webp` schreiben, `content/<id>-image.ts` mit Maßen, Bildnachweis und Quelleneintrag erzeugen. Prüfung: Probelauf mit einem freien Commons-Bild in einen Scratch-Ordner (Option `--out`). Beide Größen und die Datei entstehen, die Lizenz steht im Bildnachweis.

## 6. Redaktions-Agent und Konzept

- [x] 6.1 `.claude/agents/mr-brown.md` (englisch) mit Rolle, Werkzeugen, Paketablauf (höchstens acht Vulkane, nach Region), Belegpflicht, Übergabe an mr-blue und mr-white und Abbruchregel bei fehlenden Belegen. Prüfung: Die Datei hat gültiges Frontmatter und nennt alle Schritte aus `design.md` Entscheidung 6.
- [x] 6.2 `concepts/02-vulkan-detailseiten.md` um den Abschnitt „Wie neue Detailseiten entstehen“ ergänzen: Pakete nach Region, Vorrang der Startauswahl, wann eine Seite fertig ist, fachliche und rechtliche Prüfung. Ohne Technik und ohne Historie. Prüfung: Durchsicht.

## 7. Tests und Abschluss

- [x] 7.1 e2e anpassen: Marker-Hervorhebung und „Mehr erfahren“ über Santorin, beim Vesuv kein „Mehr erfahren“ und keine Hervorhebung. Die Tests, die bisher über den Vesuv zur Detailseite gingen, auf Santorin umstellen. Prüfung: `npx playwright test` grün.
- [x] 7.2 Gesamtprüfung: `npm test` (Zeilenabdeckung ≥ 85 %), `npm run test:scripts`, `npm run lint` ohne Fehler, `ng build` ohne Warnungen, axe ohne Verstöße. Prüfung: alle Befehle grün.

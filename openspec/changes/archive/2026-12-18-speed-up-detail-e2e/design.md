## Context

Siehe proposal.md, Abschnitt Why. Heute prüft ein datengetriebener Test in `e2e/volcano-detail.spec.ts` jede Seite aus `DETAIL_PAGE_IDS`. Er trägt den Tag `@layout` und läuft deshalb in allen drei Playwright-Projekten (Desktop, Tablet, Smartphone). Die Projekte Tablet und Smartphone führen nur Tests mit `@layout` aus. Playwright läuft mit zwei Workern, weil der Globus WebGL in Software rendert.

Was axe meldet, hängt vor allem vom Aufbau der Seite ab: Komponenten, Rollen, Beschriftungen, Farben. Die zwölf Seiten nutzen dieselben Komponenten und unterscheiden sich vor allem in Texten und im Querschnitt. Der Querschnitt kommt aus einer von drei genutzten Vorlagen (caldera, stratovolcano, volcanic-field) und kann Materialien wie Eis, Wasser und Meer enthalten. Waagrechtes Scrollen hängt dagegen auch vom Text ab, etwa von langen Namen, Beschriftungen oder Links.

## Goals / Non-Goals

**Goals:**
- Weniger und schnellere Läufe der Detailseiten-Prüfung, ohne eine Art von Fehler aus dem Blick zu verlieren.
- Die Suite wächst je neuer Seite höchstens um einen vollständigen Lauf auf dem Desktop und einen leichten auf dem Smartphone.

**Non-Goals:**
- Andere E2E-Tests umbauen, etwa die Weltkarte oder `a11y.spec.ts`.
- Den wackeligen Fokustest der Shell beheben; dafür gibt es eine eigene Sitzung.
- Worker-Zahl oder Zeitgrenzen in `playwright.config.ts` ändern.

## Decisions

### 1. Drei Stufen statt eines Tests für alle Größen
- **Desktop, jede Seite, vollständig:** wie heute. Der Test verliert den Tag `@layout` und läuft deshalb nur noch auf dem Desktop.
- **Smartphone, jede Seite, leicht:** Direktaufruf, Hauptüberschrift, keine Konsolenfehler, kein waagrechtes Scrollen, ohne axe. Er läuft nur im Projekt Smartphone, gesteuert über `testInfo.project.name` mit `test.skip`, oder über einen eigenen Tag, den nur dieses Projekt auswählt. Gewählt: `test.skip(testInfo.project.name !== 'mobile')` innerhalb eines `@layout`-Tests, weil das die Projektkonfiguration nicht ändert.
- **Tablet und Smartphone, Stichprobe, vollständig:** axe und kein waagrechtes Scrollen, nur auf den Seiten der Stichprobe, nur in den Projekten Tablet und Smartphone.

Verworfene Alternative: axe auf Tablet und Smartphone ganz streichen. Dann fiele ein Verstoß, der nur im schmalen Layout auftritt, etwa ein abgeschnittenes Bedienelement oder ein Kontrastproblem über dem mobilen Kopfbild, nicht mehr auf.

Verworfene Alternative: auch das Smartphone nur mit der Stichprobe prüfen, wie zuerst vorgeschlagen. Waagrechtes Scrollen hängt vom Inhalt jeder Seite ab, und die leichte Prüfung kostet nur ein bis zwei Sekunden je Seite.

### 2. Stichprobe als feste Liste im Test
`LAYOUT_SAMPLES = ['santorini', 'eyjafjallajokull', 'reykjanes']`, mit Kommentar, was jede Seite abdeckt:

| Seite | Vorlage | Materialien und Besonderheiten |
|---|---|---|
| Santorin | caldera | Meer im Kessel, Meeresspiegel |
| Eyjafjallajökull | stratovolcano | Eis, längster Name |
| Reykjanes | volcanic-field | gestrichelte Grenze ohne Pfeile, viele Teile |

Wasser als See (Laacher See, Grímsvötn) entspricht in Darstellung und Farbe dem Meer; Santorin deckt es ab. Ein Test prüft, dass jede Kennung der Stichprobe in `DETAIL_PAGE_IDS` steht.

Verworfene Alternative: die Stichprobe aus den Inhalten ableiten, je Vorlage die erste Seite. Der Querschnitt speichert seine Vorlage nicht. Das nachzurüsten wäre eine Änderung am Datenmodell nur für Tests.

### 3. Pflege der Stichprobe im Werkstatt-Ablauf
Nutzt eine neue Seite eine Vorlage oder ein Material, das die Stichprobe noch nicht enthält, nimmt mr-orange sie beim E2E-Schritt des Pakets in die Stichprobe auf. Diese Regel steht als Kommentar an der Liste und in der Agentenbeschreibung von mr-orange.

## Risks / Trade-offs

- **Ein axe-Verstoß nur im schmalen Layout einer Seite außerhalb der Stichprobe bleibt unentdeckt.** → Gering: Alle Seiten nutzen dieselben Komponenten und Farben. Der Desktop prüft jede Seite mit axe, das Smartphone prüft jede Seite auf waagrechtes Scrollen und Konsolenfehler.
- **Die Stichprobe veraltet, wenn neue Vorlagen dazukommen.** → Regel in Entscheidung 3; mr-pink achtet im Review darauf.
- **Weniger Läufe verdecken die Ursache der Zeitüberschreitungen nur.** → Die Ursache ist die Last bei zwei Workern mit Software-WebGL. Weniger axe-Läufe senken genau diese Last.

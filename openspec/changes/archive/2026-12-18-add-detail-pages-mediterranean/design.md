## Context

Die Werkstatt aus `add-detail-page-workshop` steht:
- Liste fertiger Seiten (`DETAIL_PAGE_IDS`)
- Qualitätsprüfung (`detailContentProblems`)
- Kartenkonfiguration (`scripts/detail-maps.config.mjs`)
- Querschnitt-Vorlagen (`crossSectionFromTemplate`) mit Meer für alle Typen und Tippfehlerprüfung
- Kopfbild-Skript (`scripts/prepare-detail-image.mjs`)
- Redaktions-Agent `mr-brown`

Santorin ist die Referenz für Ton, Länge und Tiefe.

Die vier Vulkane liegen in den Vulkandaten:
- `vesuvius`, `etna`, `stromboli` gehören zur Startauswahl (`volcanoes.ts`, mit Kurzbeschreibung).
- `campi-flegrei` gehört zu den 50 bekanntesten Vulkanen (`famous-volcanoes.ts`, ohne Kurzbeschreibung).

Die Detailseite findet alle vier über `TOP_VOLCANOES`.

## Goals / Non-Goals

**Goals:**
- Vier Seiten in derselben Qualität wie Santorin, die alle Prüfungen bestehen.
- Der Ablauf Entwurf → Fachprüfung → Rechteprüfung → Tests wird einmal vollständig durchlaufen. Erfahrungen fließen in `mr-brown.md` zurück, wenn sich etwas als unklar erweist.

**Non-Goals:**
- Keine neuen Werkzeuge und keine neuen Abschnitte der Detailseite. Kleine Lücken der Werkstatt, die erst beim Schreiben der vier Seiten sichtbar wurden, schließt dieser Change (Entscheidung 7). Größere Lücken werden als eigener Change vorgeschlagen.
- Keine Vulkane außerhalb von Startauswahl und Top 50, zum Beispiel Vulcano, Ischia oder Pantelleria.
- Keine Wissensartikel. Wissens-Brücken bleiben ohne Link, bis es die Artikel gibt.

## Decisions

### 1. Paket Süditalien mit vier Vulkanen
Vesuv, Campi Flegrei, Ätna und Stromboli bilden ein Paket.
- Sie teilen Region, Plattensituation und Überwachungsstelle (INGV mit dem Osservatorio Vesuviano und dem Osservatorio Etneo).
- Campi Flegrei kommt dazu, obwohl die Caldera nicht zur Startauswahl gehört. Sie liegt neben dem Vesuv, ist wegen der aktuellen Bodenhebung sehr gefragt und zählt zu den 50 bekanntesten Vulkanen.
- Mit vier Seiten bleibt das Paket unter der Obergrenze von acht.

### 2. Eine Karte je Vulkan, gleiche Region
Jeder Vulkan bekommt einen eigenen Eintrag in `detail-maps.config.mjs`, weil die Hauptvulkan-Prüfung je Seite den eigenen Vulkan verlangt.
- **Ausschnitt:** Vesuv und Campi Flegrei teilen den Ausschnitt Golf von Neapel bis Kalabrien, Ätna und Stromboli den Ausschnitt Tyrrhenisches Meer bis Sizilien.
- **Nachbarvulkane:** im Ausschnitt, aus den Vulkandaten, zum Beispiel Ischia, Vulcano, Lipari, Panarea.
- **Subduktionszone:** nur, wenn PB2002 im Ausschnitt eine passende Grenze hat und mr-blue die Darstellung bestätigt. Sonst entfällt sie, und der Text erklärt die Situation (Entscheidung von mr-brown, geprüft von mr-blue).

### 3. Querschnitte aus Vorlagen mit Besonderheit
| Vulkan | Vorlage | Anpassung |
|---|---|---|
| Vesuv | `stratovolcano` | `extraParts`: Monte Somma (Rest des älteren Vulkans) |
| Campi Flegrei | `caldera` | `seaLevel`, weil der Golf von Pozzuoli in der Caldera liegt; Solfatara als Teil |
| Ätna | `stratovolcano` | flankenbetonte Form (`height`, `craterWidth`); Valle del Bove als Teil |
| Stromboli | `stratovolcano` | `seaLevel` als Inselvulkan; Sciara del Fuoco als Teil |

Formen der zusätzlichen Teile sind eigene Pfade im viewBox 960 × 440. Ihre Sichtprüfung erfolgt per Bildschirmfoto.

### 4. Kopfbilder von Wikimedia Commons
Je Vulkan ein Foto, das den Vulkan selbst zeigt, mindestens 1600 px breit nach dem 3:2-Zuschnitt. Nur freie Lizenzen, das Skript lehnt alles andere ab. mr-white prüft jeden Bildnachweis.

### 5. Beispiele in den Specs
- Fuji ersetzt den Vesuv als Vulkan der Startauswahl ohne Seite. Er liegt weit weg und kommt nicht im nächsten Paket.
- Ararat ersetzt Campi Flegrei als bekannten Vulkan ohne Seite.
- e2e-Tests ziehen mit.

### 6. Ablauf mit den Agenten
1. **mr-brown** schreibt alle vier Seiten. Er erzeugt Karten und Bilder mit den Skripten und meldet fehlende Belege.
2. **mr-blue** prüft alle Faktenaussagen und die Darstellung in Karte und Querschnitt.
3. **mr-white** prüft Bild- und Datenrechte.
4. Befunde „falsch“, „widersprüchlich“ oder „kritisch“ werden behoben und erneut geprüft.
5. Danach folgen Tests, mr-orange (e2e) und mr-pink (Review), wie üblich.

### 7. Werkstatt-Erweiterungen
Beim Schreiben der vier Seiten zeigten sich kleine Lücken der Werkstatt. Sie werden hier geschlossen, statt in einem eigenen Change, weil die Seiten ohne sie nicht korrekt wären:
- **Lizenz als Link:** Eine Quelle kann einen Link zum Lizenztext haben. Bei CC-Lizenzen erzeugt das Kopfbild-Skript ihn automatisch. Die Namensnennung nach CC verlangt den Hinweis auf die Lizenz.
- **Hinweis auf den Zuschnitt:** Bei CC BY und CC BY-SA nennen Bildnachweis und Quelle, dass das Bild zugeschnitten wurde. Bei CC BY-SA steht dazu, dass die Bearbeitung unter derselben Lizenz steht.
- **Obere Platte als Punkt:** Bei gekrümmten Subduktionszonen wie vor Kalabrien reicht „Nord“ oder „Süd“ nicht. Ein Punkt auf der oberen Platte legt fest, wohin die Zacken zeigen. Fehlt jede Richtungsangabe, bricht das Erzeugen der Karte ab.
- **Nur Bildnachweis erneuern:** Das Kopfbild-Skript kann den Bildnachweis neu schreiben, ohne das Bild erneut zu laden (`--meta-only`), etwa nach einer Änderung der Lizenztexte.
- **Beschriftung des Meeresspiegels:** Sie steht über der ersten Wasserfläche, damit sie nicht auf Gestein liegt, zum Beispiel bei einer Caldera mit Meer nur auf einer Seite.

## Risks / Trade-offs

- **Umstrittene Geologie** (Ursache des Ätna, Tiefe der Magmakammern, Prognosen für Campi Flegrei). → Der Text benennt offene Fragen. mr-blue prüft gegen aktuelle Literatur. Es gibt keine Prognosen über künftige Ausbrüche, nur den Verweis auf die Überwachungsstellen.
- **„Heute“ veraltet schnell** (Campi Flegrei, Ätna, Stromboli sind sehr aktiv). → Ein Stand-Datum ist Pflicht, und der Hinweis auf aktuelle Warnungen der Behörden bleibt. Die Inhaltsprüfung lehnt künftige Daten ab.
- **PB2002 bildet die Situation in Süditalien grob ab.** → Die Kartenaussage beschränkt sich auf das, was die Daten tragen. Der Text erklärt den Rest.
- **Passendes freies Foto fehlt.** → mr-brown meldet das. Die Seite erscheint erst mit Bild, notfalls mit einem gemeinfreien Satellitenbild (NASA), wie bei Santorin.
- **Umfang je Seite.** Vier Seiten auf Santorin-Niveau bedeuten viel Text in zwei Sprachen. → Die Prüfungen laufen gesammelt je Paket, statt je Seite.

## MODIFIED Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`), Stromboli (`/volcano/stromboli`), Hekla (`/volcano/hekla`), Eyjafjallajökull (`/volcano/eyjafjallajokull`), Teide (`/volcano/teide`), Laacher See (`/volcano/laacher-see`), Grímsvötn (`/volcano/grimsvotn`), Reykjanes (`/volcano/reykjanes`), La Palma (`/volcano/la-palma`), Mount St. Helens (`/volcano/mount-st-helens`), Mount Rainier (`/volcano/rainier`), Yellowstone (`/volcano/yellowstone`), Popocatépetl (`/volcano/popocatepetl`), Mauna Loa (`/volcano/mauna-loa`), Kīlauea (`/volcano/kilauea`), Novarupta (`/volcano/novarupta`), Krakatau (`/volcano/krakatau`), Merapi (`/volcano/merapi`), Tambora (`/volcano/tambora`), Pinatubo (`/volcano/pinatubo`), Mayon (`/volcano/mayon`), Taal (`/volcano/taal`), Agung (`/volcano/agung`), Cotopaxi (`/volcano/cotopaxi`), Chimborazo (`/volcano/chimborazo`), Nevado del Ruiz (`/volcano/ruiz-nevado-del`), Ojos del Salado (`/volcano/ojos-del-salado`), Villarrica (`/volcano/villarrica`), Fuego (`/volcano/fuego`) und Arenal (`/volcano/arenal`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite

## ADDED Requirements

### Requirement: Detailseiten Anden und Mittelamerika
Cotopaxi, Chimborazo, Nevado del Ruiz, Ojos del Salado, Villarrica, Fuego und Arenal SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Cotopaxi, Chimborazo, Nevado del Ruiz, Ojos del Salado und Villarrica das Abtauchen der Nazca-Platte unter den Westrand Südamerikas, bei Fuego und Arenal das Abtauchen der Cocos-Platte vor der Pazifikküste Mittelamerikas. Zeigt die Mini-Karte eine Plattengrenze ohne Zacken über Land, SHALL die Bildunterschrift sagen, dass das Plattenmodell dort stark vereinfacht. Wo die Zahlen der Quellen weit auseinandergehen, etwa bei den Todesopfern von Armero 1985 und des Fuego 2018 oder bei der Höhe des Ojos del Salado, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen, statt eine Zahl als gesichert darzustellen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen. Die Bedeutung der Vulkane für die Menschen vor Ort, etwa für die Mapuche am Villarrica, SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Ecuador mit zwei Vulkanen
- **WHEN** der Nutzer `/volcano/cotopaxi` oder `/volcano/chimborazo` öffnet
- **THEN** zeigt die Mini-Karte die Anden Ecuadors mit Cotopaxi und Chimborazo und die Subduktionszone vor der Küste mit Zacken zum Festland hin, und der Querschnitt zeigt den Gletscher am Gipfel als Teil aus Eis

#### Scenario: Cotopaxi und seine Schlammströme
- **WHEN** der Nutzer `/volcano/cotopaxi` öffnet
- **THEN** zeigt der Querschnitt die Ablagerungen von Schlammströmen als eigenen Teil, und der Abschnitt „Heute“ verweist mit Stand-Datum auf die zuständige Überwachungsstelle in Ecuador

#### Scenario: Chimborazo mit Kurzbeschreibung
- **WHEN** der Nutzer `/volcano/chimborazo` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, und die Seite erklärt, dass sein Gipfel der vom Erdmittelpunkt am weitesten entfernte Punkt der Erdoberfläche ist

#### Scenario: Armero 1985
- **WHEN** der Nutzer `/volcano/ruiz-nevado-del` öffnet
- **THEN** lautet die Hauptüberschrift „Nevado del Ruiz“, der Querschnitt zeigt den Gletscher als Teil aus Eis, und die Ausbruchsgeschichte nennt den Ausbruch vom November 1985 und den Schlammstrom, der Armero begrub

#### Scenario: Höchster Vulkan außerhalb der Vulkandaten-Kennung
- **WHEN** der Nutzer `/volcano/ojos-del-salado` öffnet
- **THEN** zeigt die Mini-Karte Ojos del Salado an seiner Lage als Hauptvulkan, auch wenn er in den Vulkandaten unter anderer Kennung steht, und der Text nennt ihn den höchsten Vulkan der Erde mit Herkunft der Höhenangabe

#### Scenario: Villarrica mit Lavasee
- **WHEN** der Nutzer `/volcano/villarrica` öffnet
- **THEN** zeigt der Querschnitt den Lavasee im Gipfelkrater und den Gletscher als eigene Teile, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Fuego 2018
- **WHEN** der Nutzer `/volcano/fuego` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone vor der Pazifikküste mit Zacken zum Festland hin und Acatenango und Agua als Nachbarn, und die Ausbruchsgeschichte nennt die Glutlawinen vom Juni 2018

#### Scenario: Arenal 1968 bis 2010
- **WHEN** der Nutzer `/volcano/arenal` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, und die Ausbruchsgeschichte nennt den Beginn der Ausbruchsphase 1968 und ihr Ende 2010

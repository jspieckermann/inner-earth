## MODIFIED Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`), Stromboli (`/volcano/stromboli`), Hekla (`/volcano/hekla`), Eyjafjallajökull (`/volcano/eyjafjallajokull`), Teide (`/volcano/teide`), Laacher See (`/volcano/laacher-see`), Grímsvötn (`/volcano/grimsvotn`), Reykjanes (`/volcano/reykjanes`), La Palma (`/volcano/la-palma`), Mount St. Helens (`/volcano/mount-st-helens`), Mount Rainier (`/volcano/rainier`), Yellowstone (`/volcano/yellowstone`), Popocatépetl (`/volcano/popocatepetl`), Mauna Loa (`/volcano/mauna-loa`), Kīlauea (`/volcano/kilauea`) und Novarupta (`/volcano/novarupta`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite

## ADDED Requirements

### Requirement: Detailseiten Nordamerika und Hawaii
Mount St. Helens, Mount Rainier, Yellowstone, Popocatépetl, Mauna Loa, Kīlauea und Novarupta SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Mount St. Helens und Mount Rainier das Abtauchen der Juan-de-Fuca-Platte, bei Popocatépetl das Abtauchen der Cocos-Platte, bei Novarupta das Abtauchen der Pazifischen Platte vor Alaska, bei Mauna Loa, Kīlauea und Yellowstone die Lage über einem Hotspot mitten in einer Platte. Wo die Wissenschaft uneins ist, etwa bei der Frage, wie tief der Ursprung des Yellowstone-Hotspots liegt, SHALL der Text das offen sagen, statt eine Erklärung als gesichert darzustellen. Aussagen über künftige Ausbrüche, etwa einen „überfälligen“ Ausbruch von Yellowstone, SHALL der Text nicht als Prognose machen. Er SHALL stattdessen auf die zuständige Überwachungsstelle verweisen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Mount St. Helens 1980
- **WHEN** der Nutzer `/volcano/mount-st-helens` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Mount St. Helens“, der Querschnitt zeigt den nach Norden offenen Krater und den Lavadom darin als eigene Teile, und die Ausbruchsgeschichte nennt den Ausbruch vom 18. Mai 1980

#### Scenario: Kaskaden mit Subduktionszone
- **WHEN** der Nutzer `/volcano/rainier` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone vor der Küste mit Zacken nach Osten und Mount St. Helens als Nachbarn, der Querschnitt zeigt Gletscher als Teil aus Eis, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Yellowstone über dem Hotspot
- **WHEN** der Nutzer `/volcano/yellowstone` öffnet
- **THEN** zeigt die Mini-Karte Yellowstone an seiner Lage aus der Startauswahl und den Hotspot mit seiner Spur entlang der Snake River Plain, und der Querschnitt beruht auf der Caldera-Vorlage, zeigt keinen Meeresspiegel und zeigt das System aus heißem Wasser unter den Geysiren als eigenen Teil

#### Scenario: Popocatépetl bei Mexiko-Stadt
- **WHEN** der Nutzer `/volcano/popocatepetl` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone der Cocos-Platte und Iztaccíhuatl als Nachbarn, und der Abschnitt „Heute“ nennt die Nähe zu Mexiko-Stadt mit Stand-Datum

#### Scenario: Hawaii über dem Hotspot
- **WHEN** der Nutzer `/volcano/mauna-loa` oder `/volcano/kilauea` öffnet
- **THEN** zeigt die Mini-Karte die Inseln Hawaiis, den Hotspot unter der Südostküste der Insel Hawaiʻi und den Pfeil der Plattenbewegung nach Nordwesten, und der Querschnitt beruht auf der Schildvulkan-Vorlage und zeigt Meer und Meeresspiegel

#### Scenario: Kīlauea mit Halemaʻumaʻu
- **WHEN** der Nutzer `/volcano/kilauea` öffnet
- **THEN** zeigt der Querschnitt den Krater Halemaʻumaʻu als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 2018

#### Scenario: Novarupta 1912
- **WHEN** der Nutzer `/volcano/novarupta` öffnet
- **THEN** beruht der Querschnitt auf der Lavadom-Vorlage und zeigt die Ablagerungen im Valley of Ten Thousand Smokes als eigenen Teil, die Ausbruchsgeschichte nennt den Ausbruch von 1912 und den Einsturz des Katmai, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/kilauea` öffnet
- **THEN** lautet die Hauptüberschrift „Kīlauea“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

## MODIFIED Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`), Stromboli (`/volcano/stromboli`), Hekla (`/volcano/hekla`), Eyjafjallajökull (`/volcano/eyjafjallajokull`), Teide (`/volcano/teide`), Laacher See (`/volcano/laacher-see`), Grímsvötn (`/volcano/grimsvotn`), Reykjanes (`/volcano/reykjanes`), La Palma (`/volcano/la-palma`), Mount St. Helens (`/volcano/mount-st-helens`), Mount Rainier (`/volcano/rainier`), Yellowstone (`/volcano/yellowstone`), Popocatépetl (`/volcano/popocatepetl`), Mauna Loa (`/volcano/mauna-loa`), Kīlauea (`/volcano/kilauea`), Novarupta (`/volcano/novarupta`), Krakatau (`/volcano/krakatau`), Merapi (`/volcano/merapi`), Tambora (`/volcano/tambora`), Pinatubo (`/volcano/pinatubo`), Mayon (`/volcano/mayon`), Taal (`/volcano/taal`), Agung (`/volcano/agung`), Cotopaxi (`/volcano/cotopaxi`), Chimborazo (`/volcano/chimborazo`), Nevado del Ruiz (`/volcano/ruiz-nevado-del`), Ojos del Salado (`/volcano/ojos-del-salado`), Villarrica (`/volcano/villarrica`), Fuego (`/volcano/fuego`) Arenal (`/volcano/arenal`), Kilimandscharo (`/volcano/kilimanjaro`), Nyiragongo (`/volcano/nyiragongo`), Erta Ale (`/volcano/erta-ale`), Kamerunberg (`/volcano/cameroon`) und Piton de la Fournaise (`/volcano/fournaise-piton-de-la`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite


## ADDED Requirements

### Requirement: Detailseiten Afrika
Kilimandscharo, Nyiragongo, Erta Ale, Kamerunberg und Piton de la Fournaise SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Nyiragongo und Kilimandscharo das Auseinanderbrechen Ostafrikas im Ostafrikanischen Graben, bei Erta Ale das Auseinanderdriften von Afrika und Arabien in der Afar-Senke, beim Kamerunberg die Kamerun-Linie fern jeder Plattengrenze und bei Piton de la Fournaise den Hotspot unter La Réunion. Wo die Ursache in der Fachwelt umstritten ist, etwa bei der Kamerun-Linie, SHALL der Text die Deutungen nennen, statt eine als gesichert darzustellen. Zeigt die Mini-Karte keine Plattengrenze, obwohl der Text von einem Graben spricht, SHALL die Bildunterschrift sagen, dass das Plattenmodell diesen Teil des Grabens nicht als Plattengrenze führt. Wo die Zahlen der Quellen weit auseinandergehen, etwa bei den Todesopfern am Nyiragongo 1977, 2002 und 2021, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen oder, wo es keine ständige gibt, die zuständige Stelle nennen und das sagen. Die Bedeutung der Vulkane für die Menschen vor Ort SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen, soweit die Vulkandaten welche führen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Kilimandscharo mit Gletschern
- **WHEN** der Nutzer `/volcano/kilimanjaro` öffnet
- **THEN** lautet die Hauptüberschrift „Kilimandscharo“, der Querschnitt zeigt die Gletscher am Gipfel als Teil aus Eis, und die Mini-Karte zeigt ihn mit Meru als Nachbarn

#### Scenario: Nyiragongo bei Goma
- **WHEN** der Nutzer `/volcano/nyiragongo` öffnet
- **THEN** zeigt der Querschnitt den Lavasee im Krater als eigenen Teil, die Mini-Karte zeigt die Plattengrenze im Graben mit Pfeilen, die von ihr weg zeigen, und Nyamulagira als Nachbarn, und die Ausbruchsgeschichte nennt die Lavaströme von 2002 und 2021 in Richtung Goma

#### Scenario: Erta Ale in der Afar-Senke
- **WHEN** der Nutzer `/volcano/erta-ale` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, der Querschnitt beruht auf der Vorlage für Schildvulkane und zeigt den Lavasee als eigenen Teil, und die Mini-Karte zeigt die Plattengrenze, an der Afrika und Arabien auseinanderdriften, mit Pfeilen, die von ihr weg zeigen

#### Scenario: Kamerunberg ohne Plattengrenze
- **WHEN** der Nutzer `/volcano/cameroon` öffnet
- **THEN** lautet die Hauptüberschrift „Kamerunberg“, der Kopfbereich zeigt eine Kurzbeschreibung, die Mini-Karte zeigt keine Plattengrenze, und die Ausbruchsgeschichte nennt die Ausbrüche von 1999 und 2000

#### Scenario: Piton de la Fournaise über dem Hotspot
- **WHEN** der Nutzer `/volcano/fournaise-piton-de-la` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, die Mini-Karte zeigt den Hotspot unter La Réunion mit Mauritius als älterem Teil seiner Spur, und der Querschnitt zeigt das Meer und die Caldera Enclos Fouqué als eigenen Teil

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/cameroon` öffnet
- **THEN** lautet die Hauptüberschrift „Mount Cameroon“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

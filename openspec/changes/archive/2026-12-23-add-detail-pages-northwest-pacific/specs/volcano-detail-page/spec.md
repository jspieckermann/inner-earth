## MODIFIED Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`), Stromboli (`/volcano/stromboli`), Hekla (`/volcano/hekla`), Eyjafjallajökull (`/volcano/eyjafjallajokull`), Teide (`/volcano/teide`), Laacher See (`/volcano/laacher-see`), Grímsvötn (`/volcano/grimsvotn`), Reykjanes (`/volcano/reykjanes`), La Palma (`/volcano/la-palma`), Mount St. Helens (`/volcano/mount-st-helens`), Mount Rainier (`/volcano/rainier`), Yellowstone (`/volcano/yellowstone`), Popocatépetl (`/volcano/popocatepetl`), Mauna Loa (`/volcano/mauna-loa`), Kīlauea (`/volcano/kilauea`), Novarupta (`/volcano/novarupta`), Krakatau (`/volcano/krakatau`), Merapi (`/volcano/merapi`), Tambora (`/volcano/tambora`), Pinatubo (`/volcano/pinatubo`), Mayon (`/volcano/mayon`), Taal (`/volcano/taal`), Agung (`/volcano/agung`), Cotopaxi (`/volcano/cotopaxi`), Chimborazo (`/volcano/chimborazo`), Nevado del Ruiz (`/volcano/ruiz-nevado-del`), Ojos del Salado (`/volcano/ojos-del-salado`), Villarrica (`/volcano/villarrica`), Fuego (`/volcano/fuego`) Arenal (`/volcano/arenal`), Kilimandscharo (`/volcano/kilimanjaro`), Nyiragongo (`/volcano/nyiragongo`), Erta Ale (`/volcano/erta-ale`), Kamerunberg (`/volcano/cameroon`) Piton de la Fournaise (`/volcano/fournaise-piton-de-la`), Fuji (`/volcano/fuji`), Sakurajima (`/volcano/aira`) und Kljutschewskaja Sopka (`/volcano/klyuchevskoy`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite

## ADDED Requirements

### Requirement: Detailseiten Nordwestpazifik
Fuji, Sakurajima und Kljutschewskaja Sopka SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: beim Fuji die Lage dort, wo drei Platten zusammentreffen, bei Sakurajima das Abtauchen der Philippinischen Platte vor Kyushu und die Caldera von Aira, bei der Kljutschewskaja Sopka das Abtauchen der Pazifischen Platte vor Kamtschatka am Nordende des Grabens. Die Seite zu Sakurajima SHALL erklären, dass Sakurajima der aktive Vulkan in der Aira-Caldera ist. Zeigt die Mini-Karte eine Plattengrenze ohne Zacken über Land oder eine Grenze, die nicht der abtauchenden Platte entspricht, SHALL die Bildunterschrift sagen, dass das Plattenmodell dort vereinfacht. Wo die Zahlen der Quellen weit auseinandergehen, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen. Die Bedeutung der Vulkane für die Menschen vor Ort, etwa des Fuji als Kulturerbe, SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Fuji an drei Platten
- **WHEN** der Nutzer `/volcano/fuji` öffnet
- **THEN** lautet die Hauptüberschrift „Fuji“, die Mini-Karte zeigt die Gräben südlich des Fuji mit Zacken zum Festland und Hakone als Nachbarn, und der Querschnitt zeigt den Hōei-Krater von 1707 als eigenen Teil

#### Scenario: Sakurajima in der Aira-Caldera
- **WHEN** der Nutzer `/volcano/aira` öffnet
- **THEN** lautet die Hauptüberschrift „Sakurajima“, der Kopfbereich zeigt eine Kurzbeschreibung, der Querschnitt beruht auf der Vorlage für Calderen und zeigt das Meer in der Caldera und den Kegel von Sakurajima als eigene Teile, und die Ausbruchsgeschichte nennt den Ausbruch von 1914, der die Insel mit dem Festland verband

#### Scenario: Kljutschewskaja Sopka mit Nachbarn
- **WHEN** der Nutzer `/volcano/klyuchevskoy` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone vor Kamtschatka mit Zacken zum Festland und Besymjanny und Tolbatschik als Nachbarn, und der Querschnitt zeigt Nebenkrater an der Flanke als eigenen Teil

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/klyuchevskoy` öffnet
- **THEN** lautet die Hauptüberschrift „Klyuchevskoy“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

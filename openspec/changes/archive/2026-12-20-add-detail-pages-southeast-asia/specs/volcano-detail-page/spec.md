## MODIFIED Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`), Stromboli (`/volcano/stromboli`), Hekla (`/volcano/hekla`), Eyjafjallajökull (`/volcano/eyjafjallajokull`), Teide (`/volcano/teide`), Laacher See (`/volcano/laacher-see`), Grímsvötn (`/volcano/grimsvotn`), Reykjanes (`/volcano/reykjanes`), La Palma (`/volcano/la-palma`), Mount St. Helens (`/volcano/mount-st-helens`), Mount Rainier (`/volcano/rainier`), Yellowstone (`/volcano/yellowstone`), Popocatépetl (`/volcano/popocatepetl`), Mauna Loa (`/volcano/mauna-loa`), Kīlauea (`/volcano/kilauea`), Novarupta (`/volcano/novarupta`), Krakatau (`/volcano/krakatau`), Merapi (`/volcano/merapi`), Tambora (`/volcano/tambora`), Pinatubo (`/volcano/pinatubo`), Mayon (`/volcano/mayon`), Taal (`/volcano/taal`) und Agung (`/volcano/agung`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite

## ADDED Requirements

### Requirement: Detailseiten Südostasien
Krakatau, Merapi, Tambora, Pinatubo, Mayon, Taal und Agung SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Krakatau, Merapi, Tambora und Agung das Abtauchen der Australischen Platte unter die Sunda-Platte am Sundagraben, bei Pinatubo und Taal das Abtauchen am Manilagraben westlich von Luzon, bei Mayon das Abtauchen der Philippinischen Platte am Philippinengraben östlich davon. Wo die Zahlen der Quellen weit auseinandergehen, etwa bei den Todesopfern von Tambora 1815 und Krakatau 1883, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen, statt eine Zahl als gesichert darzustellen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen. Die Bedeutung der Vulkane für die Menschen vor Ort, etwa als heiliger Berg, SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Krakatau 1883
- **WHEN** der Nutzer `/volcano/krakatau` öffnet
- **THEN** zeigt die Mini-Karte die Sundastraße zwischen Sumatra und Java mit der Subduktionszone im Süden, Zacken nach Norden, der Querschnitt beruht auf der Caldera-Vorlage mit Meer und zeigt Anak Krakatau als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 1883 und den Flankenabbruch von Anak Krakatau 2018

#### Scenario: Merapi mit Lavadom
- **WHEN** der Nutzer `/volcano/merapi` öffnet
- **THEN** zeigt der Querschnitt den Lavadom am Gipfel und die Ablagerungen von Glutlawinen als eigene Teile, und der Abschnitt „Heute“ verweist mit Stand-Datum auf die zuständige indonesische Überwachungsstelle

#### Scenario: Tambora 1815
- **WHEN** der Nutzer `/volcano/tambora` öffnet
- **THEN** zeigt der Querschnitt die Gipfelcaldera von 1815 als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 1815 und das „Jahr ohne Sommer“ 1816

#### Scenario: Luzon zwischen zwei Gräben
- **WHEN** der Nutzer `/volcano/pinatubo`, `/volcano/taal` oder `/volcano/mayon` öffnet
- **THEN** zeigt die Mini-Karte Luzon mit dem Manilagraben im Westen und dem Philippinengraben im Osten, beide mit Zacken zur Insel hin, und die anderen beiden Vulkane als Nachbarn

#### Scenario: Pinatubo 1991
- **WHEN** der Nutzer `/volcano/pinatubo` öffnet
- **THEN** zeigt der Querschnitt den Kratersee in der Caldera von 1991 als Teil aus Wasser, und die Ausbruchsgeschichte nennt den Ausbruch vom Juni 1991

#### Scenario: Taal mit See
- **WHEN** der Nutzer `/volcano/taal` öffnet
- **THEN** zeigt der Querschnitt den Taalsee in der Caldera mit der Beschriftung „Seespiegel“ statt „Meeresspiegel“ und die Vulkaninsel im See als eigenen Teil, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Mayon und Agung mit Kurzbeschreibung
- **WHEN** der Nutzer `/volcano/mayon` oder `/volcano/agung` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, und die Ausbruchsgeschichte nennt bei Agung den Ausbruch von 1963

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/krakatau` öffnet
- **THEN** lautet die Hauptüberschrift „Krakatoa“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

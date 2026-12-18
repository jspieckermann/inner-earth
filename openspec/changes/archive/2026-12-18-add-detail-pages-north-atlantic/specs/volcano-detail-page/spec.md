## MODIFIED Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`), Stromboli (`/volcano/stromboli`), Hekla (`/volcano/hekla`), Eyjafjallajökull (`/volcano/eyjafjallajokull`), Teide (`/volcano/teide`), Laacher See (`/volcano/laacher-see`), Grímsvötn (`/volcano/grimsvotn`), Reykjanes (`/volcano/reykjanes`) und La Palma (`/volcano/la-palma`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite

## ADDED Requirements

### Requirement: Detailseiten Nordatlantik und Mitteleuropa
Hekla, Eyjafjallajökull, Teide, Laacher See, Grímsvötn, Reykjanes und La Palma SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Hekla, Eyjafjallajökull, Grímsvötn und Reykjanes das Auseinanderdriften zweier Platten auf Island, bei Teide, La Palma und Laacher See die Lage mitten in einer Platte. Wo die Wissenschaft uneins ist, etwa bei der Frage nach einem Hotspot unter den Kanaren oder der Eifel, SHALL der Text das offen sagen, statt eine Erklärung als gesichert darzustellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Hekla auf dem Rücken
- **WHEN** der Nutzer `/volcano/hekla` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Hekla“, und die Mini-Karte zeigt die Plattengrenze durch Island mit Pfeilen, die auseinanderweisen

#### Scenario: Eyjafjallajökull unter dem Gletscher
- **WHEN** der Nutzer `/volcano/eyjafjallajokull` öffnet
- **THEN** zeigt der Querschnitt den Gletscher als eigenen Teil aus Eis, und die Ausbruchsgeschichte nennt den Ausbruch von 2010 und seine Folgen für den Flugverkehr

#### Scenario: Teide in der Caldera
- **WHEN** der Nutzer `/volcano/teide` öffnet
- **THEN** zeigt der Querschnitt Meer und Meeresspiegel, und die Caldera Las Cañadas ist ein eigener Teil

#### Scenario: Laacher See mit See
- **WHEN** der Nutzer `/volcano/laacher-see` öffnet
- **THEN** beruht der Querschnitt auf der Caldera-Vorlage, zeigt den See als eigenen Teil und keinen Meeresspiegel, und die Mini-Karte zeigt den Laacher See an seiner Lage in der Eifel

#### Scenario: Grímsvötn unter dem Vatnajökull
- **WHEN** der Nutzer `/volcano/grimsvotn` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Grímsvötn“, der Querschnitt beruht auf der Caldera-Vorlage und zeigt das Eis des Vatnajökull und den See darunter als eigene Teile, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Reykjanes bei Grindavík
- **WHEN** der Nutzer `/volcano/reykjanes` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Reykjanes“, die Mini-Karte zeigt die Plattengrenze über die Halbinsel, und die Ausbruchsgeschichte nennt die Ausbrüche bei Grindavík seit 2023

#### Scenario: La Palma 2021
- **WHEN** der Nutzer `/volcano/la-palma` öffnet
- **THEN** zeigt der Querschnitt Meer und Meeresspiegel und den Kegel von 2021 als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 2021

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/teide` öffnet
- **THEN** lautet die Hauptüberschrift „Teide“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

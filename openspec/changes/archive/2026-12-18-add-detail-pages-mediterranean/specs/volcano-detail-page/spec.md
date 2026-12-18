## MODIFIED Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`) und Stromboli (`/volcano/stromboli`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite

### Requirement: Quellen
Der Abschnitt „Quellen“ SHALL die Herkunft der Fakten und aller Bilder der Seite nennen: Titel, Herausgeber bzw. Urheber und, wo vorhanden, Link und Lizenz. Gibt es zur Lizenz einen Lizenztext im Netz, SHALL die Lizenz darauf verlinken. Er SHALL das Datum „zuletzt geprüft“ (englisch: „Last checked“) im Datumsformat der aktuellen Sprache nennen. Links zu externen Seiten SHALL als extern erkennbar sein und sich in einem neuen Tab öffnen. Die Liste der Quellen SHALL sich auf- und zuklappen lassen, per Zeiger, Touch und Tastatur, und beim Öffnen der Seite zugeklappt sein. Die Überschrift „Quellen“ SHALL auch im zugeklappten Zustand sichtbar sein.

#### Scenario: Quellen zugeklappt
- **WHEN** der Nutzer die Detailseite von Santorin öffnet
- **THEN** ist die Überschrift „Quellen“ sichtbar, die Liste der Quellen aber zugeklappt

#### Scenario: Quellen Santorin
- **WHEN** der Nutzer den Abschnitt „Quellen“ von Santorin auf Deutsch aufklappt
- **THEN** sieht er mindestens das Global Volcanism Program als Quelle, den Nachweis des Kopfbilds mit Lizenz und „zuletzt geprüft“ mit einem Datum wie „17. Dezember 2026“

#### Scenario: Lizenz als Link
- **WHEN** der Nutzer die Quellen des Vesuv aufklappt
- **THEN** ist die Lizenz des Kopfbilds ein externer Link zum Lizenztext, der sich in einem neuen Tab öffnet

## ADDED Requirements

### Requirement: Detailseiten Süditalien
Vesuv, Campi Flegrei, Ätna und Stromboli SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung im Rahmen der Plattentektonik Süditaliens erklären. Wo die Wissenschaft uneins ist, etwa bei der Ursache des Ätna, SHALL der Text das offen sagen, statt eine Erklärung als gesichert darzustellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Vesuv mit Monte Somma
- **WHEN** der Nutzer `/volcano/vesuvius` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Vesuv“, alle Abschnitte des festen Aufbaus, und der Querschnitt enthält Magmakammer, Schlot und den Monte Somma als eigenen Teil

#### Scenario: Campi Flegrei als Caldera
- **WHEN** der Nutzer `/volcano/campi-flegrei` öffnet
- **THEN** beruht der Querschnitt auf der Caldera-Vorlage, und der Abschnitt „Heute“ nennt die Bodenhebung (Bradyseismos) und die zuständige Überwachungsstelle

#### Scenario: Ätna
- **WHEN** der Nutzer `/volcano/etna` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Ätna“, und der Abschnitt „Entstehung“ nennt die offenen Fragen zu seiner Ursache, ohne eine Erklärung als gesichert darzustellen

#### Scenario: Stromboli als Inselvulkan
- **WHEN** der Nutzer `/volcano/stromboli` öffnet
- **THEN** zeigt der Querschnitt Meer und Meeresspiegel, und die Sciara del Fuoco ist ein eigener Teil

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/etna` öffnet
- **THEN** lautet die Hauptüberschrift „Etna“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

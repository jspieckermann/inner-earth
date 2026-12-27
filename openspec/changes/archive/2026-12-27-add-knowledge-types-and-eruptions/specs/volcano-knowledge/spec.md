## MODIFIED Requirements

### Requirement: Kapitelübersicht
Der Bereich Vulkanwissen SHALL unter `/knowledge` eine Übersicht mit der Hauptüberschrift „Vulkanwissen“ (englisch: „Volcano knowledge“) zeigen. Sie SHALL diese Einträge nummeriert in dieser Reihenfolge enthalten: „Die Erde von innen“, „Wie entsteht ein Vulkan?“, „Vulkantypen“, „Wie ein Vulkan ausbricht“, „Was ein Vulkan ausstößt“, „Gefahren & Schutz“, „Vulkane und wir“, „Glossar“. Jeder Eintrag SHALL Titel, einen Satz zum Inhalt und ein kleines Bild zu seinem Thema zeigen, auch wenn er noch nicht fertig ist. Die Bilder SHALL reine Illustration sein: Was der Nutzer wissen muss, steht im Text. Fertige Kapitel SHALL auf ihre Seite verlinken und die ungefähre Lesezeit nennen. Noch nicht fertige Einträge SHALL keinen Link enthalten und als Text mit „folgt“ (englisch: „coming soon“) gekennzeichnet sein.

#### Scenario: Übersicht öffnen
- **WHEN** der Nutzer in der Navigation „Vulkanwissen“ wählt
- **THEN** sieht er acht nummerierte Einträge von „Die Erde von innen“ bis „Glossar“, jeden mit einem eigenen kleinen Bild

#### Scenario: Fertiges Kapitel öffnen
- **WHEN** der Nutzer in der Übersicht „Die Erde von innen“ wählt
- **THEN** öffnet sich das Kapitel unter `/knowledge/inside-the-earth`

#### Scenario: Kapitel 3 und 4 in der Übersicht
- **WHEN** der Nutzer die Kapitelübersicht öffnet
- **THEN** sind „Vulkantypen“ und „Wie ein Vulkan ausbricht“ verlinkt und mit Lesezeit statt mit „folgt“ versehen

#### Scenario: Noch nicht fertiges Kapitel
- **WHEN** der Nutzer den Eintrag „Was ein Vulkan ausstößt“ betrachtet
- **THEN** ist er mit „folgt“ gekennzeichnet und enthält keinen Link

## ADDED Requirements

### Requirement: Kapitel „Vulkantypen“
Der Bereich Vulkanwissen SHALL unter `/knowledge/volcano-types` das Kapitel „Vulkantypen“ (englisch: „Types of volcanoes“) im festen Aufbau eines Kapitels anbieten. Es SHALL diese Abschnitte in dieser Reihenfolge enthalten: „Schildvulkan: flach und breit“, „Schichtvulkan: hoch und steil“, „Schlackenkegel und Lavadom: klein, aber eigen“, „Caldera und Supervulkan: der eingestürzte Riese“, „Spaltenvulkan: Vulkan ohne Berg“, „Unterwasservulkan: verborgen im Meer“ (englisch: „Shield volcano: flat and wide“, „Stratovolcano: tall and steep“, „Cinder cone and lava dome: small but distinctive“, „Caldera and supervolcano: the collapsed giant“, „Fissure volcano: a volcano without a mountain“, „Submarine volcano: hidden in the sea“). Unter den Beispielvulkanen SHALL für jeden Abschnitt mindestens einer sein.

#### Scenario: Aufbau von Kapitel 3
- **WHEN** der Nutzer `/knowledge/volcano-types` öffnet
- **THEN** sieht er die Hauptüberschrift „Vulkantypen“ und darunter „Das Wichtigste“, die sechs Abschnitte in der festgelegten Reihenfolge, „Beispiele auf der Karte“ und „Quellen“

#### Scenario: Kapitel 3 auf Englisch
- **WHEN** der Nutzer Englisch eingestellt hat und `/knowledge/volcano-types` öffnet
- **THEN** lautet die Hauptüberschrift „Types of volcanoes“, und Abschnitte, Grafiken und Quellen sind englisch beschriftet

### Requirement: Form und Entstehung der Vulkantypen
Das Kapitel „Vulkantypen“ SHALL zu jedem Typ in Text und beschriftetem Schnitt zeigen, wie er aussieht und warum er so wird, und einen echten Vulkan als Beispiel nennen:
- **Schildvulkan:** Dünnflüssige Lava fließt weit und baut flache Hänge auf.
- **Schichtvulkan:** Lagen aus Lava und Asche bauen einen steilen Kegel auf.
- **Schlackenkegel und Lavadom:** Ein Schlackenkegel wächst aus herabfallenden Lavabrocken; ein Lavadom entsteht, wenn zähe Lava sich über dem Schlot staut.
- **Caldera:** Leert sich die Magmakammer bei einem Ausbruch, bricht die Decke darüber ein.
- **Spaltenvulkan:** Lava tritt aus langen Rissen aus, ohne einen hohen Berg zu bilden.
- **Unterwasservulkan:** Er bricht am Meeresboden aus und kann zur Insel wachsen.

Jeder Schnitt SHALL sichtbar darauf hinweisen, dass er nicht maßstäblich ist.

#### Scenario: Schild- und Schichtvulkan unterscheiden
- **WHEN** der Nutzer die ersten beiden Abschnitte liest, ohne die Vertiefungen aufzuklappen
- **THEN** erfährt er in Text und Grafik, dass die Form davon abhängt, wie dünnflüssig die Lava ist und ob Asche dazukommt

#### Scenario: Schlackenkegel und Lavadom unterscheiden
- **WHEN** der Nutzer die Grafik im Abschnitt „Schlackenkegel und Lavadom: klein, aber eigen“ betrachtet
- **THEN** sieht er beide nebeneinander, jeweils mit Namen beschriftet

#### Scenario: Entstehung einer Caldera
- **WHEN** der Nutzer den Abschnitt „Caldera und Supervulkan: der eingestürzte Riese“ liest
- **THEN** erklären Text und Grafik, dass der Boden über der sich leerenden Magmakammer einbricht

### Requirement: Grenzen der Einteilung in Vulkantypen
Das Kapitel „Vulkantypen“ SHALL im Grundtext klarstellen, dass viele Vulkane Merkmale mehrerer Typen haben. Es SHALL erklären, dass „Supervulkan“ keine Bauform bezeichnet, sondern einen Vulkan mit mindestens einem Ausbruch von mehr als 1.000 Kubikkilometern Material, und dass solche Ausbrüche sehr selten sind.

#### Scenario: Mischformen
- **WHEN** der Nutzer das Kapitel liest, ohne eine Vertiefung aufzuklappen
- **THEN** findet er die Aussage, dass sich nicht jeder Vulkan genau einem Typ zuordnen lässt

#### Scenario: Irrtum Supervulkan
- **WHEN** der Nutzer den Abschnitt „Caldera und Supervulkan: der eingestürzte Riese“ liest, ohne die Vertiefung aufzuklappen
- **THEN** erfährt er, dass „Supervulkan“ die Größe eines Ausbruchs beschreibt und solche Ausbrüche sehr selten sind

### Requirement: Kapitel „Wie ein Vulkan ausbricht“
Der Bereich Vulkanwissen SHALL unter `/knowledge/how-volcanoes-erupt` das Kapitel „Wie ein Vulkan ausbricht“ (englisch: „How a volcano erupts“) im festen Aufbau eines Kapitels anbieten. Es SHALL diese Abschnitte in dieser Reihenfolge enthalten: „Warum es fließt oder knallt“, „Ausbruchsarten“, „Wie stark ist ein Ausbruch?“ (englisch: „Why it flows or explodes“, „Types of eruptions“, „How big is an eruption?“).

#### Scenario: Aufbau von Kapitel 4
- **WHEN** der Nutzer `/knowledge/how-volcanoes-erupt` öffnet
- **THEN** sieht er die Hauptüberschrift „Wie ein Vulkan ausbricht“ und darunter die Überschriften „Das Wichtigste“, „Warum es fließt oder knallt“, „Ausbruchsarten“, „Wie stark ist ein Ausbruch?“, „Beispiele auf der Karte“ und „Quellen“ in dieser Reihenfolge

#### Scenario: Kapitel 4 auf Englisch
- **WHEN** der Nutzer Englisch eingestellt hat und `/knowledge/how-volcanoes-erupt` öffnet
- **THEN** lautet die Hauptüberschrift „How a volcano erupts“, und Abschnitte, Grafiken und Quellen sind englisch beschriftet

### Requirement: Gas und Zähigkeit des Magmas
Das Kapitel „Wie ein Vulkan ausbricht“ SHALL erklären, dass im Magma Gas gelöst ist, das beim Aufstieg Blasen bildet. Es SHALL erklären, dass das Gas aus dünnflüssigem Magma leicht entweicht und Lava ausfließt, während es in zähem Magma gefangen bleibt, bis es das Magma zerreißt. Eine Grafik SHALL beide Fälle nebeneinander zeigen und beschriften.

#### Scenario: Fließen oder explodieren
- **WHEN** der Nutzer den Abschnitt „Warum es fließt oder knallt“ liest, ohne die Vertiefung aufzuklappen
- **THEN** erklären Text und Grafik beide Fälle und nennen Gas und Zähigkeit als Ursache

### Requirement: Ausbruchsarten
Das Kapitel „Wie ein Vulkan ausbricht“ SHALL die hawaiianische, strombolianische, vulkanianische und plinianische Ausbruchsart in einfachen Worten erklären, von ruhig bis heftig geordnet. Eine Grafik SHALL alle vier nebeneinander zeigen; die Namen SHALL auch bei 375 px Breite lesbar sein. Der Abschnitt SHALL sagen, dass ein Vulkan auf verschiedene Arten ausbrechen kann. Die Vertiefung SHALL erklären, was ein Lavasee und was ein Dampfausbruch ist.

#### Scenario: Ausbruchsarten vergleichen
- **WHEN** der Nutzer den Abschnitt „Ausbruchsarten“ betrachtet
- **THEN** sieht er vier Ausbruchsarten von ruhig bis heftig mit Namen in Grafik oder zugehöriger Liste und eine kurze Erklärung zu jeder

#### Scenario: Dampfausbruch nachlesen
- **WHEN** der Nutzer im Abschnitt „Ausbruchsarten“ „Für Neugierige: genauer“ aufklappt
- **THEN** erfährt er, dass Wasser an heißem Gestein schlagartig verdampfen und einen Ausbruch ohne frische Lava auslösen kann

### Requirement: Vulkanexplosivitätsindex
Das Kapitel „Wie ein Vulkan ausbricht“ SHALL den Vulkanexplosivitätsindex (VEI) als Skala von 0 bis 8 erklären, die vor allem beschreibt, wie viel Material ein Ausbruch auswirft. Es SHALL sagen, dass eine Stufe ab VEI 3 für etwa zehnmal so viel Material steht wie die Stufe davor. Eine Grafik SHALL die Mindestmengen der Stufen 4 bis 8 maßstäblich vergleichen und zu jeder Stufe einen echten Ausbruch nennen. Der Grundtext SHALL klarstellen, dass der VEI nicht angibt, wie gefährlich ein Ausbruch für Menschen ist.

#### Scenario: Größenvergleich
- **WHEN** der Nutzer die Grafik im Abschnitt „Wie stark ist ein Ausbruch?“ betrachtet
- **THEN** sieht er die Stufen VEI 4 bis 8 mit je einem Beispiel und den Hinweis, dass die Größen die ausgeworfene Menge zeigen

#### Scenario: Irrtum Stärke gleich Gefahr
- **WHEN** der Nutzer den Abschnitt liest, ohne die Vertiefung aufzuklappen
- **THEN** findet er die Aussage, dass auch ein Ausbruch mit niedrigem VEI sehr gefährlich sein kann

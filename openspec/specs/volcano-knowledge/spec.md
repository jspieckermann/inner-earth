# volcano-knowledge Specification

## Purpose

Der Bereich „Vulkanwissen“ erklärt Laien in kurzen, bebilderten Kapiteln, wie Vulkane und die Erde darunter funktionieren, und verknüpft das Allgemeine mit echten Vulkanen.

## Requirements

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

### Requirement: Fester Aufbau eines Kapitels
Jedes Kapitel SHALL in dieser Reihenfolge enthalten:
1. einen Link zurück zur Kapitelübersicht
2. ein Kopfbild mit Alternativtext und Bildnachweis, den Titel als Hauptüberschrift, einen einleitenden Satz und die ungefähre Lesezeit
3. „Das Wichtigste“ (englisch: „Key points“) mit 3–5 Stichpunkten
4. die Abschnitte des Kapitels
5. „Beispiele auf der Karte“ (englisch: „Examples on the map“) mit mindestens zwei Beispielvulkanen
6. „Quellen“ (englisch: „Sources“)

Ein Kapitel SHALL ohne die aufklappbaren Vertiefungen und Quellen in höchstens 5 Minuten lesbar sein.

#### Scenario: Aufbau von Kapitel 1
- **WHEN** der Nutzer `/knowledge/inside-the-earth` öffnet
- **THEN** sieht er die Hauptüberschrift „Die Erde von innen“ und darunter die Überschriften „Das Wichtigste“, „Der Schalenbau der Erde“, „Woher kommt die Hitze?“, „Was ist Magma, was ist Lava?“, „Beispiele auf der Karte“ und „Quellen“ in dieser Reihenfolge

#### Scenario: Zurück zur Übersicht
- **WHEN** der Nutzer im Kapitel den Link zurück zur Übersicht wählt
- **THEN** sieht er die Kapitelübersicht unter `/knowledge`

### Requirement: Einfach zuerst, dann genauer
Jeder Abschnitt eines Kapitels SHALL zuerst eine einfache Erklärung und mindestens eine Grafik zeigen. Darunter SHALL er eine Vertiefung „Für Neugierige: genauer“ (englisch: „For the curious: more detail“) anbieten, die beim Öffnen der Seite zugeklappt ist und sich per Zeiger, Touch und Tastatur auf- und zuklappen lässt. Die einfache Erklärung SHALL ohne die Vertiefung verständlich sein. Für Screenreader SHALL erkennbar sein, zu welchem Abschnitt eine Vertiefung gehört.

#### Scenario: Vertiefung aufklappen
- **WHEN** der Nutzer im Abschnitt „Woher kommt die Hitze?“ „Für Neugierige: genauer“ per Tastatur auslöst
- **THEN** erscheint der vertiefende Text, und erneutes Auslösen klappt ihn wieder zu

### Requirement: Schalenbau der Erde
Das Kapitel „Die Erde von innen“ SHALL ein Schnittbild der Erde mit Kruste, Mantel, äußerem Kern und innerem Kern zeigen. Jede Schale SHALL sich per Zeiger, Touch und Tastatur wählen lassen. Zur gewählten Schale SHALL eine Erklärung mit ungefährer Dicke bzw. Tiefe, ungefährer Temperatur und dem Zustand (fest oder flüssig) erscheinen und Screenreadern angekündigt werden. Beim Öffnen SHALL die Kruste gewählt sein. Die Auswahl SHALL nicht nur über Farbe erkennbar sein. Ist eine Schale nicht maßstäblich gezeichnet, SHALL ein sichtbarer Hinweis das sagen.

#### Scenario: Schale wählen
- **WHEN** der Nutzer „Äußerer Kern“ wählt
- **THEN** ist der äußere Kern im Schnittbild hervorgehoben, und die Erklärung nennt ihn flüssig und gibt Tiefe und Temperatur als ungefähre Werte an

#### Scenario: Vorauswahl
- **WHEN** der Nutzer das Kapitel öffnet
- **THEN** ist „Kruste“ gewählt und ihre Erklärung sichtbar

#### Scenario: Hinweis auf den Maßstab
- **WHEN** der Nutzer das Schnittbild betrachtet
- **THEN** sieht er den Hinweis, dass die Kruste dicker gezeichnet ist, als sie wirklich ist

### Requirement: Herkunft der Hitze
Das Kapitel „Die Erde von innen“ SHALL die beiden Hauptquellen der Erdwärme erklären: Restwärme aus der Entstehung der Erde und den Zerfall radioaktiver Stoffe im Gestein. Es SHALL offen sagen, dass der genaue Anteil der beiden Quellen nicht sicher bekannt ist.

#### Scenario: Zwei Wärmequellen
- **WHEN** der Nutzer den Abschnitt „Woher kommt die Hitze?“ liest
- **THEN** nennen Text und Grafik beide Wärmequellen, und eine Angabe zu ihren Anteilen ist als ungefähr oder unsicher gekennzeichnet

### Requirement: Magma und Lava
Das Kapitel „Die Erde von innen“ SHALL erklären, dass Magma geschmolzenes Gestein unter der Erdoberfläche ist und Lava heißt, sobald es an der Oberfläche austritt. Es SHALL klarstellen, dass der Erdmantel überwiegend aus festem Gestein besteht und nur an bestimmten Stellen zu einem kleinen Teil schmilzt. Eine Grafik SHALL zeigen, wo Magma und wo Lava zu finden ist.

#### Scenario: Unterschied Magma und Lava
- **WHEN** der Nutzer den Abschnitt „Was ist Magma, was ist Lava?“ liest
- **THEN** erfährt er den Unterschied in Text und Grafik

#### Scenario: Irrtum flüssiger Mantel
- **WHEN** der Nutzer den Abschnitt liest, ohne die Vertiefung aufzuklappen
- **THEN** findet er die Aussage, dass der Erdmantel überwiegend fest ist

### Requirement: Beispielvulkane
Jeder Beispielvulkan eines Kapitels SHALL seinen Namen, einen Satz zum Bezug auf das Kapitel und einen Link zu seiner Detailseite zeigen. Beispielvulkane SHALL nur Vulkane mit fertiger Detailseite sein.

#### Scenario: Vom Kapitel zum Vulkan
- **WHEN** der Nutzer im Kapitel „Die Erde von innen“ einen Beispielvulkan wählt
- **THEN** öffnet sich dessen Detailseite, nicht der Platzhalter

### Requirement: Quellen eines Kapitels
Jedes Kapitel SHALL die Herkunft seiner Fakten, Bilder und Grafiken und das Datum „zuletzt geprüft“ nennen. Darstellung, Kennzeichnung externer Links, Lizenzangaben und das Auf- und Zuklappen SHALL denen der Vulkan-Detailseite entsprechen (siehe `volcano-detail-page`, Anforderung „Quellen“).

#### Scenario: Quellen aufklappen
- **WHEN** der Nutzer im Kapitel „Die Erde von innen“ die zunächst zugeklappten Quellen aufklappt
- **THEN** sieht er mindestens zwei Fachquellen mit Link, den Nachweis des Kopfbilds mit Lizenz und das Datum „zuletzt geprüft“

### Requirement: Kapitel zweisprachig und in einfacher Sprache
Alle Texte, Bildbeschriftungen, Alternativtexte und Datumsangaben des Bereichs SHALL auf Deutsch und Englisch vorliegen und dem Sprachwechsel ohne Neuladen folgen. Die Texte SHALL sich an Laien ab etwa 12 Jahren richten und Fachbegriffe beim ersten Auftreten erklären.

#### Scenario: Kapitel auf Englisch
- **WHEN** der Nutzer Englisch eingestellt hat und `/knowledge/inside-the-earth` öffnet
- **THEN** lautet die Hauptüberschrift „Inside the Earth“, und Abschnitte, Grafiken und Quellen sind englisch beschriftet

### Requirement: Vulkanwissen barrierefrei und responsiv
Übersicht und Kapitel SHALL ohne Verstöße durch eine automatisierte axe-Prüfung (WCAG 2.1 A/AA) laufen, auf Smartphone, Tablet und Desktop. Sie SHALL bei 375 px Breite ohne waagrechtes Scrollen lesbar sein. Die Überschriftenebenen SHALL lückenlos sein. Jede Grafik SHALL eine Textalternative haben, die ihre Kernaussage wiedergibt.

#### Scenario: Kapitel auf dem Smartphone
- **WHEN** das Kapitel „Die Erde von innen“ in einem Fenster mit 375 px Breite geöffnet wird
- **THEN** lässt es sich ohne waagrechtes Scrollen lesen, und die axe-Prüfung meldet keine Verstöße

### Requirement: Unbekanntes oder nicht ladbares Kapitel
Für eine Adresse unter `/knowledge/`, zu der es kein fertiges Kapitel gibt, SHALL die Anwendung die Seite „Seite nicht gefunden“ zeigen. Lässt sich der Inhalt eines fertigen Kapitels nicht laden, SHALL ein verständlicher Hinweis mit einem Link zur Kapitelübersicht erscheinen.

#### Scenario: Unbekanntes Kapitel
- **WHEN** der Nutzer `/knowledge/gibt-es-nicht` öffnet
- **THEN** sieht er die Meldung „Seite nicht gefunden“

#### Scenario: Inhalt nicht ladbar
- **WHEN** der Inhalt von „Die Erde von innen“ nicht geladen werden kann
- **THEN** sieht der Nutzer einen Hinweis und einen Link zur Kapitelübersicht

### Requirement: Kapitel „Wie entsteht ein Vulkan?“
Der Bereich Vulkanwissen SHALL unter `/knowledge/how-volcanoes-form` das Kapitel „Wie entsteht ein Vulkan?“ (englisch: „How does a volcano form?“) im festen Aufbau eines Kapitels anbieten. Es SHALL diese Abschnitte in dieser Reihenfolge enthalten: „Das Puzzle der Erdoberfläche“, „Wo Platten auseinanderdriften“, „Wo eine Platte abtaucht“, „Über einem Hotspot“ (englisch: „The puzzle of the Earth’s surface“, „Where plates drift apart“, „Where one plate sinks“, „Above a hotspot“). Unter den Beispielvulkanen SHALL für jeden der drei Orte, an denen Vulkane entstehen, mindestens einer sein.

#### Scenario: Aufbau von Kapitel 2
- **WHEN** der Nutzer `/knowledge/how-volcanoes-form` öffnet
- **THEN** sieht er die Hauptüberschrift „Wie entsteht ein Vulkan?“ und darunter die Überschriften „Das Wichtigste“, „Das Puzzle der Erdoberfläche“, „Wo Platten auseinanderdriften“, „Wo eine Platte abtaucht“, „Über einem Hotspot“, „Beispiele auf der Karte“ und „Quellen“ in dieser Reihenfolge

#### Scenario: Kapitel 2 in der Übersicht
- **WHEN** der Nutzer die Kapitelübersicht öffnet
- **THEN** ist „Wie entsteht ein Vulkan?“ verlinkt und mit Lesezeit statt mit „folgt“ versehen

#### Scenario: Kapitel 2 auf Englisch
- **WHEN** der Nutzer Englisch eingestellt hat und `/knowledge/how-volcanoes-form` öffnet
- **THEN** lautet die Hauptüberschrift „How does a volcano form?“, und Abschnitte, Grafiken und Quellen sind englisch beschriftet

### Requirement: Tektonische Platten
Das Kapitel „Wie entsteht ein Vulkan?“ SHALL erklären, dass die äußere Schale der Erde in Platten zerbrochen ist, die sich jedes Jahr um einige Zentimeter bewegen. Es SHALL klarstellen, dass die Platten auf überwiegend festem Gestein liegen und nicht auf einem Meer aus Magma schwimmen. Eine Weltkarte SHALL Plattengrenzen, die Namen der großen Platten und die Lage von Vulkanen zeigen, sodass die Häufung der Vulkane an den Plattengrenzen erkennbar ist. Plattengrenzen und Vulkane SHALL nicht nur über Farbe unterscheidbar und in einer sichtbaren Legende erklärt sein. Der Abschnitt SHALL die drei Orte nennen, an denen Vulkane entstehen: wo Platten auseinanderdriften, wo eine Platte abtaucht und über Hotspots.

#### Scenario: Muster erkennen
- **WHEN** der Nutzer den Abschnitt „Das Puzzle der Erdoberfläche“ betrachtet
- **THEN** zeigt die Weltkarte Platten, Plattengrenzen und Vulkane mit Legende, und der Text sagt, dass die meisten Vulkane an Plattengrenzen liegen

#### Scenario: Irrtum schwimmende Platten
- **WHEN** der Nutzer den Abschnitt liest, ohne die Vertiefung aufzuklappen
- **THEN** findet er die Aussage, dass unter den Platten überwiegend festes Gestein liegt

### Requirement: Drei Orte, an denen Vulkane entstehen
Das Kapitel „Wie entsteht ein Vulkan?“ SHALL für jeden der drei Orte in Text und Grafik erklären, warum dort Gestein schmilzt, und eine Region als Beispiel nennen:
- **Auseinanderdriftende Platten:** Heißes Mantelgestein steigt auf und schmilzt, weil der Druck nachlässt; Beispiel Island.
- **Abtauchende Platte:** Wasser aus der abtauchenden Platte lässt das Mantelgestein darüber schmelzen; Beispiele Japan und Anden. Der Abschnitt SHALL den Pazifischen Feuerring erklären.
- **Hotspot:** Ungewöhnlich heißes Gestein steigt aus der Tiefe auf; wandert die Platte darüber hinweg, entsteht eine Kette immer älterer Vulkane; Beispiel Hawaii.

Jede Grafik SHALL sichtbar darauf hinweisen, wenn sie nicht maßstäblich ist. Fachlich Ungeklärtes SHALL als offen gekennzeichnet sein.

#### Scenario: Auseinanderdriftende Platten
- **WHEN** der Nutzer den Abschnitt „Wo Platten auseinanderdriften“ liest
- **THEN** erklären Text und Grafik, dass zwischen den Platten Magma aufsteigt, und Island ist als Beispiel genannt

#### Scenario: Abtauchende Platte
- **WHEN** der Nutzer den Abschnitt „Wo eine Platte abtaucht“ liest, ohne die Vertiefung aufzuklappen
- **THEN** erfährt er, dass das Magma vor allem im Mantel über der abtauchenden Platte entsteht und was der Pazifische Feuerring ist

#### Scenario: Hotspot
- **WHEN** der Nutzer die Grafik im Abschnitt „Über einem Hotspot“ betrachtet
- **THEN** sieht er eine Vulkankette, in der die Bewegungsrichtung der Platte sowie der jüngste und der älteste Vulkan beschriftet sind

### Requirement: Weitere Entstehungsorte
Die Vertiefungen des Kapitels „Wie entsteht ein Vulkan?“ SHALL zusätzlich erklären:
- dass Kontinente auseinanderreißen können und an solchen Grabenbrüchen Vulkane stehen
- dass auch beim Zusammenstoß von Kontinenten Vulkane entstehen können
- dass nicht jeder Vulkan mitten auf einer Platte sicher auf einen Hotspot zurückgeht
- dass nicht an jeder Plattengrenze Vulkane stehen

#### Scenario: Grabenbruch nachlesen
- **WHEN** der Nutzer im Abschnitt „Wo Platten auseinanderdriften“ „Für Neugierige: genauer“ aufklappt
- **THEN** erfährt er, was ein Grabenbruch ist, am Beispiel Ostafrikas

### Requirement: Kapitel an einem Abschnitt öffnen
Jeder Abschnitt eines Kapitels SHALL über eine eigene, sprachunabhängige Adresse `/knowledge/<kapitel>#<abschnitt>` erreichbar sein. Beim Öffnen einer solchen Adresse SHALL der Abschnitt mit seiner Überschrift am oberen Rand des sichtbaren Inhalts erscheinen und den Fokus erhalten, auch wenn der Inhalt erst laden muss. Gibt es den Abschnitt nicht, SHALL das Kapitel an seinem Anfang erscheinen.

#### Scenario: Direkt zum Abschnitt
- **WHEN** der Nutzer `/knowledge/how-volcanoes-form#hotspots` direkt im Browser öffnet
- **THEN** ist die Überschrift „Über einem Hotspot“ zu sehen, und der Fokus liegt auf ihr

#### Scenario: Unbekannter Abschnitt
- **WHEN** der Nutzer `/knowledge/how-volcanoes-form#gibt-es-nicht` öffnet
- **THEN** sieht er den Anfang des Kapitels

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

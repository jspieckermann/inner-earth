## ADDED Requirements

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

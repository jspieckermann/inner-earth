## REMOVED Requirements

### Requirement: Kapitelübersicht
**Reason**: Alle acht Einträge sind fertig. Einträge ohne Link und die Kennzeichnung „folgt“ gibt es nicht mehr.
**Migration**: Ersetzt durch „Vollständige Kapitelübersicht“; alle übrigen Szenarien gelten dort weiter.

## ADDED Requirements

### Requirement: Vollständige Kapitelübersicht
Der Bereich Vulkanwissen SHALL unter `/knowledge` eine Übersicht mit der Hauptüberschrift „Vulkanwissen“ (englisch: „Volcano knowledge“) zeigen. Sie SHALL diese Einträge nummeriert in dieser Reihenfolge enthalten: „Die Erde von innen“, „Wie entsteht ein Vulkan?“, „Vulkantypen“, „Wie ein Vulkan ausbricht“, „Was ein Vulkan ausstößt“, „Gefahren & Schutz“, „Vulkane und wir“, „Glossar“. Jeder Eintrag SHALL Titel, einen Satz zum Inhalt und ein kleines Bild zu seinem Thema zeigen und auf seine Seite verlinken. Die Bilder SHALL reine Illustration sein: Was der Nutzer wissen muss, steht im Text. Kapitel SHALL die ungefähre Lesezeit nennen, das Glossar stattdessen die Anzahl seiner Begriffe.

#### Scenario: Übersicht öffnen
- **WHEN** der Nutzer in der Navigation „Vulkanwissen“ wählt
- **THEN** sieht er acht nummerierte Einträge von „Die Erde von innen“ bis „Glossar“, jeden mit einem eigenen kleinen Bild

#### Scenario: Fertiges Kapitel öffnen
- **WHEN** der Nutzer in der Übersicht „Die Erde von innen“ wählt
- **THEN** öffnet sich das Kapitel unter `/knowledge/inside-the-earth`

#### Scenario: Kapitel 3 und 4 in der Übersicht
- **WHEN** der Nutzer die Kapitelübersicht öffnet
- **THEN** sind „Vulkantypen“ und „Wie ein Vulkan ausbricht“ verlinkt und mit Lesezeit versehen

#### Scenario: Alle Einträge verlinkt
- **WHEN** der Nutzer die Kapitelübersicht öffnet
- **THEN** sind alle acht Einträge verlinkt, und keiner ist mit „folgt“ gekennzeichnet

### Requirement: Kapitel „Was ein Vulkan ausstößt“
Der Bereich Vulkanwissen SHALL unter `/knowledge/what-volcanoes-eject` das Kapitel „Was ein Vulkan ausstößt“ (englisch: „What a volcano ejects“) im festen Aufbau eines Kapitels anbieten. Es SHALL diese Abschnitte in dieser Reihenfolge enthalten: „Lava, Asche und Brocken“, „Gase: die unsichtbare Fracht“, „Glutlawinen: heiß und rasend schnell“, „Lahare: Ströme aus Schlamm“ (englisch: „Lava, ash and lumps“, „Gases: the invisible cargo“, „Pyroclastic flows: hot and very fast“, „Lahars: rivers of mud“).

#### Scenario: Aufbau von Kapitel 5
- **WHEN** der Nutzer `/knowledge/what-volcanoes-eject` öffnet
- **THEN** sieht er die Hauptüberschrift „Was ein Vulkan ausstößt“ und darunter „Das Wichtigste“, die vier Abschnitte in der festgelegten Reihenfolge, „Beispiele auf der Karte“ und „Quellen“

#### Scenario: Kapitel 5 auf Englisch
- **WHEN** der Nutzer Englisch eingestellt hat und `/knowledge/what-volcanoes-eject` öffnet
- **THEN** lautet die Hauptüberschrift „What a volcano ejects“, und Abschnitte, Grafiken und Quellen sind englisch beschriftet

### Requirement: Auswurf und Ströme eines Vulkans
Das Kapitel „Was ein Vulkan ausstößt“ SHALL in Text und Grafik erklären:
- **Lava, Asche und Brocken:** Asche, Lapilli und Bomben unterscheiden sich nach ihrer Größe, verglichen mit Dingen aus dem Alltag. Vulkanasche besteht aus Gesteins- und Glassplittern und ist keine Asche aus einem Feuer.
- **Gase:** Der größte Teil ist meist Wasserdampf; dazu kommen vor allem Kohlendioxid und Schwefeldioxid. Manche Gase sind giftig oder verdrängen die Atemluft.
- **Glutlawinen:** heißes Gemisch aus Gas, Asche und Gestein, vor dem niemand davonlaufen kann. Der Fachbegriff „pyroklastischer Strom“ SHALL genannt sein.
- **Lahare:** Schlammströme aus Wasser und vulkanischem Gestein, die den Tälern folgen und auch ohne Ausbruch entstehen können.

#### Scenario: Asche, Lapilli und Bomben unterscheiden
- **WHEN** der Nutzer die Grafik im Abschnitt „Lava, Asche und Brocken“ betrachtet
- **THEN** sieht er die drei Größenklassen mit Namen, Größenangabe und Vergleich aus dem Alltag

#### Scenario: Irrtum Vulkanasche
- **WHEN** der Nutzer den Abschnitt „Lava, Asche und Brocken“ liest, ohne die Vertiefung aufzuklappen
- **THEN** erfährt er, dass Vulkanasche nicht durch Verbrennen entsteht

#### Scenario: Glutlawine und Lahar unterscheiden
- **WHEN** der Nutzer die beiden Abschnitte über Glutlawinen und Lahare liest
- **THEN** erfährt er in Text und Grafik, dass eine Glutlawine aus heißem Gas und Gestein besteht und ein Lahar aus Wasser und Gestein

### Requirement: Kapitel „Gefahren & Schutz“
Der Bereich Vulkanwissen SHALL unter `/knowledge/hazards` das Kapitel „Gefahren & Schutz“ (englisch: „Hazards & protection“) im festen Aufbau eines Kapitels anbieten. Es SHALL diese Abschnitte in dieser Reihenfolge enthalten: „Welche Gefahr reicht wie weit?“, „Wie Vulkane überwacht werden“, „Kann man Ausbrüche vorhersagen?“, „Was im Ernstfall hilft“ (englisch: „Which hazard reaches how far?“, „How volcanoes are monitored“, „Can eruptions be predicted?“, „What helps in an emergency“).

#### Scenario: Aufbau von Kapitel 6
- **WHEN** der Nutzer `/knowledge/hazards` öffnet
- **THEN** sieht er die Hauptüberschrift „Gefahren & Schutz“ und darunter „Das Wichtigste“, die vier Abschnitte in der festgelegten Reihenfolge, „Beispiele auf der Karte“ und „Quellen“

#### Scenario: Kapitel 6 auf Englisch
- **WHEN** der Nutzer Englisch eingestellt hat und `/knowledge/hazards` öffnet
- **THEN** lautet die Hauptüberschrift „Hazards & protection“, und Abschnitte, Grafiken und Quellen sind englisch beschriftet

### Requirement: Reichweite der Gefahren
Das Kapitel „Gefahren & Schutz“ SHALL Lavaströme, Glutlawinen, Lahare und Asche nach ihrer typischen Reichweite in einer Grafik vergleichen und sagen, dass die Reichweite von Ausbruch und Gelände abhängt. Reichweiten SHALL als ungefähr gekennzeichnet sein. Ist die Skala der Grafik nicht gleichmäßig, SHALL ein sichtbarer Hinweis das sagen. Die Vertiefung SHALL Bergstürze und Flutwellen durch Vulkane und die Gefahr von Asche für Flugzeuge erklären.

#### Scenario: Gefahren vergleichen
- **WHEN** der Nutzer die Grafik im Abschnitt „Welche Gefahr reicht wie weit?“ betrachtet
- **THEN** sieht er vier Gefahren mit Namen und ungefährer Reichweite und erkennt, dass Asche am weitesten reicht

#### Scenario: Flutwellen nachlesen
- **WHEN** der Nutzer in diesem Abschnitt „Für Neugierige: genauer“ aufklappt
- **THEN** erfährt er, dass ein Vulkan auch ohne Erdbeben eine Flutwelle auslösen kann

### Requirement: Überwachung und Vorhersage
Das Kapitel „Gefahren & Schutz“ SHALL erklären, wie Seismometer, Messungen der Bodenhebung, Gasmessungen und Satelliten Vulkane überwachen, und die Messgeräte in einer beschrifteten Grafik zeigen. Es SHALL im Grundtext klarstellen, dass sich viele Ausbrüche ankündigen, Zeitpunkt und Stärke sich aber nicht sicher vorhersagen lassen und Warnzeichen auch ohne Ausbruch enden können. Es SHALL erklären, wann ein Vulkan als ruhend und wann als erloschen gilt.

#### Scenario: Messgeräte erkennen
- **WHEN** der Nutzer die Grafik im Abschnitt „Wie Vulkane überwacht werden“ betrachtet
- **THEN** sieht er mindestens vier Messverfahren mit Namen und liest, was jedes misst

#### Scenario: Irrtum sichere Vorhersage
- **WHEN** der Nutzer den Abschnitt „Kann man Ausbrüche vorhersagen?“ liest, ohne die Vertiefung aufzuklappen
- **THEN** findet er die Aussage, dass sich ein Ausbruch nicht auf Tag und Stunde genau vorhersagen lässt

### Requirement: Verhalten im Ernstfall
Der Abschnitt „Was im Ernstfall hilft“ SHALL kurze, durch Behörden belegte Hinweise geben: amtlichen Warnungen und Sperrungen folgen, gefährdete Gebiete früh verlassen, Täler und Flussläufe meiden, sich vor Asche schützen. Er SHALL deutlich sagen, dass die Anwendung nicht vor Ausbrüchen warnt und die Anweisungen der örtlichen Behörden gelten. Er SHALL nicht den Eindruck erwecken, man könne einer Glutlawine entkommen, wenn sie schon unterwegs ist.

#### Scenario: Hinweis auf Behörden
- **WHEN** der Nutzer den Abschnitt liest, ohne die Vertiefung aufzuklappen
- **THEN** findet er die Aussage, dass die Anweisungen der örtlichen Behörden gelten und Inside Earth keine Warnungen gibt

### Requirement: Kapitel „Vulkane und wir“
Der Bereich Vulkanwissen SHALL unter `/knowledge/volcanoes-and-us` das Kapitel „Vulkane und wir“ (englisch: „Volcanoes and us“) im festen Aufbau eines Kapitels anbieten. Es SHALL diese Abschnitte in dieser Reihenfolge enthalten: „Fruchtbare Böden“, „Energie aus der Tiefe“, „Vulkane und das Klima“, „Götter und Geschichten“, „Vulkane auf anderen Welten“ (englisch: „Fertile soils“, „Energy from the depths“, „Volcanoes and the climate“, „Gods and stories“, „Volcanoes on other worlds“).

#### Scenario: Aufbau von Kapitel 7
- **WHEN** der Nutzer `/knowledge/volcanoes-and-us` öffnet
- **THEN** sieht er die Hauptüberschrift „Vulkane und wir“ und darunter „Das Wichtigste“, die fünf Abschnitte in der festgelegten Reihenfolge, „Beispiele auf der Karte“ und „Quellen“

#### Scenario: Kapitel 7 auf Englisch
- **WHEN** der Nutzer Englisch eingestellt hat und `/knowledge/volcanoes-and-us` öffnet
- **THEN** lautet die Hauptüberschrift „Volcanoes and us“, und Abschnitte, Grafiken und Quellen sind englisch beschriftet

### Requirement: Nutzen und Wirkung von Vulkanen
Das Kapitel „Vulkane und wir“ SHALL in Text und Grafik erklären:
- **Böden:** Verwittertes vulkanisches Gestein liefert Nährstoffe. Frische Asche schadet Pflanzen zunächst.
- **Erdwärme:** Heißes Wasser oder Dampf aus der Tiefe liefert Strom und Wärme, am Beispiel eines echten Ortes.
- **Klima:** Schwefelgas großer Ausbrüche kann die Erde für ein bis drei Jahre abkühlen. Vulkane verursachen die heutige Erwärmung nicht; Menschen stoßen ein Vielfaches ihres Kohlendioxids aus.

#### Scenario: Abkühlung nach einem Ausbruch
- **WHEN** der Nutzer den Abschnitt „Vulkane und das Klima“ liest
- **THEN** erklären Text und Grafik, wie Schwefelgas in großer Höhe Sonnenlicht abschirmt, und nennen einen Ausbruch als Beispiel

#### Scenario: Irrtum Ursache der Erwärmung
- **WHEN** der Nutzer diesen Abschnitt liest, ohne die Vertiefung aufzuklappen
- **THEN** findet er die Aussage, dass Vulkane weit weniger Kohlendioxid ausstoßen als Menschen

### Requirement: Mythen und andere Himmelskörper
Das Kapitel „Vulkane und wir“ SHALL Überlieferungen aus mindestens drei Weltgegenden vorstellen, jede mit ihrem Vulkan. Es SHALL sie respektvoll als Überlieferung kennzeichnen und lebendige Glaubensvorstellungen als solche nennen. Es SHALL Vulkane auf mindestens zwei anderen Himmelskörpern nennen und den Olympus Mons auf dem Mars maßstäblich mit einem Berg der Erde vergleichen.

#### Scenario: Mythen auf der Weltkarte
- **WHEN** der Nutzer die Grafik im Abschnitt „Götter und Geschichten“ betrachtet
- **THEN** sieht er auf einer Weltkarte mindestens drei Vulkane mit dem Namen der Figur oder Gottheit

#### Scenario: Größenvergleich mit dem Mars
- **WHEN** der Nutzer die Grafik im Abschnitt „Vulkane auf anderen Welten“ betrachtet
- **THEN** sieht er den Olympus Mons und einen Berg der Erde mit Höhenangabe im selben Maßstab

### Requirement: Vulkane eines Typs auf der Karte zeigen
Jeder Abschnitt des Kapitels „Vulkantypen“ SHALL einen Link anbieten, der die Weltkarte mit dem passenden Typfilter öffnet (siehe `map-type-filter`), z. B. „Zeig mir alle Schildvulkane“ (englisch: „Show me all shield volcanoes“). Der Name des Links SHALL dem entsprechen, was die Karte zeigt. Fasst die Karte mehrere Bauformen in einem Typ zusammen, SHALL der Name das nennen.

#### Scenario: Alle Schildvulkane zeigen
- **WHEN** der Nutzer im Abschnitt „Schildvulkan: flach und breit“ „Zeig mir alle Schildvulkane“ wählt
- **THEN** öffnet sich die Weltkarte und zeigt nur Schildvulkane

#### Scenario: Zusammengefasster Typ
- **WHEN** der Nutzer den Link im Abschnitt „Spaltenvulkan: Vulkan ohne Berg“ betrachtet
- **THEN** sagt sein Name, dass die Karte Vulkanfelder, Kegel und Spalten gemeinsam zeigt

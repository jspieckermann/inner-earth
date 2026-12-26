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

#### Scenario: Noch nicht fertiges Kapitel
- **WHEN** der Nutzer den Eintrag „Vulkantypen“ betrachtet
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

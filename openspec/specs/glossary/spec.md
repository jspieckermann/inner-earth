# glossary Specification

## Purpose

Das Glossar erklärt jeden Fachbegriff der Anwendung in einem Satz: gesammelt von A bis Z und direkt dort, wo der Begriff im Text steht.

## Requirements

### Requirement: Glossarseite
Der Bereich Vulkanwissen SHALL unter `/knowledge/glossary` das „Glossar“ (englisch: „Glossary“) mit einem Link zurück zur Kapitelübersicht anbieten. Es SHALL alle Begriffe alphabetisch nach der eingestellten Sprache geordnet und nach Anfangsbuchstaben gruppiert zeigen. Jeder Begriff SHALL in genau einem Satz erklärt sein, der ohne andere Fachwörter auskommt oder nur solche nutzt, die selbst im Glossar stehen. Erklärt ein Kapitel den Begriff ausführlich, SHALL der Eintrag dorthin verlinken, wenn möglich zum passenden Abschnitt. Eine Buchstabenleiste SHALL zu den vorhandenen Anfangsbuchstaben springen. Die Seite SHALL ihre Quellen und das Datum „zuletzt geprüft“ nennen.

#### Scenario: Glossar öffnen
- **WHEN** der Nutzer in der Kapitelübersicht „Glossar“ wählt
- **THEN** sieht er unter `/knowledge/glossary` die Hauptüberschrift „Glossar“ und die Begriffe von A bis Z, jeden mit einem Satz

#### Scenario: Zum Buchstaben springen
- **WHEN** der Nutzer in der Buchstabenleiste „L“ wählt
- **THEN** erscheinen die Begriffe mit L, darunter „Lahar“ und „Lava“, und der Fokus liegt auf der Überschrift „L“

#### Scenario: Vom Glossar ins Kapitel
- **WHEN** der Nutzer beim Begriff „Lahar“ den Link zum Kapitel wählt
- **THEN** öffnet sich das Kapitel „Was ein Vulkan ausstößt“ am Abschnitt über Lahare

#### Scenario: Glossar auf Englisch
- **WHEN** der Nutzer die Sprache auf Englisch stellt
- **THEN** sind Begriffe und Erklärungen englisch und nach den englischen Namen geordnet

### Requirement: Umfang des Glossars
Das Glossar SHALL mindestens die Fachbegriffe enthalten, die in den Überschriften und in „Das Wichtigste“ der sieben Kapitel vorkommen, sowie die Vulkantypen und Ausbruchsarten der Kapitel 3 und 4. Eine Erklärung SHALL dem Kapitel, auf das sie verweist, nicht widersprechen.

#### Scenario: Vulkantypen nachschlagen
- **WHEN** der Nutzer das Glossar durchsieht
- **THEN** findet er Schildvulkan, Schichtvulkan, Schlackenkegel, Lavadom, Caldera, Supervulkan und Spaltenvulkan, jeweils mit Link in das Kapitel „Vulkantypen“

### Requirement: Fachbegriffe im Text
In den Fließtexten der Kapitel, der Detailseiten einschließlich der Wissens-Brücken, der Ebenen-Erklärungen und beim Vulkantyp der Vorschau-Karte SHALL jeder Begriff des Glossars als antippbar erkennbar sein, nicht nur über Farbe. Er SHALL auch in gebeugter Form erkannt werden (z. B. „Lahare“). Innerhalb eines Textblocks SHALL nur das erste Vorkommen antippbar sein. Ein Textblock umfasst die aufeinanderfolgenden Absätze eines Abschnitts. Der Text SHALL durch die Kennzeichnung unverändert bleiben. Nicht gekennzeichnet SHALL ein Begriff sein in Überschriften, Links, Bedienelementen, Grafiken und in dem Kapitelabschnitt, der ihn selbst erklärt.

#### Scenario: Begriff auf einer Detailseite
- **WHEN** der Nutzer die Detailseite des Pinatubo liest und den Begriff „Lahar“ in einem Fließtext antippt
- **THEN** erscheint die Erklärung des Lahars aus dem Glossar, ohne dass er die Seite verlässt

#### Scenario: Teilwort wird nicht erkannt
- **WHEN** in einem Text das Wort „Lavastrom“ steht und nur „Lava“ im Glossar vorkommt
- **THEN** ist kein Teil des Wortes als Begriff gekennzeichnet

#### Scenario: Wiederholter Begriff
- **WHEN** ein Begriff in einem Textblock dreimal vorkommt
- **THEN** ist nur das erste Vorkommen antippbar

### Requirement: Erklärung eines Begriffs
Ein Begriff SHALL sich per Maus, Touch und Tastatur (Enter oder Leertaste) auslösen lassen und eine kleine Karte mit Namen, Glossarsatz und, falls vorhanden, dem Link zum Kapitel öffnen. Die Karte SHALL vollständig im Bildschirm liegen, auch bei 375 px Breite. Sie SHALL sich mit Escape, durch erneutes Auslösen und durch Klick daneben schließen. Es SHALL höchstens eine Karte offen sein. Beim Schließen mit Escape SHALL der Fokus auf dem Begriff liegen. Screenreader SHALL erkennen, dass der Begriff eine Erklärung öffnet und ob sie offen ist.

#### Scenario: Erklärung per Tastatur
- **WHEN** der Nutzer einen Begriff mit der Tabulatortaste erreicht, Enter und danach Escape drückt
- **THEN** öffnet und schließt sich die Erklärung, und der Fokus liegt wieder auf dem Begriff

#### Scenario: Link in der Erklärung erreichen
- **WHEN** die Erklärung offen ist und der Nutzer die Tabulatortaste drückt
- **THEN** erreicht der Fokus den Link zum Kapitel

#### Scenario: Zweiter Begriff
- **WHEN** eine Erklärung offen ist und der Nutzer einen anderen Begriff antippt
- **THEN** schließt sich die erste und die zweite öffnet sich

### Requirement: Texte auch ohne Glossar lesbar
Die Texte SHALL sofort lesbar sein und nicht auf das Glossar warten. Lässt sich das Glossar nicht laden, SHALL der Text ohne antippbare Begriffe stehen bleiben.

#### Scenario: Glossar nicht ladbar
- **WHEN** die Glossardaten auf einer Detailseite nicht geladen werden können
- **THEN** ist der vollständige Text lesbar, und es erscheint keine Fehlermeldung

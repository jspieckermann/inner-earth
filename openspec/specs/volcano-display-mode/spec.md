# volcano-display-mode Specification

## Purpose

Zwei Anzeigemodi der Weltkarte: Zum Einstieg zeigt sie die 50 bekanntesten Vulkane einzeln und ohne Gruppen. Auf Wunsch zeigt sie alle Vulkane mit Gruppen.

## Requirements

### Requirement: Die 50 bekanntesten Vulkane
Die Anwendung SHALL eine kuratierte Liste der 50 bekanntesten Vulkane der Erde enthalten. Die Liste SHALL alle Vulkane der Startauswahl (siehe `volcano-markers`) und 25 weitere bekannte Vulkane umfassen. Sie SHALL Vulkane auf allen Kontinenten einschließlich der Antarktis enthalten. Jeder Vulkan der Liste SHALL einen Kurz-Steckbrief haben: Name, Land bzw. Region, Vulkantyp, Höhe, Aktivitätsstatus und letzter bekannter Ausbruch. Die Fakten SHALL dem GVP entsprechen, wie bei allen anderen Vulkanen. Der Name SHALL auf Deutsch und Englisch in der jeweils üblichen Form vorliegen (z. B. „Kamerunberg“ bzw. „Mount Cameroon“). Jeder Vulkan der Liste SHALL dieselbe dauerhafte Kennung tragen wie im Modus „Alle Vulkane“. Jeder Vulkan der Liste SHALL eine fertige Detailseite haben (siehe `detail-page-workshop`).

#### Scenario: Umfang der Liste
- **WHEN** die Liste der bekanntesten Vulkane vorliegt
- **THEN** enthält sie genau 50 Vulkane, darunter alle 25 der Startauswahl, und mindestens einen auf jedem Kontinent einschließlich der Antarktis

#### Scenario: Weiterer bekannter Vulkan
- **WHEN** der Nutzer auf Englisch den Marker des Kamerunbergs öffnet
- **THEN** zeigt die Vorschau „Mount Cameroon“ mit Land, Typ, Höhe, Status und letztem Ausbruch auf Englisch und dem Link „Learn more“ zur Detailseite

### Requirement: Modus „Bekannteste Vulkane“
Im Modus „Bekannteste Vulkane“ SHALL die Karte genau die 50 bekanntesten Vulkane zeigen, jeden als einzelnen Marker mit allen Eigenschaften eines Vulkan-Markers (siehe `volcano-markers`). Die Karte SHALL in diesem Modus auf keiner Zoomstufe Gruppen bilden. Jede neue Sitzung SHALL in diesem Modus beginnen. Die Startansicht SHALL ohne die Daten aller Vulkane auskommen.

#### Scenario: Startansicht
- **WHEN** der Nutzer die Weltkarte zum ersten Mal in einer Sitzung öffnet
- **THEN** sieht er 50 einzelne Marker und keine Gruppe, darunter Vesuv, Fuji und Kilimandscharo

#### Scenario: Keine Gruppen beim Zoomen
- **WHEN** der Nutzer im Modus „Bekannteste Vulkane“ auf Italien hineinzoomt und wieder herauszoomt
- **THEN** erscheint auf keiner Zoomstufe eine Gruppe, und Vesuv, Ätna und Stromboli bleiben einzelne Marker

#### Scenario: Keine Daten aller Vulkane beim Start
- **WHEN** der Nutzer die Weltkarte im Modus „Bekannteste Vulkane“ öffnet und bedient
- **THEN** lädt die Anwendung die Daten aller Vulkane nicht

### Requirement: Modus „Alle Vulkane“
Im Modus „Alle Vulkane“ SHALL die Karte alle Vulkane zeigen, mit Gruppen nach `volcano-clusters`. Die bekanntesten Vulkane SHALL in diesem Modus wie alle anderen Vulkane behandelt werden.

#### Scenario: Alle Vulkane mit Gruppen
- **WHEN** der Nutzer in der Weltansicht in den Modus „Alle Vulkane“ wechselt
- **THEN** zeigt die Karte Gruppen mit Anzahl, und die Summe aller Anzahlen und einzelnen Marker entspricht der Gesamtzahl der Vulkane

### Requirement: Schalter „Alle Vulkane“
Die Weltkarte SHALL einen Schalter „Alle Vulkane“ (englisch: „All volcanoes“) anbieten, der zwischen den beiden Modi wechselt. Ausgeschaltet gilt „Bekannteste Vulkane“, eingeschaltet „Alle Vulkane“. Der Schalter SHALL im Abschnitt „Ansicht“ der Kartenoptionen stehen (siehe `map-options`) und neben der Beschriftung die Anzahl der gezeigten Vulkane nennen („50 bekannteste“ bzw. die Gesamtzahl). Er SHALL per Tastatur erreichbar und per Leertaste schaltbar sein, seinen Zustand für Screenreader nennen und eine Zielfläche von mindestens 24 × 24 CSS-Pixeln haben. Der Wechsel SHALL die aktuelle Kartenansicht (Mittelpunkt und Zoom) beibehalten. Der gewählte Modus SHALL für die Dauer der Sitzung erhalten bleiben, auch nach einem Wechsel in einen anderen Tab.

#### Scenario: Zurück zu den bekanntesten Vulkanen
- **WHEN** der Nutzer im Modus „Alle Vulkane“ den Schalter ausschaltet
- **THEN** verschwinden alle Gruppen, die Karte zeigt wieder die 50 bekanntesten Vulkane einzeln, und Mittelpunkt und Zoom bleiben gleich

#### Scenario: Schalter per Tastatur
- **WHEN** der Nutzer die Kartenoptionen öffnet, den Schalter mit der Tabulatortaste fokussiert und die Leertaste drückt
- **THEN** wechselt die Karte in den Modus „Alle Vulkane“, und ein Screenreader nennt den Schalter als eingeschaltet

#### Scenario: Schalter in den Kartenoptionen
- **WHEN** der Nutzer die Kartenoptionen öffnet
- **THEN** steht der Schalter „Alle Vulkane“ im Abschnitt „Ansicht“ vor den Abschnitten „Ebenen“ und „Legende“

#### Scenario: Modus bleibt in der Sitzung
- **WHEN** der Nutzer „Alle Vulkane“ einschaltet, zu den Einstellungen wechselt und zur Karte zurückkehrt
- **THEN** ist der Schalter weiterhin eingeschaltet, und die Karte zeigt alle Vulkane

### Requirement: Laden aller Vulkane bei Bedarf
Die Daten aller Vulkane SHALL erst beim ersten Einschalten von „Alle Vulkane“ in einer Sitzung geladen werden. Solange sie laden, SHALL ein Hinweis „Vulkane werden geladen …“ erscheinen, den Screenreader ansagen, und die Karte SHALL weiter die bekanntesten Vulkane zeigen. Lassen sich die Daten nicht laden, SHALL ein Hinweis erscheinen, den Screenreader ansagen, und der Schalter SHALL in den ausgeschalteten Zustand zurückkehren. Ein erneutes Einschalten SHALL einen neuen Ladeversuch starten. Einmal geladene Daten SHALL für die Sitzung erhalten bleiben; erneutes Umschalten SHALL sie nicht noch einmal laden.

#### Scenario: Erstes Einschalten
- **WHEN** der Nutzer „Alle Vulkane“ zum ersten Mal einschaltet
- **THEN** erscheint „Vulkane werden geladen …“, und sobald die Daten da sind, zeigt die Karte alle Vulkane mit Gruppen

#### Scenario: Daten nicht erreichbar
- **WHEN** die Daten aller Vulkane nicht geladen werden können
- **THEN** erscheint ein Hinweis, der Schalter ist wieder aus, und die Karte zeigt weiter die 50 bekanntesten Vulkane

#### Scenario: Erneutes Umschalten
- **WHEN** der Nutzer „Alle Vulkane“ aus- und wieder einschaltet
- **THEN** zeigt die Karte sofort alle Vulkane, ohne die Daten neu zu laden

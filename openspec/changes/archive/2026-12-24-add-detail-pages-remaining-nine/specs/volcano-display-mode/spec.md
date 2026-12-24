## MODIFIED Requirements

### Requirement: Die 50 bekanntesten Vulkane
Die Anwendung SHALL eine kuratierte Liste der 50 bekanntesten Vulkane der Erde enthalten. Die Liste SHALL alle Vulkane der Startauswahl (siehe `volcano-markers`) und 25 weitere bekannte Vulkane umfassen. Sie SHALL Vulkane auf allen Kontinenten einschließlich der Antarktis enthalten. Jeder Vulkan der Liste SHALL einen Kurz-Steckbrief haben: Name, Land bzw. Region, Vulkantyp, Höhe, Aktivitätsstatus und letzter bekannter Ausbruch. Die Fakten SHALL dem GVP entsprechen, wie bei allen anderen Vulkanen. Der Name SHALL auf Deutsch und Englisch in der jeweils üblichen Form vorliegen (z. B. „Kamerunberg“ bzw. „Mount Cameroon“). Jeder Vulkan der Liste SHALL dieselbe dauerhafte Kennung tragen wie im Modus „Alle Vulkane“. Jeder Vulkan der Liste SHALL eine fertige Detailseite haben (siehe `detail-page-workshop`).

#### Scenario: Umfang der Liste
- **WHEN** die Liste der bekanntesten Vulkane vorliegt
- **THEN** enthält sie genau 50 Vulkane, darunter alle 25 der Startauswahl, und mindestens einen auf jedem Kontinent einschließlich der Antarktis

#### Scenario: Weiterer bekannter Vulkan
- **WHEN** der Nutzer auf Englisch den Marker des Kamerunbergs öffnet
- **THEN** zeigt die Vorschau „Mount Cameroon“ mit Land, Typ, Höhe, Status und letztem Ausbruch auf Englisch und dem Link „Learn more“ zur Detailseite

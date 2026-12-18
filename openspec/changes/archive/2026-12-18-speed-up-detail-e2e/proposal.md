## Why

Die ganze E2E-Suite dauert inzwischen 7,5 bis 8,6 Minuten. Den größten Teil kostet die Browserprüfung der Detailseiten: Jede fertige Seite läuft mit axe-Prüfung auf Desktop, Tablet und Smartphone, heute 36 Läufe bei zwölf Seiten. Unter dieser Last brechen axe-Prüfungen an der Zeitgrenze ab, und mit jeder neuen Seite kommen drei langsame Läufe dazu, bei 50 Seiten wären es 150.

## What Changes

- **Desktop:** Jede fertige Detailseite läuft weiter vollständig: Direktaufruf, Hauptüberschrift, keine Konsolenfehler, axe-Prüfung, kein waagrechtes Scrollen.
- **Smartphone:** Jede fertige Detailseite läuft weiter, aber ohne axe-Prüfung: Direktaufruf, Hauptüberschrift, keine Konsolenfehler, kein waagrechtes Scrollen. Waagrechtes Scrollen hängt vom Inhalt ab, etwa von langen Namen wie „Eyjafjallajökull“ oder langen Beschriftungen, und die Prüfung ist schnell.
- **axe auf Smartphone und Tablet:** nur noch für eine feste Stichprobe von Seiten, die jede genutzte Querschnitt-Vorlage und jedes besondere Material (Eis, Wasser, Meer) mindestens einmal enthält. Anfangs Santorin, Eyjafjallajökull und Reykjanes.
- **Tablet:** nur noch die Stichprobe, vollständig geprüft.
- Eine neue Seite braucht weiter keinen neuen Testcode. Die Suite wächst je neuer Seite um einen vollständigen und einen leichten Lauf statt um drei vollständige.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `detail-page-workshop`: Neue Anforderung „Browserprüfung jeder Detailseite“. Sie legt fest, was die Werkstatt für jede fertige Seite im Browser prüft und auf welchen Bildschirmgrößen.

Die Anforderung „Detailseite barrierefrei und responsiv“ in `volcano-detail-page` bleibt unverändert: Jede Seite muss weiter auf allen drei Größen ohne axe-Verstöße sein. Es ändert sich nur, wie oft das automatisch nachgewiesen wird.

## Impact

- **Tests:** `e2e/volcano-detail.spec.ts`, Beschreibung „Detailseite barrierefrei und responsiv“. Kein App-Code ändert sich.
- **Laufzeit:** Statt 36 axe-Läufen der Detailseiten sind es 18 (12 Desktop, je 3 Tablet und Smartphone) plus 12 leichte Läufe auf dem Smartphone.
- **Werkstatt-Ablauf:** Nutzt eine neue Seite eine Vorlage oder ein Material, das die Stichprobe noch nicht enthält, kommt die Seite in die Stichprobe.

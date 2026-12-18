## ADDED Requirements

### Requirement: Browserprüfung jeder Detailseite
Jede fertige Detailseite SHALL automatisch im Browser geprüft werden, ohne dass für eine neue Seite neuer Testcode nötig ist.
- Auf dem Desktop SHALL jede Seite per Direktaufruf ihre Hauptüberschrift zeigen, ohne Konsolenfehler laden, die axe-Prüfung (WCAG 2.1 A/AA) ohne Verstöße bestehen und ohne waagrechtes Scrollen bleiben.
- Auf dem Smartphone (375 px Breite) SHALL jede Seite per Direktaufruf ihre Hauptüberschrift zeigen, ohne Konsolenfehler laden und ohne waagrechtes Scrollen bleiben.
- Auf Smartphone und Tablet SHALL zusätzlich eine feste Stichprobe von Seiten die axe-Prüfung ohne Verstöße bestehen; auf dem Tablet SHALL die Stichprobe außerdem ohne waagrechtes Scrollen bleiben. Die Stichprobe SHALL jede Querschnitt-Vorlage, die eine fertige Seite nutzt, und jedes Material eines Querschnitts mindestens einmal enthalten.
- Jede Seite der Stichprobe SHALL eine fertige Detailseite sein.

#### Scenario: Neue Seite ohne neuen Testcode
- **WHEN** eine neue Detailseite in die Liste der fertigen Seiten kommt
- **THEN** wird sie auf dem Desktop vollständig und auf dem Smartphone ohne axe-Prüfung geprüft, ohne dass ein Test geändert wird

#### Scenario: Waagrechtes Scrollen auf dem Smartphone
- **WHEN** eine fertige Detailseite, die nicht zur Stichprobe gehört, bei 375 px Breite breiter als das Fenster ist
- **THEN** schlägt die Prüfung fehl und nennt die Seite

#### Scenario: Stichprobe auf Tablet und Smartphone
- **WHEN** die Prüfung auf Tablet und Smartphone läuft
- **THEN** besteht jede Seite der Stichprobe die axe-Prüfung, und die Stichprobe enthält eine Seite mit Caldera, eine mit Schichtvulkan und Eis und eine mit Vulkanfeld

#### Scenario: Seite aus der Stichprobe entfernt
- **WHEN** die Stichprobe eine Seite nennt, die keine fertige Detailseite ist
- **THEN** schlägt die Prüfung fehl und nennt die Kennung

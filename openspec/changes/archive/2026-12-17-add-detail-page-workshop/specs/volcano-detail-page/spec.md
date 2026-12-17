## MODIFIED Requirements

### Requirement: Entstehung mit Mini-Karte
Der Abschnitt „Entstehung“ SHALL erklären, warum es an dieser Stelle einen Vulkan gibt. Er SHALL eine Mini-Karte der Region mit den Plattengrenzen, der Bewegungsrichtung der Platten und der Lage des Vulkans enthalten. Küstenlinien, Plattengrenzen und die Lage der Vulkane SHALL auf echten Geodaten beruhen, deren Herkunft unter „Quellen“ steht. Die Mini-Karte SHALL für jeden Vulkan nach denselben Regeln entstehen (siehe `detail-page-workshop`). Die Mini-Karte SHALL eine Textalternative haben, die ihre Aussage wiedergibt. Ihre Beschriftungen SHALL der aktuellen Sprache folgen.

#### Scenario: Mini-Karte Ägäis
- **WHEN** der Nutzer den Abschnitt „Entstehung“ von Santorin ansieht
- **THEN** zeigt die Mini-Karte die Ägäis mit der Grenze zwischen Afrikanischer und Ägäischer Platte, einem Pfeil für die Bewegungsrichtung und der Lage von Santorin

### Requirement: Beschrifteter Querschnitt
Der Abschnitt „Aufbau“ SHALL einen Querschnitt des Vulkans mit seinen wichtigsten Teilen zeigen. Der Querschnitt SHALL auf der Vorlage für den Vulkantyp beruhen (siehe `detail-page-workshop`) und darf sie für den Vulkan anpassen. Bei Santorin SHALL er mindestens Magmakammer, Caldera, Calderawand, Kameni-Inseln und Meer zeigen. Jeder Teil SHALL sich auswählen lassen, per Zeiger, Touch und Tastatur. Die Auswahl SHALL den Teil im Bild hervorheben und eine kurze Erklärung neben bzw. unter dem Bild zeigen. Die Hervorhebung SHALL nicht nur über Farbe erkennbar sein. Ohne Auswahl SHALL der erste Teil gewählt sein. Alle Teile mit ihren Erklärungen SHALL auch für Screenreader erreichbar sein.

#### Scenario: Teil per Tastatur wählen
- **WHEN** der Nutzer per Tastatur „Magmakammer“ wählt
- **THEN** ist die Magmakammer im Querschnitt hervorgehoben, und ihre Erklärung wird angezeigt

#### Scenario: Querschnitt aus Vorlage
- **WHEN** der Nutzer den Abschnitt „Aufbau“ von Santorin ansieht
- **THEN** zeigt der Querschnitt die Teile der Caldera-Vorlage, ergänzt um die Kameni-Inseln, und ein Hinweis nennt, dass die Höhen überhöht und nicht maßstabsgetreu sind

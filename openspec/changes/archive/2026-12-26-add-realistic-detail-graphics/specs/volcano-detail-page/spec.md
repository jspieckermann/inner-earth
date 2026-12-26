## MODIFIED Requirements

### Requirement: Entstehung mit Mini-Karte
Der Abschnitt „Entstehung“ SHALL erklären, warum es an dieser Stelle einen Vulkan gibt. Er SHALL eine Mini-Karte der Region mit den Plattengrenzen, der Bewegungsrichtung der Platten und der Lage des Vulkans enthalten. Der Hintergrund der Karte SHALL ein schattiertes, natürlich eingefärbtes Relief von Land und Meeresboden sein. Relief, Küstenlinien, Plattengrenzen und die Lage der Vulkane SHALL auf echten Geodaten beruhen, deren Herkunft unter „Quellen“ steht. Land unter dem Meeresspiegel, das nicht mit dem Meer verbunden ist, SHALL als Land erscheinen. Linien, Symbole und Beschriftungen SHALL auf jedem Untergrund lesbar bleiben. Die Mini-Karte SHALL für jeden Vulkan nach denselben Regeln entstehen (siehe `detail-page-workshop`). Die Mini-Karte SHALL eine Textalternative haben, die ihre Aussage wiedergibt. Ihre Beschriftungen SHALL der aktuellen Sprache folgen.

#### Scenario: Mini-Karte Ägäis
- **WHEN** der Nutzer den Abschnitt „Entstehung“ von Santorin ansieht
- **THEN** zeigt die Mini-Karte die Ägäis mit der Grenze zwischen Afrikanischer und Ägäischer Platte, einem Pfeil für die Bewegungsrichtung und der Lage von Santorin

#### Scenario: Relief von Land und Meeresboden
- **WHEN** der Nutzer die Mini-Karte des Fuji ansieht
- **THEN** sieht er die Gebirge von Honshu und den Sagamigraben als schattiertes Relief, und Plattengrenzen, Vulkane und Beschriftungen sind darauf klar zu erkennen

#### Scenario: Senke unter dem Meeresspiegel
- **WHEN** der Nutzer die Mini-Karte des Erta Ale ansieht
- **THEN** erscheint die Afar-Senke als Land und nicht als Meer

### Requirement: Beschrifteter Querschnitt
Der Abschnitt „Aufbau“ SHALL einen Querschnitt des Vulkans mit seinen wichtigsten Teilen zeigen. Der Querschnitt SHALL auf der Vorlage für den Vulkantyp beruhen (siehe `detail-page-workshop`) und darf sie für den Vulkan anpassen. Gestein, Schichten, erstarrte Lava, Magma, Wasser und Eis SHALL jeweils mit einer realistischen, detaillierten Oberfläche gezeigt werden, an der sie sich auch ohne Farbe unterscheiden lassen. Die Schichten eines Kegels SHALL dem Hang folgen. Aneinandergrenzende Teile SHALL eine sichtbare Grenze haben. Bei Santorin SHALL er mindestens Magmakammer, Caldera, Calderawand, Kameni-Inseln und Meer zeigen. Jeder Teil SHALL sich auswählen lassen, per Zeiger, Touch und Tastatur. Die Auswahl SHALL den Teil im Bild hervorheben und eine kurze Erklärung neben bzw. unter dem Bild zeigen. Die Hervorhebung SHALL nicht nur über Farbe erkennbar sein. Ohne Auswahl SHALL der erste Teil gewählt sein. Alle Teile mit ihren Erklärungen SHALL auch für Screenreader erreichbar sein.

#### Scenario: Teil per Tastatur wählen
- **WHEN** der Nutzer per Tastatur „Magmakammer“ wählt
- **THEN** ist die Magmakammer im Querschnitt hervorgehoben, und ihre Erklärung wird angezeigt

#### Scenario: Querschnitt aus Vorlage
- **WHEN** der Nutzer den Abschnitt „Aufbau“ von Santorin ansieht
- **THEN** zeigt der Querschnitt die Teile der Caldera-Vorlage, ergänzt um die Kameni-Inseln, und ein Hinweis nennt, dass die Höhen überhöht und nicht maßstabsgetreu sind

#### Scenario: Teil im Bild wählen
- **WHEN** der Nutzer im Querschnitt des Eyjafjallajökull auf den Gletscher tippt
- **THEN** umschließt die Hervorhebung genau das gezeichnete Eis, und die Erklärung zum Gletscher erscheint

#### Scenario: Zwei Teile aus Schichten
- **WHEN** der Nutzer den Querschnitt des Fuji ansieht
- **THEN** folgen die Schichten dem Hang, und die Grenze zwischen den jüngeren Schichten und den älteren Vulkanen darunter ist zu sehen

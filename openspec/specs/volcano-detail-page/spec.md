# volcano-detail-page Specification

## Purpose

Die Vulkan-Detailseite erklärt einen Vulkan in einem festen Aufbau aus 12 Abschnitten. Sie verknüpft ihn mit dem Grundlagenwissen und belegt ihre Aussagen mit Quellen. Die erste vollständige Seite ist Santorin.

## Requirements

### Requirement: Detailseite aufrufen
Für jeden Vulkan mit fertiger Detailseite SHALL die Adresse `/volcano/<kennung>` die Detailseite zeigen. Das sind Santorin (`/volcano/santorini`), Vesuv (`/volcano/vesuvius`), Campi Flegrei (`/volcano/campi-flegrei`), Ätna (`/volcano/etna`), Stromboli (`/volcano/stromboli`), Hekla (`/volcano/hekla`), Eyjafjallajökull (`/volcano/eyjafjallajokull`), Teide (`/volcano/teide`), Laacher See (`/volcano/laacher-see`), Grímsvötn (`/volcano/grimsvotn`), Reykjanes (`/volcano/reykjanes`), La Palma (`/volcano/la-palma`), Mount St. Helens (`/volcano/mount-st-helens`), Mount Rainier (`/volcano/rainier`), Yellowstone (`/volcano/yellowstone`), Popocatépetl (`/volcano/popocatepetl`), Mauna Loa (`/volcano/mauna-loa`), Kīlauea (`/volcano/kilauea`), Novarupta (`/volcano/novarupta`), Krakatau (`/volcano/krakatau`), Merapi (`/volcano/merapi`), Tambora (`/volcano/tambora`), Pinatubo (`/volcano/pinatubo`), Mayon (`/volcano/mayon`), Taal (`/volcano/taal`), Agung (`/volcano/agung`), Cotopaxi (`/volcano/cotopaxi`), Chimborazo (`/volcano/chimborazo`), Nevado del Ruiz (`/volcano/ruiz-nevado-del`), Ojos del Salado (`/volcano/ojos-del-salado`), Villarrica (`/volcano/villarrica`), Fuego (`/volcano/fuego`) Arenal (`/volcano/arenal`), Kilimandscharo (`/volcano/kilimanjaro`), Nyiragongo (`/volcano/nyiragongo`), Erta Ale (`/volcano/erta-ale`), Kamerunberg (`/volcano/cameroon`) Piton de la Fournaise (`/volcano/fournaise-piton-de-la`), Fuji (`/volcano/fuji`), Sakurajima (`/volcano/aira`) und Kljutschewskaja Sopka (`/volcano/klyuchevskoy`). Die Seite SHALL aus dem Link „Mehr erfahren“ der Vorschau-Karte und per Direktaufruf erreichbar sein. Sie SHALL oben einen Link „Zurück zur Weltkarte“ (englisch: „Back to world map“) anbieten. Nach der Rückkehr SHALL die Weltkarte Ansicht, Anzeigemodus und Ebenen der Sitzung beibehalten. Die Hauptüberschrift (`h1`) der Seite SHALL der Name des Vulkans in der aktuellen Sprache sein.

#### Scenario: Aus der Vorschau-Karte
- **WHEN** der Nutzer in der Vorschau-Karte von Santorin „Mehr erfahren“ wählt
- **THEN** öffnet sich `/volcano/santorini`, und die Hauptüberschrift lautet „Santorin“

#### Scenario: Zurück zur Karte
- **WHEN** der Nutzer auf der Detailseite „Zurück zur Weltkarte“ wählt
- **THEN** zeigt die Weltkarte denselben Anzeigemodus und dieselben Ebenen wie vor dem Öffnen der Detailseite

### Requirement: Fester Aufbau
Jede Detailseite SHALL diese Abschnitte in dieser Reihenfolge enthalten, jeden mit einer Überschrift der zweiten Ebene:

| # | Deutsch | Englisch |
|---|---|---|
| 1 | Kopfbereich (ohne eigene Abschnittsüberschrift) | Header (no section heading of its own) |
| 2 | „Steckbrief“ | „Profile“ |
| 3 | „Das Wichtigste in 30 Sekunden“ | „The essentials in 30 seconds“ |
| 4 | „Entstehung“ | „How it formed“ |
| 5 | „Aufbau“ | „Structure“ |
| 6 | „Ausbruchsgeschichte“ | „Eruption history“ |
| 7 | „Berühmter Ausbruch“ | „Famous eruption“ |
| 8 | „Vulkan & Mensch“ | „Volcano & people“ |
| 9 | „Heute“ | „Today“ |
| 10 | „Besuchen“ | „Visiting“ |
| 11 | „Wusstest du?“ | „Did you know?“ |
| 12 | „Quellen“ | „Sources“ |

„Das Wichtigste in 30 Sekunden“ SHALL 3 bis 5 Stichpunkte enthalten, „Wusstest du?“ 2 bis 3 Fakten. Die Seite SHALL keine eigene Inhaltsübersicht haben.

#### Scenario: Abschnitte vollständig
- **WHEN** der Nutzer die Detailseite von Santorin auf Deutsch öffnet
- **THEN** stehen die elf Abschnittsüberschriften von „Steckbrief“ bis „Quellen“ in der genannten Reihenfolge auf der Seite

### Requirement: Kopfbereich
Der Kopfbereich SHALL ein großes Bild des Vulkans, den Namen, das Land bzw. die Region und eine Kurzbeschreibung in einem Satz zeigen. Die Kurzbeschreibung SHALL derselbe Satz wie der Kurztext des Vulkans in der Startauswahl sein. Das Bild SHALL einen Alternativtext in der aktuellen Sprache haben, der das Motiv beschreibt. Am Bild oder direkt darunter SHALL ein kurzer Bildnachweis mit Urheber bzw. Quelle stehen. Auf dem Smartphone SHALL das Bild die volle Breite einnehmen, ohne seitlich abgeschnitten zu werden.

#### Scenario: Kopfbild mit Nachweis
- **WHEN** der Nutzer die Detailseite von Santorin öffnet
- **THEN** sieht er ein Bild von Santorin mit beschreibendem Alternativtext, darunter einen Bildnachweis, den Namen „Santorin“, „Griechenland“ und die Kurzbeschreibung

### Requirement: Steckbrief
Der Steckbrief SHALL Höhe, Vulkantyp, Aktivitätsstatus, letzten bekannten Ausbruch, Lage als Koordinaten und die Plattensituation in einem kurzen Satz zeigen. Höhe, Typ, Status und letzter Ausbruch SHALL dieselben Werte und Formate haben wie in der Vorschau-Karte (siehe `volcano-preview`). Der Status SHALL als Text mit kurzer Erklärung und zusätzlich mit derselben Farbe und Form wie der Marker erscheinen. Koordinaten SHALL in Grad mit Himmelsrichtung im Zahlenformat der aktuellen Sprache erscheinen (z. B. „36,40° N, 25,40° O“ bzw. „36.40° N, 25.40° E“).

#### Scenario: Steckbrief Santorin
- **WHEN** der Nutzer die Detailseite von Santorin auf Deutsch öffnet
- **THEN** nennt der Steckbrief „Caldera“, „367 m“, den Status „Schlummernd“ mit Erklärung, den letzten Ausbruch 1950, die Koordinaten und die Lage über der Zone, in der die Afrikanische Platte unter die Ägäische Platte abtaucht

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

### Requirement: Ausbruchsgeschichte
Der Abschnitt „Ausbruchsgeschichte“ SHALL eine Zeitleiste der wichtigsten Ausbrüche zeigen, chronologisch von alt nach jung. Jeder Eintrag SHALL Zeitpunkt und einen kurzen Satz enthalten. Zeitpunkte vor unserer Zeitrechnung SHALL als „v. Chr.“ bzw. „BCE“ erscheinen, ungefähre Angaben mit „um“ bzw. „c.“. Der jüngste Eintrag SHALL zum letzten bekannten Ausbruch im Steckbrief passen.

#### Scenario: Zeitleiste Santorin
- **WHEN** der Nutzer die Ausbruchsgeschichte von Santorin auf Englisch ansieht
- **THEN** beginnt die Zeitleiste mit der minoischen Eruption, angegeben mit „c.“ und „BCE“, und endet mit dem Ausbruch von 1950

### Requirement: Verlinkte Wissens-Brücken
Eine Detailseite SHALL mindestens zwei Wissens-Brücken enthalten. Das sind hervorgehobene Kästen „Mehr verstehen“ (englisch: „Learn more“), die einen allgemeinen Begriff am konkreten Vulkan erklären und das zugehörige Grundlagenthema nennen. Jede Brücke SHALL auf das Kapitel im Bereich Vulkanwissen verlinken, das den Begriff erklärt. Erklärt ein einzelner Abschnitt des Kapitels den Begriff, SHALL der Link zu diesem Abschnitt führen. Dasselbe Thema SHALL auf allen Detailseiten gleich heißen.

#### Scenario: Brücke Caldera
- **WHEN** der Nutzer auf der Detailseite von Santorin im Kasten „Mehr verstehen“, der am Beispiel Santorin erklärt, was eine Caldera ist, das Thema „Vulkantypen“ wählt
- **THEN** öffnet sich das Kapitel „Vulkantypen“ am Abschnitt „Caldera und Supervulkan: der eingestürzte Riese“

#### Scenario: Brücke mit fertigem Kapitel
- **WHEN** der Nutzer auf der Detailseite des Chimborazo in der Brücke zum Äquator das Thema „Aufbau der Erde“ wählt
- **THEN** öffnet sich das Kapitel „Die Erde von innen“, das auch erklärt, warum die Erde am Äquator dicker ist

#### Scenario: Brücke in einen Abschnitt
- **WHEN** der Nutzer auf der Detailseite des Yellowstone in der Brücke „Hotspots“ das Thema „Plattentektonik“ wählt
- **THEN** öffnet sich das Kapitel „Wie entsteht ein Vulkan?“ am Abschnitt „Über einem Hotspot“

#### Scenario: Brücke zur Ausbruchsstärke
- **WHEN** der Nutzer auf der Detailseite des Taupō in der Brücke „Was ist ein Supervulkan?“ das Thema „Ausbruchsstärke“ wählt
- **THEN** öffnet sich das Kapitel „Wie ein Vulkan ausbricht“ am Abschnitt „Wie stark ist ein Ausbruch?“

#### Scenario: Keine offene Brücke zur Plattentektonik
- **WHEN** der Nutzer eine beliebige Detailseite mit einer Brücke zum Thema „Plattentektonik“ öffnet
- **THEN** ist das Thema verlinkt und nicht mit „Artikel folgt“ gekennzeichnet

#### Scenario: Keine offene Brücke zu Vulkantypen und Ausbrüchen
- **WHEN** der Nutzer eine beliebige Detailseite mit einer Brücke zum Thema „Vulkantypen“, „Ausbruchsarten“ oder „Ausbruchsstärke“ öffnet
- **THEN** ist das Thema verlinkt und nicht mit „Artikel folgt“ gekennzeichnet

#### Scenario: Brücke zur Überwachung
- **WHEN** der Nutzer auf der Detailseite des Agung in der Brücke „Wie man Vulkane überwacht“ das Thema „Vulkanüberwachung“ wählt
- **THEN** öffnet sich das Kapitel „Gefahren & Schutz“ am Abschnitt „Wie Vulkane überwacht werden“

#### Scenario: Keine Brücke ohne Link
- **WHEN** der Nutzer eine beliebige Detailseite öffnet
- **THEN** ist das Thema jeder Wissens-Brücke verlinkt

### Requirement: Abschnitt „Heute“
Der Abschnitt „Heute“ SHALL Überwachung, jüngere Aktivität und Gefahren beschreiben. Er SHALL ein Stand-Datum im Datumsformat der aktuellen Sprache nennen und einen Link zur zuständigen Überwachungsstelle bieten. Er SHALL keine Live-Daten oder Warnstufen anzeigen und darauf hinweisen, dass aktuelle Warnungen bei der Überwachungsstelle bzw. den Behörden zu finden sind.

#### Scenario: Stand und Überwachungsstelle
- **WHEN** der Nutzer den Abschnitt „Heute“ von Santorin liest
- **THEN** sieht er ein Stand-Datum, einen Link zur Überwachungsstelle und den Hinweis auf aktuelle Warnungen bei den Behörden

### Requirement: Quellen
Der Abschnitt „Quellen“ SHALL die Herkunft der Fakten und aller Bilder der Seite nennen: Titel, Herausgeber bzw. Urheber und, wo vorhanden, Link und Lizenz. Gibt es zur Lizenz einen Lizenztext im Netz, SHALL die Lizenz darauf verlinken. Er SHALL das Datum „zuletzt geprüft“ (englisch: „Last checked“) im Datumsformat der aktuellen Sprache nennen. Links zu externen Seiten SHALL als extern erkennbar sein und sich in einem neuen Tab öffnen. Die Liste der Quellen SHALL sich auf- und zuklappen lassen, per Zeiger, Touch und Tastatur, und beim Öffnen der Seite zugeklappt sein. Die Überschrift „Quellen“ SHALL auch im zugeklappten Zustand sichtbar sein.

#### Scenario: Quellen zugeklappt
- **WHEN** der Nutzer die Detailseite von Santorin öffnet
- **THEN** ist die Überschrift „Quellen“ sichtbar, die Liste der Quellen aber zugeklappt

#### Scenario: Quellen Santorin
- **WHEN** der Nutzer den Abschnitt „Quellen“ von Santorin auf Deutsch aufklappt
- **THEN** sieht er mindestens das Global Volcanism Program als Quelle, den Nachweis des Kopfbilds mit Lizenz und „zuletzt geprüft“ mit einem Datum wie „17. Dezember 2026“

#### Scenario: Lizenz als Link
- **WHEN** der Nutzer die Quellen des Vesuv aufklappt
- **THEN** ist die Lizenz des Kopfbilds ein externer Link zum Lizenztext, der sich in einem neuen Tab öffnet

### Requirement: Zweisprachiger Inhalt
Alle Texte, Beschriftungen, Alternativtexte und Datumsangaben der Detailseite SHALL auf Deutsch und Englisch vorliegen und dem Sprachwechsel ohne Neuladen folgen. Die Texte SHALL sich in einfacher Sprache an Laien ab etwa 12 Jahren richten und Fachbegriffe beim ersten Auftreten erklären.

#### Scenario: Sprachwechsel auf der Detailseite
- **WHEN** der Nutzer auf der Detailseite von Santorin die Sprache auf Englisch stellt
- **THEN** lauten Hauptüberschrift „Santorini“ und Abschnittsüberschriften „Profile“ bis „Sources“

### Requirement: Detailseite barrierefrei und responsiv
Die Detailseite SHALL ohne Verstöße durch eine automatisierte axe-Prüfung (WCAG 2.1 A/AA) laufen, auf Smartphone, Tablet und Desktop. Sie SHALL bei 375 px Breite ohne waagrechtes Scrollen lesbar sein. Die Überschriftenebenen SHALL lückenlos sein. Illustrationen SHALL ohne Animation auskommen oder „Bewegung reduzieren“ beachten.

#### Scenario: Smartphone
- **WHEN** die Detailseite von Santorin in einem Fenster mit 375 px Breite geöffnet wird
- **THEN** lässt sich die Seite ohne waagrechtes Scrollen lesen, und die axe-Prüfung meldet keine Verstöße

### Requirement: Detailseiten Süditalien
Vesuv, Campi Flegrei, Ätna und Stromboli SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung im Rahmen der Plattentektonik Süditaliens erklären. Wo die Wissenschaft uneins ist, etwa bei der Ursache des Ätna, SHALL der Text das offen sagen, statt eine Erklärung als gesichert darzustellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Vesuv mit Monte Somma
- **WHEN** der Nutzer `/volcano/vesuvius` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Vesuv“, alle Abschnitte des festen Aufbaus, und der Querschnitt enthält Magmakammer, Schlot und den Monte Somma als eigenen Teil

#### Scenario: Campi Flegrei als Caldera
- **WHEN** der Nutzer `/volcano/campi-flegrei` öffnet
- **THEN** beruht der Querschnitt auf der Caldera-Vorlage, und der Abschnitt „Heute“ nennt die Bodenhebung (Bradyseismos) und die zuständige Überwachungsstelle

#### Scenario: Ätna
- **WHEN** der Nutzer `/volcano/etna` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Ätna“, und der Abschnitt „Entstehung“ nennt die offenen Fragen zu seiner Ursache, ohne eine Erklärung als gesichert darzustellen

#### Scenario: Stromboli als Inselvulkan
- **WHEN** der Nutzer `/volcano/stromboli` öffnet
- **THEN** zeigt der Querschnitt Meer und Meeresspiegel, und die Sciara del Fuoco ist ein eigener Teil

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/etna` öffnet
- **THEN** lautet die Hauptüberschrift „Etna“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

### Requirement: Detailseiten Nordatlantik und Mitteleuropa
Hekla, Eyjafjallajökull, Teide, Laacher See, Grímsvötn, Reykjanes und La Palma SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Hekla, Eyjafjallajökull, Grímsvötn und Reykjanes das Auseinanderdriften zweier Platten auf Island, bei Teide, La Palma und Laacher See die Lage mitten in einer Platte. Wo die Wissenschaft uneins ist, etwa bei der Frage nach einem Hotspot unter den Kanaren oder der Eifel, SHALL der Text das offen sagen, statt eine Erklärung als gesichert darzustellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Hekla auf dem Rücken
- **WHEN** der Nutzer `/volcano/hekla` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Hekla“, und die Mini-Karte zeigt die Plattengrenze durch Island mit Pfeilen, die auseinanderweisen

#### Scenario: Eyjafjallajökull unter dem Gletscher
- **WHEN** der Nutzer `/volcano/eyjafjallajokull` öffnet
- **THEN** zeigt der Querschnitt den Gletscher als eigenen Teil aus Eis, und die Ausbruchsgeschichte nennt den Ausbruch von 2010 und seine Folgen für den Flugverkehr

#### Scenario: Teide in der Caldera
- **WHEN** der Nutzer `/volcano/teide` öffnet
- **THEN** zeigt der Querschnitt Meer und Meeresspiegel, und die Caldera Las Cañadas ist ein eigener Teil

#### Scenario: Laacher See mit See
- **WHEN** der Nutzer `/volcano/laacher-see` öffnet
- **THEN** beruht der Querschnitt auf der Caldera-Vorlage, zeigt den See als eigenen Teil und keinen Meeresspiegel, und die Mini-Karte zeigt den Laacher See an seiner Lage in der Eifel

#### Scenario: Grímsvötn unter dem Vatnajökull
- **WHEN** der Nutzer `/volcano/grimsvotn` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Grímsvötn“, der Querschnitt beruht auf der Caldera-Vorlage und zeigt das Eis des Vatnajökull und den See darunter als eigene Teile, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Reykjanes bei Grindavík
- **WHEN** der Nutzer `/volcano/reykjanes` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Reykjanes“, die Mini-Karte zeigt die Plattengrenze über die Halbinsel, und die Ausbruchsgeschichte nennt die Ausbrüche bei Grindavík seit 2023

#### Scenario: La Palma 2021
- **WHEN** der Nutzer `/volcano/la-palma` öffnet
- **THEN** zeigt der Querschnitt Meer und Meeresspiegel und den Kegel von 2021 als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 2021

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/teide` öffnet
- **THEN** lautet die Hauptüberschrift „Teide“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

### Requirement: Detailseiten Nordamerika und Hawaii
Mount St. Helens, Mount Rainier, Yellowstone, Popocatépetl, Mauna Loa, Kīlauea und Novarupta SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Mount St. Helens und Mount Rainier das Abtauchen der Juan-de-Fuca-Platte, bei Popocatépetl das Abtauchen der Cocos-Platte, bei Novarupta das Abtauchen der Pazifischen Platte vor Alaska, bei Mauna Loa, Kīlauea und Yellowstone die Lage über einem Hotspot mitten in einer Platte. Wo die Wissenschaft uneins ist, etwa bei der Frage, wie tief der Ursprung des Yellowstone-Hotspots liegt, SHALL der Text das offen sagen, statt eine Erklärung als gesichert darzustellen. Aussagen über künftige Ausbrüche, etwa einen „überfälligen“ Ausbruch von Yellowstone, SHALL der Text nicht als Prognose machen. Er SHALL stattdessen auf die zuständige Überwachungsstelle verweisen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Mount St. Helens 1980
- **WHEN** der Nutzer `/volcano/mount-st-helens` öffnet
- **THEN** zeigt die Seite die Hauptüberschrift „Mount St. Helens“, der Querschnitt zeigt den nach Norden offenen Krater und den Lavadom darin als eigene Teile, und die Ausbruchsgeschichte nennt den Ausbruch vom 18. Mai 1980

#### Scenario: Kaskaden mit Subduktionszone
- **WHEN** der Nutzer `/volcano/rainier` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone vor der Küste mit Zacken nach Osten und Mount St. Helens als Nachbarn, der Querschnitt zeigt Gletscher als Teil aus Eis, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Yellowstone über dem Hotspot
- **WHEN** der Nutzer `/volcano/yellowstone` öffnet
- **THEN** zeigt die Mini-Karte Yellowstone an seiner Lage aus der Startauswahl und den Hotspot mit seiner Spur entlang der Snake River Plain, und der Querschnitt beruht auf der Caldera-Vorlage, zeigt keinen Meeresspiegel und zeigt das System aus heißem Wasser unter den Geysiren als eigenen Teil

#### Scenario: Popocatépetl bei Mexiko-Stadt
- **WHEN** der Nutzer `/volcano/popocatepetl` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone der Cocos-Platte und Iztaccíhuatl als Nachbarn, und der Abschnitt „Heute“ nennt die Nähe zu Mexiko-Stadt mit Stand-Datum

#### Scenario: Hawaii über dem Hotspot
- **WHEN** der Nutzer `/volcano/mauna-loa` oder `/volcano/kilauea` öffnet
- **THEN** zeigt die Mini-Karte die Inseln Hawaiis, den Hotspot unter der Südostküste der Insel Hawaiʻi und den Pfeil der Plattenbewegung nach Nordwesten, und der Querschnitt beruht auf der Schildvulkan-Vorlage und zeigt Meer und Meeresspiegel

#### Scenario: Kīlauea mit Halemaʻumaʻu
- **WHEN** der Nutzer `/volcano/kilauea` öffnet
- **THEN** zeigt der Querschnitt den Krater Halemaʻumaʻu als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 2018

#### Scenario: Novarupta 1912
- **WHEN** der Nutzer `/volcano/novarupta` öffnet
- **THEN** beruht der Querschnitt auf der Lavadom-Vorlage und zeigt die Ablagerungen im Valley of Ten Thousand Smokes als eigenen Teil, die Ausbruchsgeschichte nennt den Ausbruch von 1912 und den Einsturz des Katmai, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/kilauea` öffnet
- **THEN** lautet die Hauptüberschrift „Kīlauea“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

### Requirement: Detailseiten Südostasien
Krakatau, Merapi, Tambora, Pinatubo, Mayon, Taal und Agung SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Krakatau, Merapi, Tambora und Agung das Abtauchen der Australischen Platte unter die Sunda-Platte am Sundagraben, bei Pinatubo und Taal das Abtauchen am Manilagraben westlich von Luzon, bei Mayon das Abtauchen der Philippinischen Platte am Philippinengraben östlich davon. Wo die Zahlen der Quellen weit auseinandergehen, etwa bei den Todesopfern von Tambora 1815 und Krakatau 1883, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen, statt eine Zahl als gesichert darzustellen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen. Die Bedeutung der Vulkane für die Menschen vor Ort, etwa als heiliger Berg, SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Krakatau 1883
- **WHEN** der Nutzer `/volcano/krakatau` öffnet
- **THEN** zeigt die Mini-Karte die Sundastraße zwischen Sumatra und Java mit der Subduktionszone im Süden, Zacken nach Norden, der Querschnitt beruht auf der Caldera-Vorlage mit Meer und zeigt Anak Krakatau als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 1883 und den Flankenabbruch von Anak Krakatau 2018

#### Scenario: Merapi mit Lavadom
- **WHEN** der Nutzer `/volcano/merapi` öffnet
- **THEN** zeigt der Querschnitt den Lavadom am Gipfel und die Ablagerungen von Glutlawinen als eigene Teile, und der Abschnitt „Heute“ verweist mit Stand-Datum auf die zuständige indonesische Überwachungsstelle

#### Scenario: Tambora 1815
- **WHEN** der Nutzer `/volcano/tambora` öffnet
- **THEN** zeigt der Querschnitt die Gipfelcaldera von 1815 als eigenen Teil, und die Ausbruchsgeschichte nennt den Ausbruch von 1815 und das „Jahr ohne Sommer“ 1816

#### Scenario: Luzon zwischen zwei Gräben
- **WHEN** der Nutzer `/volcano/pinatubo`, `/volcano/taal` oder `/volcano/mayon` öffnet
- **THEN** zeigt die Mini-Karte Luzon mit dem Manilagraben im Westen und dem Philippinengraben im Osten, beide mit Zacken zur Insel hin, und die anderen beiden Vulkane als Nachbarn

#### Scenario: Pinatubo 1991
- **WHEN** der Nutzer `/volcano/pinatubo` öffnet
- **THEN** zeigt der Querschnitt den Kratersee in der Caldera von 1991 als Teil aus Wasser, und die Ausbruchsgeschichte nennt den Ausbruch vom Juni 1991

#### Scenario: Taal mit See
- **WHEN** der Nutzer `/volcano/taal` öffnet
- **THEN** zeigt der Querschnitt den Taalsee in der Caldera mit der Beschriftung „Seespiegel“ statt „Meeresspiegel“ und die Vulkaninsel im See als eigenen Teil, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Mayon und Agung mit Kurzbeschreibung
- **WHEN** der Nutzer `/volcano/mayon` oder `/volcano/agung` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, und die Ausbruchsgeschichte nennt bei Agung den Ausbruch von 1963

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/krakatau` öffnet
- **THEN** lautet die Hauptüberschrift „Krakatoa“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

### Requirement: Detailseiten Anden und Mittelamerika
Cotopaxi, Chimborazo, Nevado del Ruiz, Ojos del Salado, Villarrica, Fuego und Arenal SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Cotopaxi, Chimborazo, Nevado del Ruiz, Ojos del Salado und Villarrica das Abtauchen der Nazca-Platte unter den Westrand Südamerikas, bei Fuego und Arenal das Abtauchen der Cocos-Platte vor der Pazifikküste Mittelamerikas. Zeigt die Mini-Karte eine Plattengrenze ohne Zacken über Land, SHALL die Bildunterschrift sagen, dass das Plattenmodell dort stark vereinfacht. Wo die Zahlen der Quellen weit auseinandergehen, etwa bei den Todesopfern von Armero 1985 und des Fuego 2018 oder bei der Höhe des Ojos del Salado, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen, statt eine Zahl als gesichert darzustellen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen. Die Bedeutung der Vulkane für die Menschen vor Ort, etwa für die Mapuche am Villarrica, SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Ecuador mit zwei Vulkanen
- **WHEN** der Nutzer `/volcano/cotopaxi` oder `/volcano/chimborazo` öffnet
- **THEN** zeigt die Mini-Karte die Anden Ecuadors mit Cotopaxi und Chimborazo und die Subduktionszone vor der Küste mit Zacken zum Festland hin, und der Querschnitt zeigt den Gletscher am Gipfel als Teil aus Eis

#### Scenario: Cotopaxi und seine Schlammströme
- **WHEN** der Nutzer `/volcano/cotopaxi` öffnet
- **THEN** zeigt der Querschnitt die Ablagerungen von Schlammströmen als eigenen Teil, und der Abschnitt „Heute“ verweist mit Stand-Datum auf die zuständige Überwachungsstelle in Ecuador

#### Scenario: Chimborazo mit Kurzbeschreibung
- **WHEN** der Nutzer `/volcano/chimborazo` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, und die Seite erklärt, dass sein Gipfel der vom Erdmittelpunkt am weitesten entfernte Punkt der Erdoberfläche ist

#### Scenario: Armero 1985
- **WHEN** der Nutzer `/volcano/ruiz-nevado-del` öffnet
- **THEN** lautet die Hauptüberschrift „Nevado del Ruiz“, der Querschnitt zeigt den Gletscher als Teil aus Eis, und die Ausbruchsgeschichte nennt den Ausbruch vom November 1985 und den Schlammstrom, der Armero begrub

#### Scenario: Höchster Vulkan außerhalb der Vulkandaten-Kennung
- **WHEN** der Nutzer `/volcano/ojos-del-salado` öffnet
- **THEN** zeigt die Mini-Karte Ojos del Salado an seiner Lage als Hauptvulkan, auch wenn er in den Vulkandaten unter anderer Kennung steht, und der Text nennt ihn den höchsten Vulkan der Erde mit Herkunft der Höhenangabe

#### Scenario: Villarrica mit Lavasee
- **WHEN** der Nutzer `/volcano/villarrica` öffnet
- **THEN** zeigt der Querschnitt den Lavasee im Gipfelkrater und den Gletscher als eigene Teile, und der Kopfbereich zeigt eine Kurzbeschreibung

#### Scenario: Fuego 2018
- **WHEN** der Nutzer `/volcano/fuego` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone vor der Pazifikküste mit Zacken zum Festland hin und Acatenango und Agua als Nachbarn, und die Ausbruchsgeschichte nennt die Glutlawinen vom Juni 2018

#### Scenario: Arenal 1968 bis 2010
- **WHEN** der Nutzer `/volcano/arenal` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, und die Ausbruchsgeschichte nennt den Beginn der Ausbruchsphase 1968 und ihr Ende 2010

### Requirement: Detailseiten Afrika
Kilimandscharo, Nyiragongo, Erta Ale, Kamerunberg und Piton de la Fournaise SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: bei Nyiragongo und Kilimandscharo das Auseinanderbrechen Ostafrikas im Ostafrikanischen Graben, bei Erta Ale das Auseinanderdriften von Afrika und Arabien in der Afar-Senke, beim Kamerunberg die Kamerun-Linie fern jeder Plattengrenze und bei Piton de la Fournaise den Hotspot unter La Réunion. Wo die Ursache in der Fachwelt umstritten ist, etwa bei der Kamerun-Linie, SHALL der Text die Deutungen nennen, statt eine als gesichert darzustellen. Zeigt die Mini-Karte keine Plattengrenze, obwohl der Text von einem Graben spricht, SHALL die Bildunterschrift sagen, dass das Plattenmodell diesen Teil des Grabens nicht als Plattengrenze führt. Wo die Zahlen der Quellen weit auseinandergehen, etwa bei den Todesopfern am Nyiragongo 1977, 2002 und 2021, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen oder, wo es keine ständige gibt, die zuständige Stelle nennen und das sagen. Die Bedeutung der Vulkane für die Menschen vor Ort SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen, soweit die Vulkandaten welche führen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Kilimandscharo mit Gletschern
- **WHEN** der Nutzer `/volcano/kilimanjaro` öffnet
- **THEN** lautet die Hauptüberschrift „Kilimandscharo“, der Querschnitt zeigt die Gletscher am Gipfel als Teil aus Eis, und die Mini-Karte zeigt ihn mit Meru als Nachbarn

#### Scenario: Nyiragongo bei Goma
- **WHEN** der Nutzer `/volcano/nyiragongo` öffnet
- **THEN** zeigt der Querschnitt den Lavasee im Krater als eigenen Teil, die Mini-Karte zeigt die Plattengrenze im Graben mit Pfeilen, die von ihr weg zeigen, und Nyamulagira als Nachbarn, und die Ausbruchsgeschichte nennt die Lavaströme von 2002 und 2021 in Richtung Goma

#### Scenario: Erta Ale in der Afar-Senke
- **WHEN** der Nutzer `/volcano/erta-ale` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, der Querschnitt beruht auf der Vorlage für Schildvulkane und zeigt den Lavasee als eigenen Teil, und die Mini-Karte zeigt die Plattengrenze, an der Afrika und Arabien auseinanderdriften, mit Pfeilen, die von ihr weg zeigen

#### Scenario: Kamerunberg ohne Plattengrenze
- **WHEN** der Nutzer `/volcano/cameroon` öffnet
- **THEN** lautet die Hauptüberschrift „Kamerunberg“, der Kopfbereich zeigt eine Kurzbeschreibung, die Mini-Karte zeigt keine Plattengrenze, und die Ausbruchsgeschichte nennt die Ausbrüche von 1999 und 2000

#### Scenario: Piton de la Fournaise über dem Hotspot
- **WHEN** der Nutzer `/volcano/fournaise-piton-de-la` öffnet
- **THEN** zeigt der Kopfbereich eine Kurzbeschreibung, die Mini-Karte zeigt den Hotspot unter La Réunion mit Mauritius als älterem Teil seiner Spur, und der Querschnitt zeigt das Meer und die Caldera Enclos Fouqué als eigenen Teil

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/cameroon` öffnet
- **THEN** lautet die Hauptüberschrift „Mount Cameroon“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

### Requirement: Detailseiten Nordwestpazifik
Fuji, Sakurajima und Kljutschewskaja Sopka SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Jede Seite SHALL ihre eigene Entstehung erklären: beim Fuji die Lage dort, wo drei Platten zusammentreffen, bei Sakurajima das Abtauchen der Philippinischen Platte vor Kyushu und die Caldera von Aira, bei der Kljutschewskaja Sopka das Abtauchen der Pazifischen Platte vor Kamtschatka am Nordende des Grabens. Die Seite zu Sakurajima SHALL erklären, dass Sakurajima der aktive Vulkan in der Aira-Caldera ist. Zeigt die Mini-Karte eine Plattengrenze ohne Zacken über Land oder eine Grenze, die nicht der abtauchenden Platte entspricht, SHALL die Bildunterschrift sagen, dass das Plattenmodell dort vereinfacht. Wo die Zahlen der Quellen weit auseinandergehen, SHALL der Text eine Spanne oder die Herkunft der Zahl nennen. Aussagen über künftige Ausbrüche SHALL der Text nicht als Prognose machen und keine aktuelle Warnstufe nennen; er SHALL auf die zuständige Überwachungsstelle verweisen. Die Bedeutung der Vulkane für die Menschen vor Ort, etwa des Fuji als Kulturerbe, SHALL der Text sachlich und respektvoll darstellen. Die Mini-Karte SHALL die Region des Vulkans mit seinen Nachbarvulkanen zeigen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen und die Besonderheit des Vulkans als eigenen Teil zeigen. Das Kopfbild SHALL den Vulkan selbst zeigen.

#### Scenario: Fuji an drei Platten
- **WHEN** der Nutzer `/volcano/fuji` öffnet
- **THEN** lautet die Hauptüberschrift „Fuji“, die Mini-Karte zeigt die Gräben südlich des Fuji mit Zacken zum Festland und Hakone als Nachbarn, und der Querschnitt zeigt den Hōei-Krater von 1707 als eigenen Teil

#### Scenario: Sakurajima in der Aira-Caldera
- **WHEN** der Nutzer `/volcano/aira` öffnet
- **THEN** lautet die Hauptüberschrift „Sakurajima“, der Kopfbereich zeigt eine Kurzbeschreibung, der Querschnitt beruht auf der Vorlage für Calderen und zeigt das Meer in der Caldera und den Kegel von Sakurajima als eigene Teile, und die Ausbruchsgeschichte nennt den Ausbruch von 1914, der die Insel mit dem Festland verband

#### Scenario: Kljutschewskaja Sopka mit Nachbarn
- **WHEN** der Nutzer `/volcano/klyuchevskoy` öffnet
- **THEN** zeigt die Mini-Karte die Subduktionszone vor Kamtschatka mit Zacken zum Festland und Besymjanny und Tolbatschik als Nachbarn, und der Querschnitt zeigt Nebenkrater an der Flanke als eigenen Teil

#### Scenario: Englisch
- **WHEN** die Sprache auf Englisch steht und der Nutzer `/volcano/klyuchevskoy` öffnet
- **THEN** lautet die Hauptüberschrift „Klyuchevskoy“, und alle Abschnittsüberschriften und Texte erscheinen auf Englisch

### Requirement: Detailseiten der letzten neun bekannten Vulkane
Montagne Pelée (`/volcano/pelee`), Soufrière Hills (`/volcano/soufriere-hills`), Elbrus (`/volcano/elbrus`), Ararat (`/volcano/ararat`), Damavand (`/volcano/damavand`), Taupō (`/volcano/taupo`), Ruapehu (`/volcano/ruapehu`), Hunga Tonga-Hunga Haʻapai (`/volcano/hunga-tonga-hunga-ha-apai`) und Erebus (`/volcano/erebus`) SHALL je eine vollständige Detailseite im festen Aufbau haben, die alle Anforderungen dieser Spec und die Qualitätsprüfung der Werkstatt (siehe `detail-page-workshop`) erfüllt. Zeigt die Mini-Karte keine Plattengrenze oder eine Grenze ohne Zacken, SHALL die Bildunterschrift das erklären. Umstrittene Deutungen SHALL der Text als solche nennen. Der Text SHALL keine aktuelle Warnstufe und keine Prognose nennen. Der Querschnitt SHALL auf der Vorlage des Vulkantyps beruhen.

#### Scenario: Alle bekannten Vulkane haben eine Seite
- **WHEN** der Nutzer die Vorschau-Karte eines der 50 bekanntesten Vulkane öffnet
- **THEN** bietet sie „Mehr erfahren“ an

#### Scenario: Erebus ohne Plattengrenze
- **WHEN** der Nutzer `/volcano/erebus` öffnet
- **THEN** erklärt die Bildunterschrift, dass die nächste Plattengrenze weit entfernt ist, und der Querschnitt zeigt den Lavasee als eigenen Teil

#### Scenario: Ararat 1840
- **WHEN** der Nutzer `/volcano/ararat` öffnet
- **THEN** nennt der Text, dass umstritten ist, ob es 1840 auch einen Vulkanausbruch gab

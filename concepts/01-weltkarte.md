# Tab: 🌍 Weltkarte

> Teil des Grobkonzepts [Inside Earth](Inside-Earth-Konzept.md)
> Rolle in der App: **Startseite und Einstiegspunkt**

Die Weltkarte ist die Startseite und das Herzstück. Sie soll sofort beeindrucken und zum Erkunden einladen.

**Grundsatz:** Die Karte zeigt zum Einstieg die **50 bekanntesten Vulkane** der Erde, jeden einzeln. So finden Laien sofort Bekanntes wie Vesuv, Fuji oder Kilimandscharo. Auf Wunsch zeigt sie **alle Vulkane der Erde**. Damit sie dann übersichtlich bleibt, hängt die Darstellung von der Zoomstufe ab (siehe [3](#3-zoomabhängige-darstellung-cluster)).

---

## 1. Erster Eindruck

- Vollbildkarte als **3D-Globus**. Er zeigt den Pazifischen Feuerring im Zusammenhang, statt ihn am Kartenrand zu zerschneiden, und verzerrt Gebiete nahe den Polen nicht (z. B. Island, Antarktis).
- Die Erde sieht aus **wie aus dem All**: Gebirge, Wüsten, Wälder, Seen und Eis in gedämpften natürlichen Farben. Auch der Meeresboden ist zu sehen, mit Rücken und Tiefseegräben. So wird sichtbar, dass viele Vulkane an Gräben und Gebirgen liegen.
- Ein feiner **Schein der Atmosphäre** umgibt die Kugel, dahinter stehen ruhige **Sterne**. Beides bewegt sich nicht von selbst.
- Vulkane, Ebenen und Namen stehen immer im Vordergrund: Das Relief ist so dunkel, dass sie überall gut lesbar sind.
- Beim Hineinzoomen geht der Globus fließend in die flache Karte über (siehe [3](#3-zoomabhängige-darstellung-cluster)).
- Beim ersten Start eine kurze Kamerafahrt um den Globus, die den **Pazifischen Feuerring** aufleuchten lässt (entfällt, wenn auf dem Gerät „Bewegung reduzieren“ eingestellt ist)
- Kurzer Willkommenstext: *„Auf der Erde gibt es weit über tausend Vulkane, die in den letzten rund 10.000 Jahren aktiv waren. Finde sie!“*
- Unaufdringlicher Hinweis: „Tippe auf einen Vulkan“
- **Kartenoptionen:** Oben links sitzt nur ein runder Button mit einem Regler-Symbol. Er öffnet die Abschnitte **Ansicht** (Schalter „Alle Vulkane“), **Ebenen** und **Legende**. So bleibt die Karte frei, auch auf dem Smartphone. Ein kleiner Punkt am Button zeigt, dass „Alle Vulkane“ oder eine Ebene eingeschaltet ist.
- Wechselnder **„Vulkan des Tages“** (siehe [Entdecken & Spielen](04-entdecken-und-spielen.md))

---

## 2. Vulkan-Marker

| Merkmal | Darstellung |
|---|---|
| **Aktivität** | Farbe und Form: Rot mit Ring = **Aktiv** (bricht aus oder brach in den letzten 10 Jahren aus) · Orange = **Schlummernd** (letzter Ausbruch vor weniger als 500 Jahren, kann jederzeit erwachen) · Grau, hohl = **Schlafend** (seit über 500 Jahren kein Ausbruch) |
| **Vollständige Detailseite vorhanden** | Etwas größerer Marker mit hellem Rand |
| **Vulkantyp** | kleines Symbol (Schichtvulkan, Schildvulkan, Caldera …) |
| **Viele Vulkane auf engem Raum** | Bei „Alle Vulkane“: Gruppe (Cluster) mit Anzahl statt einzelner Marker (siehe [3](#3-zoomabhängige-darstellung-cluster)) |

Farbe ist nie das einzige Unterscheidungsmerkmal; Marker tragen zusätzlich Symbole (siehe [Gestaltung](Inside-Earth-Konzept.md#6-gestaltung)).

---

## 3. Zoomabhängige Darstellung (Cluster)

**Zwei Ansichten:** Zum Einstieg zeigt die Karte die **50 bekanntesten Vulkane** einzeln, ohne Gruppen, auf jeder Zoomstufe. Der Schalter **„Alle Vulkane“** in den Kartenoptionen zeigt alle Vulkane der Erde mit Gruppen. Der Kartenausschnitt bleibt beim Umschalten gleich. Jeder Besuch beginnt mit den bekanntesten Vulkanen; innerhalb eines Besuchs bleibt die gewählte Ansicht erhalten. Zu den 50 gehören die Vulkane mit Detailseite und weitere bekannte Vulkane auf allen Kontinenten (z. B. Kamerunberg, La Palma, Sakurajima).

Bei „Alle Vulkane“ zeigt die Karte alle Vulkane, aber nie alle gleichzeitig als einzelne Punkte. Was man sieht, richtet sich nach der Zoomstufe.

**Wie es funktioniert:**

- Liegen viele Vulkane dicht beieinander, werden sie zu einer **Gruppe** zusammengefasst. Statt einzelner Punkte erscheint ein Kreis mit der **Anzahl** (z. B. „127“).
- Beim **Hineinzoomen** zerfällt die Gruppe schrittweise in kleinere Gruppen und schließlich in **einzelne Vulkane**.
- Beim **Herauszoomen** werden die Vulkane wieder zu Gruppen zusammengefasst.
- Ein **Klick auf eine Gruppe** zoomt automatisch so weit hinein, dass sich die Gruppe auflöst. Einzelne Vulkane, die auch bei größter Zoomstufe noch übereinanderliegen, werden beim Klick strahlenförmig aufgefächert.

**Zoomstufen (Richtwerte, im Prototyp zu testen):**

| Zoomstufe | Was man sieht | Beispiel |
|---|---|---|
| **Welt** | Große Gruppen pro Großregion mit Anzahl | „Indonesien 120“, „Japan 110“, „Anden 200“ |
| **Kontinent / Region** | Kleinere Gruppen pro Gebiet, einzelne abgelegene Vulkane schon als Punkt | Island, Kamtschatka, Italien als eigene Gruppen |
| **Land / Gebiet** | Überwiegend einzelne Vulkane, nur sehr dichte Felder noch als Gruppe | Vulkanfelder der Eifel oder der Auvergne |
| **Nah** | Alle Vulkane einzeln, mit Namen | Vesuv, Campi Flegrei, Ischia |

*Die Zahlen in der Spalte „Beispiel“ dienen nur der Veranschaulichung; die echten Werte ergeben sich aus den Daten.*

**Übergang vom Globus zur flachen Karte:** Der 3D-Globus wird nur auf den Zoomstufen **Welt** und **Kontinent / Region** gezeigt. Beim Hineinzoomen auf **Land / Gebiet** geht er fließend in die flache Karte über, beim Herauszoomen wieder in den Globus. Auf diesen Zoomstufen ist die Erdkrümmung ohnehin kaum sichtbar, und die flache Karte ist leichter zu bedienen.

**Darstellung der Gruppen:**

- **Größe** des Kreises wächst mit der Anzahl (in Stufen, z. B. bis 10 · bis 50 · bis 200 · mehr)
- **Farbe** zeigt den „aktivsten“ Vulkan der Gruppe: Ist ein aktiver Vulkan dabei, hat die Gruppe einen roten Rand. So bleiben aktive Regionen auch aus großer Entfernung sichtbar.
- **Tooltip / Vorschau** beim Überfahren oder langen Drücken: „127 Vulkane · davon 18 aktiv · bekanntester: Krakatau“
- **Filter wirken auf Gruppen:** Werden z. B. nur aktive Vulkane gezeigt, zählen die Gruppen nur diese.

**Ausnahmen für die Orientierung:**

- Bei Suchtreffern und „Überrasch mich“ fliegt die Karte direkt zum einzelnen Vulkan; Gruppen lösen sich dabei automatisch auf.

**Umfang „alle Vulkane“:**

- Grundlage sind alle im **Smithsonian Global Volcanism Program** erfassten Vulkane, also die in den letzten rund 10.000 Jahren aktiven Vulkane und optional ältere (Pleistozän), z. B. per Filter zuschaltbar.
- Jeder Vulkan bekommt mindestens einen **Kurz-Steckbrief** (Name, Land, Typ, Höhe, Status, letzter bekannter Ausbruch). Ausgewählte Vulkane erhalten zusätzlich eine vollständige Detailseite (siehe [Startauswahl](02-vulkan-detailseiten.md#3-startauswahl-an-vulkanen-mvp)).
- Untermeerische Vulkane werden gezeigt, soweit sie erfasst sind. Der Hinweis „Viele Vulkane unter dem Meer sind noch unentdeckt“ wird als „Wusstest du?“ genutzt.

---

## 4. Kartenebenen (zuschaltbar)

Die Ebenen machen sichtbar, **warum** Vulkane dort liegen, wo sie liegen – der wichtigste Aha-Moment für Laien.

- **Tektonische Platten und Plattengrenzen**
- **Pazifischer Feuerring** (hervorgehoben)

Jede Ebene hat ein kleines Info-Symbol, das zur passenden Wissensseite führt (siehe [Vulkanwissen](03-vulkanwissen.md)). Ebenen-Auswahl und Legende sind Abschnitte der Kartenoptionen hinter dem runden Button. Die Legende erklärt sofort die Aktivitätsstufen und die Vulkane mit Detailseite; die Symbole der Vulkantypen klappen bei Bedarf auf.

---

## 5. Filter und Suche

- **Suche:** nach Name, Land oder Region
- **Filter:**
  - Vulkantyp
  - Aktivitätsstatus
  - Kontinent / Land
  - Höhe (Schieberegler)
  - „Besuchbar“ (mit touristischer Infrastruktur)
  - „Berühmte Ausbrüche“
- **Schnellwahl-Chips:** „Die Berühmtesten“, „Die Höchsten“, „In Europa“, „Unter Wasser“
- **Filter von außen:** Wissensartikel und Rekorde können die Karte mit einem vorgegebenen Filter öffnen (z. B. „Zeig mir alle Schichtvulkane“).
- **„Überrasch mich“:** fliegt zu einem zufälligen Vulkan (siehe [Entdecken & Spielen](04-entdecken-und-spielen.md))

---

## 6. Vorschau-Karte (beim Antippen eines Markers)

Ein Klick auf einen Vulkan öffnet eine kompakte Karte am Rand bzw. unten (mobil), ohne die Weltkarte zu verlassen:

```
┌─────────────────────────────────────┐
│  [Bild]                             │
│  Vesuv · Italien                    │
│  Schichtvulkan · 1.281 m            │
│  Status: Schlummernd                │
│                                     │
│  [ Mehr erfahren → ]                │
└─────────────────────────────────────┘
```

„Mehr erfahren“ öffnet die [Detailseite](02-vulkan-detailseiten.md). Vulkane ohne vollständige Detailseite zeigen nur den Kurz-Steckbrief.

---

## 7. Erfolgskriterien

- Nutzer finden innerhalb von **10 Sekunden** den ersten Vulkan auf der Karte
- Nutzer verstehen ohne Erklärung, dass die Zahlen auf der Karte Gruppen von Vulkanen sind und man hineinzoomen kann
- Zoomen und Auflösen der Gruppen läuft auch auf älteren Smartphones flüssig

---

## 8. Offene Fragen

- [ ] Nur Vulkane der letzten 10.000 Jahre oder auch ältere (Pleistozän) zeigen?

# Tab: 🌋 Vulkan-Detailseiten

> Teil des Grobkonzepts [Inside Earth](Inside-Earth-Konzept.md)
> Rolle in der App: **eine Seite pro Vulkan**, geöffnet aus der Weltkarte, aus Wissensartikeln oder aus „Entdecken & Spielen“ (kein eigener Navigationspunkt)

Jeder Vulkan bekommt eine Seite mit **immer gleichem Aufbau**, damit sich Nutzer schnell zurechtfinden und Vulkane vergleichen können.

---

## 1. Aufbau einer Detailseite

| # | Abschnitt | Inhalt |
|---|---|---|
| 1 | **Kopfbereich** | Großes Bild oder Video, Name, Land, Kurzbeschreibung in einem Satz |
| 2 | **Steckbrief** | Höhe, Vulkantyp, Status, letzter bekannter Ausbruch, Lage (Koordinaten), Plattensituation |
| 3 | **Das Wichtigste in 30 Sekunden** | 3–5 Stichpunkte für Eilige |
| 4 | **Entstehung** | Warum gibt es hier einen Vulkan? Mit Mini-Karte der Plattengrenzen; Verweis auf den passenden Grundlagenartikel |
| 5 | **Aufbau** | Schnittbild (Querschnitt) des Vulkans: Magmakammer, Schlot, Krater; interaktiv beschriftet |
| 6 | **Ausbruchsgeschichte** | Zeitleiste mit den wichtigsten Ausbrüchen |
| 7 | **Berühmter Ausbruch** | Erzählerischer Abschnitt („Story“) zum bekanntesten Ereignis |
| 8 | **Vulkan & Mensch** | Auswirkungen auf Bevölkerung, Landwirtschaft, Mythen, Kultur, Klima |
| 9 | **Heute** | Überwachung, jüngere Aktivität und Gefahren als Text mit Stand-Datum; Verweis auf die zuständige Überwachungsstelle für aktuelle Warnungen |
| 10 | **Besuchen** | Erreichbarkeit, Wanderwege, beste Reisezeit, Sicherheitshinweise |
| 11 | **Wusstest du?** | 2–3 überraschende Fakten |
| 12 | **Quellen** | Herkunft der Daten und Bilder, Datum „zuletzt geprüft“; zum Aufklappen, zu Beginn zugeklappt |

Vulkane ohne vollständige Detailseite zeigen nur den **Kurz-Steckbrief** (Name, Land, Typ, Höhe, Status, letzter bekannter Ausbruch).

---

## 2. Verknüpfung mit dem Wissensbereich

Auf jeder Detailseite gibt es **Wissens-Brücken**: kleine Kästen, die das Allgemeine am konkreten Beispiel zeigen.

> 💡 **Mehr verstehen:** Der Vesuv ist ein *Schichtvulkan*. Warum Schichtvulkane besonders explosiv ausbrechen, erfährst du hier → **Vulkantypen**

Umgekehrt nennt jeder Grundlagenartikel passende Beispielvulkane, die direkt auf der Karte angezeigt werden können („Zeig mir alle Schildvulkane“), siehe [Vulkanwissen](03-vulkanwissen.md).

Der Besuch einer Detailseite wird im **Entdeckerpass** „gestempelt“ (siehe [Entdecken & Spielen](04-entdecken-und-spielen.md)).

---

## 3. Startauswahl an Vulkanen (MVP)

Auf der Karte erscheinen von Anfang an **alle erfassten Vulkane** mit Kurz-Steckbrief (siehe [Weltkarte](01-weltkarte.md#3-zoomabhängige-darstellung-cluster)). Zusätzlich gibt es zum Start eine kuratierte Auswahl von **ca. 20–30 Vulkanen** mit vollständigen Detailseiten. Sie decken alle Kontinente und alle Vulkantypen ab.

**Vorschlag (Auswahl):**

| Vulkan | Land / Region | Warum interessant |
|---|---|---|
| Vesuv | Italien | Pompeji, einer der bekanntesten Vulkane der Welt |
| Ätna | Italien (Sizilien) | Größter aktiver Vulkan Europas, häufige Ausbrüche |
| Stromboli | Italien | Namensgeber einer Ausbruchsart, „Leuchtturm des Mittelmeers“ |
| Eyjafjallajökull | Island | Ausbruch 2010 legte den Flugverkehr in Europa lahm |
| Santorin | Griechenland | Eingestürzter Vulkan, ein Ring aus Inseln; minoische Eruption vor rund 3.600 Jahren |
| Hekla | Island | Galt im Mittelalter als „Tor zur Hölle“ |
| Laacher See | Deutschland | Vulkanismus in Deutschland, Eifel |
| Mauna Loa | USA (Hawaii) | Größter Vulkan der Erde nach Volumen, Schildvulkan |
| Kīlauea | USA (Hawaii) | Einer der aktivsten Vulkane, Lavaströme |
| Mount St. Helens | USA | Seitlicher Ausbruch 1980, gut dokumentiert |
| Yellowstone | USA | Supervulkan, Geysire |
| Popocatépetl | Mexiko | Aktiver Vulkan nahe einer Millionenstadt |
| Cotopaxi | Ecuador | Einer der höchsten aktiven Vulkane |
| Ojos del Salado | Chile / Argentinien | Höchster Vulkan der Erde |
| Kilimandscharo | Tansania | Höchster Berg Afrikas, Vulkan |
| Nyiragongo | DR Kongo | Lavasee im Krater |
| Fuji | Japan | Kulturelles Symbol, klassische Kegelform |
| Krakatau | Indonesien | Ausbruch 1883, weltweit hörbar |
| Tambora | Indonesien | Ausbruch 1815, „Jahr ohne Sommer“ |
| Pinatubo | Philippinen | Ausbruch 1991 kühlte das Weltklima messbar ab |
| Erebus | Antarktis | Aktiver Vulkan im ewigen Eis |
| Taupō | Neuseeland | Riesige Caldera, heute ein See |

*Hinweis: Höhen, Status und letzte Ausbrüche werden vor Veröffentlichung gegen die [Datenquellen](Inside-Earth-Konzept.md#51-datenquellen-vorschlag) geprüft.*

---

## 4. Wie neue Detailseiten entstehen

Eine Detailseite erscheint erst, wenn sie **vollständig** ist und alle Prüfungen bestanden hat. Bis dahin zeigt der Vulkan auf der Karte nur seinen Kurz-Steckbrief, ohne Hervorhebung und ohne „Mehr erfahren“.

**Reihenfolge:** Neue Seiten entstehen in **Paketen von höchstens acht Vulkanen**, die in derselben Region liegen. So passen Karte, Plattensituation und Quellen zusammen. Die Startauswahl kommt zuerst, danach folgen die übrigen Vulkane nach Bekanntheit.

**Bausteine, die jede Seite gleich nutzt:**
- **Mini-Karte** der Region aus denselben Geodaten und im selben Stil wie bei Santorin
- **Querschnitt** aus einer Vorlage für den Vulkantyp (Schichtvulkan, Schildvulkan, Caldera, Lavadom, Vulkanfeld, Unterseevulkan), angepasst an den einzelnen Vulkan
- **Kopfbild** nur mit freier Lizenz (gemeinfrei, CC0, CC BY, CC BY-SA), mit Bildnachweis

**Ablauf je Seite:**
1. Entwurf nach dem Aufbau in Abschnitt 1, jede Faktenaussage mit Quelle. Fehlen Belege, wird das gemeldet und nichts erfunden.
2. Fachliche Prüfung durch einen Vulkanologen. Aussagen, die als falsch oder widersprüchlich gelten, werden korrigiert und erneut geprüft.
3. Prüfung der Rechte an Bild und Daten.
4. Automatische Prüfung: alle Abschnitte gefüllt, alle Texte auf Deutsch und Englisch, Längen eingehalten, Quellen vollständig, Daten plausibel.

**Fertig** ist eine Seite, wenn alle vier Schritte ohne offenen Befund abgeschlossen sind.

---

## 5. Erfolgskriterien

- Mindestens **die Hälfte** der Besucher einer Detailseite öffnet auch einen Wissensartikel (Wissens-Brücken funktionieren)

---

## 6. Offene Fragen

- [ ] Wie viele Vulkane erhalten im MVP eine vollständige Detailseite?

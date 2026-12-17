## Why

Inside Earth zeigt rund 1200 Vulkane. Jede Detailseite soll erst erscheinen, wenn sie vollständig ist und in guter Qualität vorliegt. Santorin ist die erste solche Seite und wurde von Hand gebaut: Kartenausschnitt, Querschnitt, Kopfbild und Prüfungen sind auf diesen einen Vulkan zugeschnitten. In diesem Tempo entstehen keine weiteren Seiten. Bevor die nächsten Pakete kommen, braucht es eine Werkstatt. Sie macht jede neue Seite schneller und hält die Qualität gleich hoch.

Außerdem gelten die 25 Vulkane der Startauswahl heute fest als „mit Detailseite“. Ihre Marker sind hervorgehoben, und die Vorschau-Karte bietet „Mehr erfahren“ an, obwohl dahinter nur der Platzhalter liegt. Das soll sich ändern: Nur Vulkane mit fertiger Seite sollen so erscheinen.

## What Changes

- **Kartenausschnitte für jede Region:** Das Kartenskript erzeugt die Mini-Karte für jeden Vulkan aus einem kurzen Konfigurationseintrag (Ausschnitt, Subduktionszone, Vulkanbogen). Bisher ist es auf Santorin zugeschnitten.
- **Querschnitt-Vorlagen je Vulkantyp:**
  - Vorlagen für Schichtvulkan, Schildvulkan, Caldera, Lavadom, Vulkanfeld/Schlackenkegel und Unterseevulkan, jeweils mit Teilen, Materialien und vorgefertigten, zweisprachigen Erklärungen.
  - Jede Vorlage lässt sich je Vulkan mit wenigen Werten anpassen (Höhe, Kraterbreite, Meeresspiegel, eigene Teile oder Texte).
  - Santorin nutzt danach die Caldera-Vorlage, ohne sichtbaren Qualitätsverlust.
- **Kopfbilder:**
  - Ein Skript übernimmt ein Bild von Wikimedia Commons samt Urheber, Lizenz und Herkunft.
  - Es lässt nur freie Lizenzen zu (gemeinfrei, CC0, CC BY, CC BY-SA).
  - Es erzeugt die Bildgrößen für Smartphone und Desktop und trägt den Bildnachweis automatisch in die Quellen ein.
- **Qualitätsprüfung:**
  - Die Inhaltsprüfung gilt für alle fertigen Seiten und wird verschärft: alle Abschnitte gefüllt, Deutsch und Englisch vollständig, Längenvorgaben eingehalten, Quellen mit Lizenz, Stand-Datum plausibel.
  - Eine Seite, die die Prüfung nicht besteht, bricht die Tests.
- **Redaktions-Agent:**
  - Ein neuer Agent (`mr-brown`) schreibt Detailseiten in Paketen nach dem Konzept und nutzt dabei die Werkzeuge der Werkstatt.
  - Danach prüfen mr-blue die Fakten und mr-white die Rechte. Der Ablauf eines Pakets ist festgeschrieben.
- **Ein Ort für fertige Detailseiten:**
  - Ein Vulkan gilt genau dann als Vulkan mit Detailseite, wenn seine Seite fertig eingetragen ist.
  - Die Hervorhebung auf der Karte und „Mehr erfahren“ in der Vorschau-Karte folgen dieser Liste und nicht mehr der Startauswahl.
  - Die Startauswahl bleibt erhalten, als Liste der Vulkane, die zuerst eine Seite bekommen.
- **Konzept:** Das Konzept der Detailseiten beschreibt, wie neue Seiten entstehen und wann eine Seite fertig ist.

## Capabilities

### New Capabilities
- `detail-page-workshop`: Werkzeuge und Ablauf, mit denen neue Vulkan-Detailseiten entstehen. Dazu gehören Kartenausschnitt, Querschnitt-Vorlagen, Kopfbild mit Lizenzprüfung, Qualitätsprüfung und der redaktionelle Ablauf mit Prüfung durch Fachgeologe und Rechtsprüfung.

### Modified Capabilities
- `volcano-markers`:
  - Die Startauswahl verspricht keine fertige Detailseite mehr.
  - Hervorgehoben werden nur Vulkane mit fertiger Detailseite. Das Szenario nutzt Santorin statt Vesuv.
- `volcano-preview`:
  - „Mehr erfahren“ nur bei fertiger Detailseite.
  - Die Szenarien nutzen Santorin (mit Seite) und Vesuv (noch ohne Seite).
- `volcano-detail-page`: Der Querschnitt beruht auf einer Vorlage für den Vulkantyp. Die Mini-Karte entsteht für jeden Vulkan nach denselben Regeln wie bei Santorin.

## Impact

- **Skripte:**
  - `scripts/prepare-detail-maps.mjs` liest seine Ausschnitte aus `scripts/detail-maps.config.mjs`.
  - Neu ist `scripts/prepare-detail-image.mjs`. Es nutzt sharp und braucht beim Erstellen Netzzugriff auf die Wikimedia-API, die App selbst nicht.
- **Code:**
  - Querschnitt-Vorlagen in `src/app/features/volcano-detail/content/`; Santorin wird auf die Vorlage umgestellt.
  - Die Liste fertiger Detailseiten liegt in `core/volcanoes/`. `hasDetailPage` wird daraus abgeleitet statt fest eingetragen.
  - Betroffen sind `volcanoes.ts`, `famous-volcanoes.ts`, `volcano-catalog.ts`, `volcano.ts`, der Marker und die Vorschau-Karte.
- **Tests:**
  - Die Inhaltsprüfung läuft über alle fertigen Seiten. Neue Unit-Tests für Vorlagen und Skript-Logik.
  - Die e2e-Tests für Marker und Vorschau werden angepasst: Vesuv hat noch keine Seite, Santorin hat eine.
- **Agent:** neu `.claude/agents/mr-brown.md`, auf Englisch.
- **Konzept:** `concepts/02-vulkan-detailseiten.md` bekommt einen Abschnitt zur Entstehung neuer Seiten.
- **Abhängigkeiten:** keine neuen. sharp ist schon vorhanden.

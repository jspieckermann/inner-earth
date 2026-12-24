## Why

Einundvierzig der 50 bekanntesten Vulkane haben eine Detailseite. Neun fehlen noch, darunter Taupō und Erebus aus der Startauswahl. Mit diesem Paket ist die Auswahl vollständig.

## What Changes

- **Neun neue, vollständige Detailseiten**: Montagne Pelée, Soufrière Hills, Elbrus, Ararat, Damavand, Taupō, Ruapehu, Hunga Tonga-Hunga Haʻapai und Erebus.
- Sieben Vulkane bekommen eine Kurzbeschreibung für den Kopfbereich; Taupō und Erebus haben schon eine.
- Die neun Vulkane kommen auf die Liste der fertigen Detailseiten.
- **Ausnahme von der Paketregel:** Das Paket ist auf ausdrücklichen Wunsch größer als acht Vulkane und umfasst mehrere Regionen. Die Regel im Konzept bleibt bestehen.

## Capabilities

### New Capabilities
<!-- keine -->

### Modified Capabilities
- `volcano-detail-page`: Neue Anforderung „Detailseiten der letzten neun bekannten Vulkane“.
- `volcano-preview`: Das Szenario „Vulkan ohne Detailseite“ nennt den Shasta statt des Ararat; „Startauswahl ohne fertige Seite“ entfällt.
- `volcano-display-mode`: Jeder der 50 bekanntesten Vulkane hat eine Detailseite; das Szenario „Weiterer bekannter Vulkan“ erwartet den Link.
- `volcano-markers`: Das Szenario „Vulkan mit Detailseite hervorgehoben“ vergleicht mit einem Vulkan außerhalb der 50.

## Impact

- **Inhalte:** neun Inhaltsdateien mit Karten und Kopfbildern; zwei gemeinsame Karten (Kleine Antillen, Nordinsel); gemeinsame Quellenangaben in `common-sources.ts`
- **Werkstatt:** keine Änderung; bestehende Karten bleiben unverändert.
- **Tests:** Tests, die einen bekannten Vulkan ohne Seite brauchten, nutzen einen Vulkan außerhalb der 50 oder entfallen, wenn ein anderer Test dasselbe prüft.

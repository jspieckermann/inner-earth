## Context

Die Werkstatt aus Karten-Skript, Querschnitt-Vorlagen und Qualitätsprüfung trägt auch dieses Paket ohne Erweiterung.

## Decisions

### 1. Ein Paket für alle neun
Die neun Vulkane liegen in fünf Regionen. Pelée und Soufrière Hills sowie Taupō und Ruapehu teilen je einen Kartenausschnitt, die übrigen haben einen eigenen.

### 2. Plattensituation auf den Karten
- **Mit Subduktionszone:** Kleine Antillen, Nordinsel, Tonga.
- **Grenzen ohne Zacken:** Ararat, weil dort Kontinente zusammenstoßen; auf der Nordinsel die Linie durch die Taupō-Vulkanzone. Die Bildunterschrift erklärt beides.
- **Ohne Grenze im Ausschnitt:** Elbrus, Damavand und Erebus. Die Bildunterschrift sagt, dass die Grenze außerhalb liegt.

### 3. Querschnitte
| Vulkan | Vorlage | Besonderheit als eigener Teil |
|---|---|---|
| Montagne Pelée, Soufrière Hills | `stratovolcano` | Lavadom, Meer |
| Elbrus | `stratovolcano` | Ostgipfel, Gletscher |
| Ararat | `stratovolcano` | Kleiner Ararat |
| Damavand | `stratovolcano` | Reste des älteren Vulkans |
| Ruapehu | `stratovolcano` | Kratersee |
| Erebus | `stratovolcano` | Lavasee, Eis |
| Taupō | `caldera` | See in der Caldera |
| Hunga Tonga-Hunga Haʻapai | `caldera` | Caldera unter Wasser |

### 4. Kopfbilder
Wikimedia begrenzt den Abruf von Originalen. Einige Bilder stammen deshalb aus einer der von Wikimedia angebotenen Größen von 1.600 bis 3.840 Bildpunkten; Lizenzprüfung und Zuschnitt sind dieselben.

## Risks / Trade-offs

- **[Umstrittene Deutungen]** (Ararat 1840, Ursache von Damavand und Erebus, Datum des Taupō-Ausbruchs) → Der Text nennt die Unsicherheit.
- **[GVP lässt sich nicht automatisch abrufen]** → Angaben stammen aus den vorhandenen Vulkandaten und Suchergebnissen; mr-blue prüft sie.

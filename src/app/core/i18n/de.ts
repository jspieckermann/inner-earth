/** Deutsche Oberflächentexte. Deutsch ist die Referenzsprache: ihre Schlüssel definieren alle Übersetzungsschlüssel. */
export const DE = {
  'app.title': 'Inside Earth',
  'app.skipLink': 'Zum Inhalt springen',
  'app.homeLink': 'Inside Earth – zur Weltkarte',

  'nav.label': 'Hauptnavigation',
  'nav.map': 'Weltkarte',
  'nav.knowledge': 'Vulkanwissen',
  'nav.discover': 'Entdecken & Spielen',
  'nav.settings': 'Einstellungen',

  'page.volcano': 'Vulkan-Detailseite',
  'page.notFound': 'Seite nicht gefunden',

  'placeholder.text': 'Dieser Bereich entsteht gerade.',
  'placeholder.backToMap': 'Zurück zur Weltkarte',

  'notFound.text': 'Diese Adresse gibt es bei Inside Earth nicht.',
  'notFound.link': 'Zur Weltkarte',

  'settings.language': 'Sprache',
  'settings.about': 'Über Inside Earth',
  'settings.aboutText':
    'Inside Earth zeigt die Naturwunder unseres Planeten so, dass jeder sie verstehen kann. Den Anfang machen die Vulkane: Auf einer interaktiven Weltkarte entdeckst du sie, im Wissensbereich erfährst du, wie sie funktionieren.',
  'settings.motto': 'Erst staunen, dann verstehen.',
  'settings.sources': 'Quellen',
  'settings.newTab': 'öffnet in neuem Tab',
  'settings.naturalEarth': 'Kartengrundlage (Landflächen und Ländergrenzen), gemeinfrei (Public Domain)',
  'settings.maplibre': 'Kartensoftware für den Globus, Lizenz BSD-3-Clause',
  'settings.gvp': 'Vulkandaten (Lage, Typ, Höhe, letzter Ausbruch, Aktivität) aus der Datenbank „Volcanoes of the World“; nichtkommerzielle Nutzung mit Quellenangabe (Nutzungsbedingungen der Smithsonian Institution)',

  'map.heading': 'Weltkarte',
  'map.ariaLabel': 'Interaktive Weltkarte',
  'map.zoomIn': 'Hineinzoomen',
  'map.zoomOut': 'Herauszoomen',
  'map.welcomeTitle': 'Willkommen bei Inside Earth',
  'map.welcomeText':
    'Auf der Erde gibt es weit über tausend Vulkane, die in den letzten rund 10.000 Jahren aktiv waren. Finde sie!',
  'map.welcomeClose': 'Willkommenstext schließen',
  'map.loading': 'Karte wird geladen …',
  'map.unavailable': 'Die Karte kann auf diesem Gerät leider nicht angezeigt werden.',
  'map.unavailableHint': 'Alle anderen Bereiche von Inside Earth kannst du weiterhin nutzen.',
  'map.welcomeHint': 'Tippe auf einen Vulkan',
  'map.legend': 'Legende',
  'map.legendStatus': 'Aktivität',
  'map.legendType': 'Vulkantyp',

  'volcano.type.stratovolcano': 'Schichtvulkan',
  'volcano.type.shield': 'Schildvulkan',
  'volcano.type.caldera': 'Caldera',
  'volcano.status.active': 'Aktiv',
  'volcano.status.dozing': 'Schlummernd',
  'volcano.status.sleeping': 'Schlafend',
  'volcano.statusHint.active': 'bricht aus oder brach in den letzten 10 Jahren aus',
  'volcano.statusHint.dozing': 'letzter Ausbruch vor weniger als 500 Jahren, kann jederzeit erwachen',
  'volcano.statusHint.sleeping': 'seit über 500 Jahren kein Ausbruch',
  'volcano.eruption.ongoing': 'Ausbruch dauert an',
  'volcano.eruption.bce': '{year} v. Chr.',
  'volcano.eruption.yearsAgo': 'vor etwa {years} Jahren',
  'volcano.eruption.unknown': 'unbekannt',

  'preview.country': 'Land / Region',
  'preview.type': 'Vulkantyp',
  'preview.elevation': 'Höhe',
  'preview.status': 'Status',
  'preview.lastEruption': 'Letzter Ausbruch',
  'preview.more': 'Mehr erfahren',
  'preview.moreAbout': 'über',
  'preview.close': 'Vorschau schließen',
} as const;

export type TranslationKey = keyof typeof DE;
export type Dictionary = Record<TranslationKey, string>;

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
  'settings.animations': 'Animationen',
  'settings.reduceMotion': 'Animationen abschalten',
  'settings.reduceMotionHelp':
    'Folgt anfangs der Systemeinstellung „Bewegung reduzieren“. Ohne Animationen startet die Weltkarte als flache Karte.',
  'settings.about': 'Über Inside Earth',
  'settings.aboutText':
    'Inside Earth zeigt die Naturwunder unseres Planeten so, dass jeder sie verstehen kann. Den Anfang machen die Vulkane: Auf einer interaktiven Weltkarte entdeckst du sie, im Wissensbereich erfährst du, wie sie funktionieren.',
  'settings.motto': 'Erst staunen, dann verstehen.',
  'settings.sources': 'Quellen',
  'settings.newTab': 'öffnet in neuem Tab',
  'settings.naturalEarth': 'Kartengrundlage (Landflächen und Ländergrenzen), gemeinfrei (Public Domain)',
  'settings.maplibre': 'Kartensoftware für Globus und flache Karte, Lizenz BSD-3-Clause',

  'map.heading': 'Weltkarte',
  'map.ariaLabel': 'Interaktive Weltkarte',
  'map.viewToggle': 'Kartenansicht',
  'map.globe': '3D-Globus',
  'map.flat': 'Flache Karte',
  'map.zoomIn': 'Hineinzoomen',
  'map.zoomOut': 'Herauszoomen',
  'map.welcomeTitle': 'Willkommen bei Inside Earth',
  'map.welcomeText':
    'Auf der Erde gibt es weit über tausend Vulkane, die in den letzten rund 10.000 Jahren aktiv waren. Finde sie!',
  'map.welcomeClose': 'Willkommenstext schließen',
  'map.loading': 'Karte wird geladen …',
  'map.unavailable': 'Die Karte kann auf diesem Gerät leider nicht angezeigt werden.',
  'map.unavailableHint': 'Alle anderen Bereiche von Inside Earth kannst du weiterhin nutzen.',
} as const;

export type TranslationKey = keyof typeof DE;
export type Dictionary = Record<TranslationKey, string>;

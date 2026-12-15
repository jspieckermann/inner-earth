import { Dictionary } from './de';

/** Englische Oberflächentexte. Der Typ erzwingt, dass jeder deutsche Schlüssel übersetzt ist. */
export const EN: Dictionary = {
  'app.title': 'Inside Earth',
  'app.skipLink': 'Skip to content',
  'app.homeLink': 'Inside Earth – go to world map',

  'nav.label': 'Main navigation',
  'nav.map': 'World map',
  'nav.knowledge': 'Volcano knowledge',
  'nav.discover': 'Discover & play',
  'nav.settings': 'Settings',

  'page.volcano': 'Volcano details',
  'page.notFound': 'Page not found',

  'placeholder.text': 'This section is under construction.',
  'placeholder.backToMap': 'Back to the world map',

  'notFound.text': 'This address does not exist on Inside Earth.',
  'notFound.link': 'Go to the world map',

  'settings.language': 'Language',
  'settings.about': 'About Inside Earth',
  'settings.aboutText':
    'Inside Earth presents the natural wonders of our planet so that everyone can understand them. Volcanoes come first: discover them on an interactive world map and learn how they work in the knowledge section.',
  'settings.motto': 'First marvel, then understand.',
  'settings.sources': 'Sources',
  'settings.newTab': 'opens in a new tab',
  'settings.naturalEarth': 'Base map (land areas and country borders), public domain',
  'settings.maplibre': 'Map software for the globe, BSD-3-Clause licence',
  'settings.gvp': 'Volcano data (location, type, elevation, last eruption, activity) from the “Volcanoes of the World” database; non-commercial use with attribution (Smithsonian Terms of Use)',

  'map.heading': 'World map',
  'map.ariaLabel': 'Interactive world map',
  'map.zoomIn': 'Zoom in',
  'map.zoomOut': 'Zoom out',
  'map.welcomeTitle': 'Welcome to Inside Earth',
  'map.welcomeText':
    'There are well over a thousand volcanoes on Earth that have been active in the last 10,000 years or so. Find them!',
  'map.welcomeClose': 'Close welcome message',
  'map.loading': 'Loading map …',
  'map.unavailable': 'Unfortunately, the map cannot be displayed on this device.',
  'map.unavailableHint': 'You can still use all other sections of Inside Earth.',
  'map.welcomeHint': 'Tap a volcano',
  'map.legend': 'Legend',
  'map.legendStatus': 'Activity',
  'map.legendType': 'Volcano type',

  'volcano.type.stratovolcano': 'Stratovolcano',
  'volcano.type.shield': 'Shield volcano',
  'volcano.type.caldera': 'Caldera',
  'volcano.status.active': 'Active',
  'volcano.status.dozing': 'Dozing',
  'volcano.status.sleeping': 'Sleeping',
  'volcano.statusHint.active': 'erupting or erupted within the last 10 years',
  'volcano.statusHint.dozing': 'last eruption less than 500 years ago, can wake up at any time',
  'volcano.statusHint.sleeping': 'no eruption for more than 500 years',
  'volcano.eruption.ongoing': 'eruption ongoing',
  'volcano.eruption.bce': '{year} BCE',
  'volcano.eruption.yearsAgo': 'about {years} years ago',
  'volcano.eruption.unknown': 'unknown',

  'preview.country': 'Country / region',
  'preview.type': 'Volcano type',
  'preview.elevation': 'Elevation',
  'preview.status': 'Status',
  'preview.lastEruption': 'Last eruption',
  'preview.more': 'Learn more',
  'preview.moreAbout': 'about',
  'preview.close': 'Close preview',
};

// Kartenausschnitte der Mini-Karten auf den Vulkan-Detailseiten, ein Eintrag je Vulkan mit Detailseite.
// Erzeugen: node scripts/prepare-detail-maps.mjs [--only <id>]
//
// id          Kennung des Vulkans; er ist immer auf der Karte. Lage aus public/data/volcanoes.json, sonst über seine
//             GVP-Nummer oder Lage in der Startauswahl (src/app/core/volcanoes/volcanoes.ts)
// west, east  Grad östlicher Länge des Ausschnitts; north: Grad nördlicher Breite des oberen Rands
// width/height Größe in Bildpunkten; refLat: Bezugsbreite der Projektion (Mitte des Ausschnitts)
// subduction  optional: near = Punkt [Länge, Breite] nahe der Subduktionszone (gewählt wird die nächstgelegene
//             Plattengrenze); teethSide = Seite der oberen Platte ('north' | 'south'), dorthin zeigen die Zacken;
//             upperPlate = statt teethSide ein Punkt [Länge, Breite] auf der oberen Platte, für gekrümmte Grenzen
// spreading   optional: near = Punkt [Länge, Breite] nahe einem Rücken, an dem Platten auseinanderdriften (gewählt wird
//             die nächstgelegene Plattengrenze); Pfeile zeigen zu beiden Seiten von ihr weg
// arc         optional: Vulkane des Vulkanbogens von West nach Ost; der Bogen verbindet sie
// volcanoes   optional: weitere Nachbarvulkane ohne Bogen
// Gemeinsame Ausschnitte: Vulkane derselben Region teilen Ausschnitt und Plattensituation, damit ihre Karten nicht
// auseinanderlaufen. Jeder Vulkan braucht trotzdem einen eigenen Eintrag (er selbst ist der hervorgehobene Hauptvulkan).

// Süditalien, Golf von Neapel bis Kalabrien. Ohne Subduktionszone: PB2002 hat keine Grenze, die zur Lage von Vesuv
// und Campi Flegrei passt (keine Adria-Platte; die Kalabrische Subduktion liegt weit im Südosten und speist die
// Liparischen Inseln, nicht Kampanien). Die Grenzen im Süden bleiben einfache Linien; der Text erklärt die Situation.
const NAPLES = { west: 12.0, east: 18.4, north: 41.9, width: 640, height: 480, refLat: 40.1 };

// Tyrrhenisches Meer bis Sizilien. Subduktionszone: PB2002-Grenze EU/AF vor Kalabrien (Ionische Platte taucht nach
// Nordwesten unter Kalabrien ab); die Zacken zeigen zur oberen Platte. Kein Vulkanbogen: Der Liparische Bogen ist
// ringförmig und mit den vier erfassten Inseln nicht richtig darstellbar.
const SICILY = {
  west: 12.2,
  east: 18.4,
  north: 40.0,
  width: 640,
  height: 480,
  refLat: 38.1,
  subduction: { near: [16.5, 37.35], upperPlate: [16.3, 39.0] },
};

// Südisland, Reykjanes bis Mýrdalsjökull. PB2002 führt die Grenze von Reykjanes durch die Südisländische
// Erdbebenzone (eine Transformzone, an der die Platten aneinander vorbeigleiten) und erst östlich der Hekla
// (Knick bei -19,24/63,86) nach Nordosten durch die Östliche Vulkanzone. `segment` beschränkt die Pfeilpaare auf
// diesen Abschnitt; auf der Transformzone zeigten sie fälschlich nach Norden und Süden.
const SOUTH_ICELAND = {
  west: -22.6,
  east: -16.6,
  north: 64.9,
  width: 640,
  height: 480,
  refLat: 63.9,
  spreading: { near: [-18.3, 64.3], segment: { from: [-19.24, 63.86], to: [-17.37, 64.74] } },
};

// Vatnajökull, Hekla bis Askja. Eigener Ausschnitt für Grímsvötn: In SOUTH_ICELAND läge er nur rund 75 Bildpunkte vom
// rechten Rand, unter der Beschriftung „Eurasische Platte“, und Bárðarbunga und Askja fehlten. Pfeilpaare wie in
// SOUTH_ICELAND nur auf der Östlichen Vulkanzone (vom Knick östlich der Hekla bis unter den Vatnajökull), nicht auf
// der Südisländischen Erdbebenzone.
const VATNAJOKULL = {
  west: -20.4,
  east: -14.4,
  north: 65.35,
  width: 640,
  height: 480,
  refLat: 64.4,
  spreading: { near: [-18.3, 64.3], segment: { from: [-19.24, 63.86], to: [-17.37, 64.74] } },
};

// Südwestisland, Halbinsel Reykjanes bis Hengill und Reykjavík. Ohne `spreading`: PB2002 führt die Grenze als eine
// Linie entlang der Halbinsel (Knick bei -21,3/64,07 bis -22,87/63,77, Streichen etwa N66°O). Die Platten driften
// dort aber schräg dazu auseinander (etwa N105°O); Pfeile senkrecht zur Linie wichen um rund 50° von der wahren
// Richtung ab. Die Grenze bleibt deshalb eine einfache Linie, die Bildunterschrift erklärt die schräge Spreizung.
const SOUTHWEST_ICELAND = { west: -23.4, east: -20.6, north: 64.35, width: 640, height: 480, refLat: 63.9 };

// Kanarische Inseln bis zur afrikanischen Küste. Keine Plattengrenze im Ausschnitt: Die nächste liegt über 900 km
// entfernt (Azoren-Gibraltar-Zone im Norden, Mittelatlantischer Rücken im Westen).
const CANARIES = { west: -18.8, east: -11.8, north: 30.6, width: 640, height: 480, refLat: 28.3 };

// Eifel bis zur Nordseeküste (zur Orientierung). Keine Plattengrenze im Ausschnitt: Die Eifel liegt mitten in der Eurasischen Platte.
const EIFEL = { west: 2.6, east: 11.6, north: 53.7, width: 640, height: 480, refLat: 51.7 };

export const DETAIL_MAPS = [
  {
    id: 'santorini',
    west: 19.6,
    east: 29.8,
    north: 39.5,
    width: 640,
    height: 480,
    refLat: 36.5,
    subduction: { near: [24.6, 34.3], teethSide: 'north' },
    arc: ['methana', 'milos', 'santorini', 'nisyros'],
  },
  {
    id: 'vesuvius',
    ...NAPLES,
    volcanoes: ['colli-albani', 'ischia', 'campi-flegrei', 'stromboli'],
  },
  {
    id: 'campi-flegrei',
    ...NAPLES,
    volcanoes: ['colli-albani', 'ischia', 'vesuvius', 'stromboli'],
  },
  { id: 'etna', ...SICILY, volcanoes: ['lipari', 'vulcano', 'panarea', 'stromboli'] },
  { id: 'stromboli', ...SICILY, volcanoes: ['lipari', 'vulcano', 'panarea', 'etna'] },
  {
    id: 'hekla',
    ...SOUTH_ICELAND,
    volcanoes: [
      'vestmannaeyjar',
      'tindfjallajokull',
      'eyjafjallajokull',
      'katla',
      'torfajokull',
      'grimsvotn',
    ],
  },
  {
    id: 'eyjafjallajokull',
    ...SOUTH_ICELAND,
    volcanoes: ['vestmannaeyjar', 'tindfjallajokull', 'hekla', 'katla', 'torfajokull', 'grimsvotn'],
  },
  {
    id: 'grimsvotn',
    ...VATNAJOKULL,
    volcanoes: ['hekla', 'katla', 'bardarbunga', 'askja', 'oraefajokull'],
  },
  // Reykjanes (GVP 371020) umfasst nach GVP auch Svartsengi und die Kraterreihe Sundhnúkur. Fagradalsfjall führt das
  // GVP als eigenen Vulkan (371032), getrennt von Krýsuvík-Trölladyngja (371030); beide erscheinen als Nachbarn.
  {
    id: 'reykjanes',
    ...SOUTHWEST_ICELAND,
    volcanoes: ['fagradalsfjall', 'krysuvik-trolladyngja', 'brennisteinsfjoll', 'hengill'],
  },
  // Teide steht in den Vulkandaten als „tenerife“ (GVP 383030); das Skript findet ihn über die GVP-Nummer.
  // „tenerife“ deshalb nicht als Nachbarn nennen, sonst erschiene Teide doppelt.
  {
    id: 'teide',
    ...CANARIES,
    volcanoes: ['hierro', 'la-palma', 'gran-canaria', 'fuerteventura', 'lanzarote'],
  },
  // La Palma: Teneriffa erscheint hier unter seiner Kennung in den Vulkandaten („tenerife“), denn Teide ist auf dieser
  // Karte nur Nachbar.
  {
    id: 'la-palma',
    ...CANARIES,
    volcanoes: ['hierro', 'tenerife', 'gran-canaria', 'fuerteventura', 'lanzarote'],
  },
  // Laacher See fehlt in den Vulkandaten (GVP zählt ihn nicht zum Holozän); Lage aus der Startauswahl.
  { id: 'laacher-see', ...EIFEL, volcanoes: ['west-eifel-volcanic-field'] },
];

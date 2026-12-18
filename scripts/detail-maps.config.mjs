// Kartenausschnitte der Mini-Karten auf den Vulkan-Detailseiten, ein Eintrag je Vulkan mit Detailseite.
// Erzeugen: node scripts/prepare-detail-maps.mjs [--only <id>]
//
// id          Kennung des Vulkans (GVP-Daten in public/data/volcanoes.json); er ist immer auf der Karte
// west, east  Grad östlicher Länge des Ausschnitts; north: Grad nördlicher Breite des oberen Rands
// width/height Größe in Bildpunkten; refLat: Bezugsbreite der Projektion (Mitte des Ausschnitts)
// subduction  optional: near = Punkt [Länge, Breite] nahe der Subduktionszone (gewählt wird die nächstgelegene
//             Plattengrenze); teethSide = Seite der oberen Platte ('north' | 'south'), dorthin zeigen die Zacken;
//             upperPlate = statt teethSide ein Punkt [Länge, Breite] auf der oberen Platte, für gekrümmte Grenzen
// arc         optional: Vulkane des Vulkanbogens von West nach Ost; der Bogen verbindet sie
// volcanoes   optional: weitere Nachbarvulkane ohne Bogen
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
  // Süditalien, Golf von Neapel bis Kalabrien. Ohne Subduktionszone: PB2002 hat keine Grenze, die zur Lage von Vesuv
  // und Campi Flegrei passt (keine Adria-Platte; die Kalabrische Subduktion liegt weit im Südosten und speist die
  // Liparischen Inseln, nicht Kampanien). Die Grenzen im Süden bleiben einfache Linien; der Text erklärt die Situation.
  {
    id: 'vesuvius',
    west: 12.0,
    east: 18.4,
    north: 41.9,
    width: 640,
    height: 480,
    refLat: 40.1,
    volcanoes: ['colli-albani', 'ischia', 'campi-flegrei', 'stromboli'],
  },
  {
    id: 'campi-flegrei',
    west: 12.0,
    east: 18.4,
    north: 41.9,
    width: 640,
    height: 480,
    refLat: 40.1,
    volcanoes: ['colli-albani', 'ischia', 'vesuvius', 'stromboli'],
  },
  // Tyrrhenisches Meer bis Sizilien. Subduktionszone: PB2002-Grenze EU/AF vor Kalabrien (Ionische Platte taucht nach
  // Nordwesten unter Kalabrien ab); die Zacken zeigen zur oberen Platte. Kein Vulkanbogen: Der Liparische Bogen ist
  // ringförmig und mit den vier erfassten Inseln nicht richtig darstellbar.
  {
    id: 'etna',
    west: 12.2,
    east: 18.4,
    north: 40.0,
    width: 640,
    height: 480,
    refLat: 38.1,
    subduction: { near: [16.5, 37.35], upperPlate: [16.3, 39.0] },
    volcanoes: ['lipari', 'vulcano', 'panarea', 'stromboli'],
  },
  {
    id: 'stromboli',
    west: 12.2,
    east: 18.4,
    north: 40.0,
    width: 640,
    height: 480,
    refLat: 38.1,
    subduction: { near: [16.5, 37.35], upperPlate: [16.3, 39.0] },
    volcanoes: ['lipari', 'vulcano', 'panarea', 'etna'],
  },
];

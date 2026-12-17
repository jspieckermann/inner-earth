// Kartenausschnitte der Mini-Karten auf den Vulkan-Detailseiten, ein Eintrag je Vulkan mit Detailseite.
// Erzeugen: node scripts/prepare-detail-maps.mjs [--only <id>]
//
// id          Kennung des Vulkans (GVP-Daten in public/data/volcanoes.json); er ist immer auf der Karte
// west, east  Grad östlicher Länge des Ausschnitts; north: Grad nördlicher Breite des oberen Rands
// width/height Größe in Bildpunkten; refLat: Bezugsbreite der Projektion (Mitte des Ausschnitts)
// subduction  optional: near = Punkt [Länge, Breite] nahe der Subduktionszone (gewählt wird die nächstgelegene
//             Plattengrenze); teethSide = Seite der oberen Platte ('north' | 'south'), dorthin zeigen die Zacken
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
];

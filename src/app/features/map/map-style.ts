import type { ExpressionSpecification, ProjectionSpecification, StyleSpecification } from 'maplibre-gl';
import type { MapOverlay, MapRelief } from './map-factory';
import type { LayerDataFile } from './map-layer-catalog';

/**
 * Zoomstufen (Richtwerte, im Prototyp zu justieren): Der Globus wird auf „Welt“ und „Kontinent / Region“
 * gezeigt und geht zwischen diesen Werten fließend in die flache Darstellung („Land / Gebiet“) über.
 */
export const GLOBE_TO_FLAT_START_ZOOM = 4;
export const GLOBE_TO_FLAT_END_ZOOM = 5.5;

/** Größte Zoomstufe der Karte; Vulkane, die hier noch zusammenliegen, werden aufgefächert. */
export const MAX_ZOOM = 12;

/** Zoomstufen der Darstellung (Richtwerte): ab diesen Werten beginnt „Kontinent / Region“, „Land / Gebiet“ und „Nah“. */
export const REGION_ZOOM = 2.5;
export const COUNTRY_ZOOM = 4;
export const NEAR_ZOOM = 7;

export type ZoomLevel = 'world' | 'region' | 'country' | 'near';

export function zoomLevel(zoom: number): ZoomLevel {
  if (zoom >= NEAR_ZOOM) return 'near';
  if (zoom >= COUNTRY_ZOOM) return 'country';
  if (zoom >= REGION_ZOOM) return 'region';
  return 'world';
}

export const INITIAL_VIEW = { center: [12, 25] as [number, number], zoom: 1.4 };

export const MAP_COLORS = {
  ocean: '#0f3354',
  land: '#6e6152',
  coast: '#a39380',
  border: '#c9bba5',
} as const;

/**
 * Hellste Stelle des Reliefs (relative Leuchtdichte nach WCAG). Die Kacheln halten sie ein, geprüft in
 * `scripts/lib/globe-tiles.test.mjs`; die Farben auf der Karte rechnet `map-support.spec.ts` dagegen.
 */
export const RELIEF_MAX_LUMINANCE = 0.145;

/** Feinste Zoomstufe der Reliefkacheln; darüber vergrößert die Karte sie. */
export const RELIEF_MAX_ZOOM = 5;

export const NATURAL_EARTH_ATTRIBUTION =
  '<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a>';

/** Quellen der Höhen- und Tiefendaten und der Satellitenfarben (Wortlaut nach der Rechtsprüfung). */
export const RELIEF_ATTRIBUTION =
  '<a href="https://registry.opendata.aws/terrain-tiles/" target="_blank" rel="noopener noreferrer">NOAA, USGS</a>, ' +
  '<a href="https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg" target="_blank" rel="noopener noreferrer">NASA</a>';

/** Wie viel vom Globus zu sehen ist: 1 = Kugel, 0 = flache Karte. */
export function globeShare(zoom: number): number {
  return Math.min(1, Math.max(0, (GLOBE_TO_FLAT_END_ZOOM - zoom) / (GLOBE_TO_FLAT_END_ZOOM - GLOBE_TO_FLAT_START_ZOOM)));
}

/** Globus mit zoomabhängigem Übergang zur flachen Darstellung. */
export const GLOBE_PROJECTION: ProjectionSpecification = {
  type: [
    'interpolate',
    ['linear'],
    ['zoom'],
    GLOBE_TO_FLAT_START_ZOOM,
    'vertical-perspective',
    GLOBE_TO_FLAT_END_ZOOM,
    'mercator',
  ],
};

/** Kartenstil ohne Beschriftungen: Ozean, Landflächen, Küstenlinie, Ländergrenzen (Natural Earth, lokal). */
export function buildMapStyle(dataBaseUrl: string): StyleSpecification {
  return {
    version: 8,
    projection: GLOBE_PROJECTION,
    sources: {
      land: {
        type: 'geojson',
        data: `${dataBaseUrl}land.geojson`,
        attribution: NATURAL_EARTH_ATTRIBUTION,
      },
      borders: {
        type: 'geojson',
        data: `${dataBaseUrl}country-borders.geojson`,
      },
    },
    layers: [
      { id: 'ocean', type: 'background', paint: { 'background-color': MAP_COLORS.ocean } },
      { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': MAP_COLORS.land, 'fill-opacity-transition': { duration: 0 } } },
      {
        id: 'coast',
        type: 'line',
        source: 'land',
        paint: { 'line-color': MAP_COLORS.coast, 'line-width': 0.6, 'line-opacity': 0.45 },
      },
      {
        id: 'borders',
        type: 'line',
        source: 'borders',
        paint: { 'line-color': MAP_COLORS.border, 'line-width': 0.6, 'line-opacity': 0.4 },
      },
    ],
  };
}

/** Schattiertes Relief von Land und Meeresboden: liegt über den einfarbigen Flächen und unter Küsten und Grenzen. */
export function buildRelief(dataBaseUrl: string): MapRelief {
  return {
    source: {
      type: 'raster',
      tiles: [`${dataBaseUrl}globe/{z}/{x}/{y}.webp`],
      tileSize: 512,
      maxzoom: RELIEF_MAX_ZOOM,
      attribution: RELIEF_ATTRIBUTION,
    },
    below: 'coast',
    covers: 'land',
  };
}

/**
 * Farben der Kartenebenen: eigene Palette, damit sie nicht mit dem Vulkanstatus (Rot/Orange) verwechselt werden.
 * Kontraste der tragenden Linien (Grafik, ≥ 3:1), nachgerechnet in `map-support.spec.ts`:
 * - Plattengrenze #fff4dc, gestrichelt mit 70 % Deckkraft (Mischfarbe): gegen Ozean ≈ 6,6:1, gegen Land ≈ 3,6:1,
 *   gegen die hellste Stelle des Reliefs ≈ 3,3:1
 * - Feuerring, Randlinien des Bands #ffb3d9: gegen Ozean ≈ 7,8:1, gegen Land ≈ 3,6:1, gegen das Relief ≥ 3,2:1
 *   (die Füllung ist nur Schmuck)
 * - Beschriftungen ink #f2ede6: gegen Ozean ≈ 11,1:1, gegen Land ≈ 5,2:1, gegen das Relief ≥ 4,6:1, dazu ein dunkler Halo
 */
/** Deckkraft der Plattengrenzen: Die Linie bleibt zurückhaltend, erreicht als Mischfarbe aber noch 3:1. */
export const PLATE_OPACITY = 0.7;

export const LAYER_COLORS = {
  plate: '#fff4dc',
  ringEdge: '#ffb3d9',
  ringFill: '#ff6fb5',
  label: '#f2ede6',
} as const;

/**
 * Quellenangabe der Ebenen (Wortlaut nach der Rechtsprüfung): Die ganze Datei steht unter ODC-BY 1.0, darum tragen alle
 * Ebenen den Hinweis auf PB2002. MapLibre zeigt Angaben nur für sichtbare Layer und nennt gleiche Angaben nur einmal.
 */
export const PLATES_ATTRIBUTION =
  '<a href="https://github.com/fraxen/tectonicplates" target="_blank" rel="noopener noreferrer">PB2002</a> (P. Bird 2003; H. Ahlenius, Nordpil), ' +
  '<a href="https://opendatacommons.org/licenses/by/1-0/" target="_blank" rel="noopener noreferrer">ODC-BY 1.0</a>';

/** Linienbreite, die mit dem Zoom wächst: `world` auf der Weltstufe, `near` ab Zoomstufe 8. */
function widthByZoom(world: number, near: number): ExpressionSpecification {
  return ['interpolate', ['linear'], ['zoom'], 1, world, 8, near];
}

const ROUND = { 'line-cap': 'round', 'line-join': 'round' } as const;

/**
 * Die Zusatzebenen in fester Reihenfolge (unten zuerst): Feuerring-Band, Plattengrenzen. Das Band hat einen weichen
 * Schein und helle Ränder, die Plattengrenzen sind eine dünne, gestrichelte, halbtransparente Linie; die Plattennamen
 * sind DOM-Elemente.
 */
export function buildLayerOverlays(data: LayerDataFile): MapOverlay[] {
  return [
    {
      id: 'ringOfFire',
      data: data.ringOfFire,
      attribution: PLATES_ATTRIBUTION,
      layers: [
        {
          id: 'ringOfFire-glow',
          type: 'line',
          layout: ROUND,
          paint: { 'line-color': LAYER_COLORS.ringFill, 'line-opacity': 0.28, 'line-width': widthByZoom(26, 80), 'line-blur': widthByZoom(10, 32) },
        },
        {
          id: 'ringOfFire-band',
          type: 'line',
          layout: ROUND,
          paint: { 'line-color': LAYER_COLORS.ringFill, 'line-opacity': 0.38, 'line-width': widthByZoom(11, 40) },
        },
        {
          id: 'ringOfFire-edge',
          type: 'line',
          layout: ROUND,
          paint: {
            'line-color': LAYER_COLORS.ringEdge,
            'line-width': 1.2,
            'line-gap-width': widthByZoom(11, 40),
          },
        },
      ],
    },
    {
      id: 'plates',
      data: data.boundaries,
      attribution: PLATES_ATTRIBUTION,
      layers: [
        {
          id: 'plates-line',
          type: 'line',
          layout: { 'line-join': 'round' },
          paint: {
            'line-color': LAYER_COLORS.plate,
            'line-opacity': PLATE_OPACITY,
            'line-width': widthByZoom(1, 1.6),
            // Strich und Lücke in Linienbreiten: kurze Striche, die die Ländergrenzen nicht nachahmen.
            'line-dasharray': [3, 2],
          },
        },
      ],
    },
  ];
}

/** Relative Leuchtdichte einer Farbe `#rrggbb` (WCAG 2). */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Kontrastverhältnis nach WCAG 2 (1 bis 21) zweier Farben `#rrggbb` oder relativer Leuchtdichten. */
export function contrastRatio(a: string | number, b: string | number): number {
  const [light, dark] = [a, b].map((v) => (typeof v === 'number' ? v : luminance(v))).sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

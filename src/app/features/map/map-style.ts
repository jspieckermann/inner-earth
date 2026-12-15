import type { ProjectionSpecification, StyleSpecification } from 'maplibre-gl';

export type MapMode = 'globe' | 'flat';

/**
 * Zoomstufen (Richtwerte, im Prototyp zu justieren): Der Globus wird auf „Welt“ und „Kontinent / Region“
 * gezeigt und geht zwischen diesen Werten fließend in die flache Karte („Land / Gebiet“) über.
 */
export const GLOBE_TO_FLAT_START_ZOOM = 4;
export const GLOBE_TO_FLAT_END_ZOOM = 5.5;

export const INITIAL_VIEW = { center: [12, 25] as [number, number], zoom: 1.4 };

export const MAP_COLORS = {
  ocean: '#0f3354',
  land: '#6e6152',
  coast: '#a39380',
  border: '#8f8170',
} as const;

export const NATURAL_EARTH_ATTRIBUTION =
  '<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener noreferrer">Natural Earth</a>';

/** Projektion je Modus: Globus mit zoomabhängigem Übergang zur flachen Karte bzw. durchgehend flach. */
export function projectionFor(mode: MapMode): ProjectionSpecification {
  if (mode === 'flat') return { type: 'mercator' };
  return {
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
}

/** Kartenstil ohne Beschriftungen: Ozean, Landflächen, Küstenlinie, Ländergrenzen (Natural Earth, lokal). */
export function buildMapStyle(mode: MapMode, dataBaseUrl: string): StyleSpecification {
  return {
    version: 8,
    projection: projectionFor(mode),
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
      { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': MAP_COLORS.land } },
      {
        id: 'coast',
        type: 'line',
        source: 'land',
        paint: { 'line-color': MAP_COLORS.coast, 'line-width': 0.8 },
      },
      {
        id: 'borders',
        type: 'line',
        source: 'borders',
        paint: { 'line-color': MAP_COLORS.border, 'line-width': 0.6, 'line-opacity': 0.8 },
      },
    ],
  };
}

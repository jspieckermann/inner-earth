import { LngLat, MapMarkerHandle, WorldMapInstance } from './map-factory';
import { MapLabelLayer } from './map-label-layer';
import { LabelProperties, LayerDataFile } from './map-layer-catalog';

const point = (id: string, de: string, en: string, coordinates: [number, number]) => ({
  type: 'Feature' as const,
  properties: { id, de, en } satisfies LabelProperties,
  geometry: { type: 'Point' as const, coordinates },
});

const DATA: LayerDataFile = {
  meta: {},
  boundaries: { type: 'FeatureCollection', features: [] },
  ringOfFire: { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: [] } },
  plates: {
    type: 'FeatureCollection',
    features: [
      point('pacific', 'Pazifische Platte', 'Pacific Plate', [-160, 2]),
      point('nazca', 'Nazca-Platte', 'Nazca Plate', [-88, -20]),
    ],
  },
};

function setup() {
  const container = document.createElement('div');
  const markers: { lngLat: LngLat; element: HTMLElement }[] = [];
  const map = {
    addMarker: (lngLat: LngLat, element: HTMLElement): MapMarkerHandle => {
      container.appendChild(element);
      markers.push({ lngLat, element });
      return { isVisible: () => true, remove: () => element.remove() };
    },
  } as unknown as WorldMapInstance;
  const layer = new MapLabelLayer(map, document, DATA, 'de');
  return { container, markers, layer };
}

const texts = (container: HTMLElement) => Array.from(container.querySelectorAll('.map-label-text')).map((t) => t.textContent);

describe('MapLabelLayer', () => {
  it('shows the plate names only while the layer is on', () => {
    const { container, markers, layer } = setup();
    expect(container.children.length).toBe(0);

    layer.setVisible(true);
    layer.setVisible(true);
    expect(texts(container)).toEqual(['Pazifische Platte', 'Nazca-Platte']);
    expect(markers.map((m) => m.lngLat)).toEqual([
      [-160, 2],
      [-88, -20],
    ]);

    layer.setVisible(false);
    layer.setVisible(false);
    expect(container.children.length).toBe(0);
    layer.setVisible(true);
    layer.destroy();
    expect(container.children.length).toBe(0);
  });

  it('names the plates in the chosen language, also after a language change', () => {
    const { container, layer } = setup();
    layer.setLanguage('en');
    layer.setVisible(true);
    expect(texts(container)).toEqual(['Pacific Plate', 'Nazca Plate']);
    layer.setLanguage('de');
    expect(texts(container)).toEqual(['Pazifische Platte', 'Nazca-Platte']);
  });

  it('hides the labels from assistive technology and keeps them out of the tab order', () => {
    const { container, layer } = setup();
    layer.setVisible(true);
    const labels = Array.from(container.querySelectorAll<HTMLElement>('.map-label'));
    expect(labels.length).toBe(2);
    labels.forEach((label) => expect(label.getAttribute('aria-hidden')).toBe('true'));
    expect(container.querySelectorAll('button, a, input, [tabindex]').length).toBe(0);
    expect(labels.map((l) => l.dataset['label'])).toEqual(['pacific', 'nazca']);
  });
});

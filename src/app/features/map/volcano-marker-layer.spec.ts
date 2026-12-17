import { EnvironmentInjector } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Volcano, VolcanoStatus } from '../../core/volcanoes/volcano';
import { LngLat, MapBounds, MapMarkerHandle, ScreenOffset, WorldMapInstance } from './map-factory';
import { MAX_ZOOM } from './map-style';
import { VolcanoClusterIndex } from './volcano-cluster-index';
import { spreadOffset, VolcanoLayerEvents, VolcanoMarkerLayer } from './volcano-marker-layer';

const volcano = (id: string, coordinates: LngLat, status: VolcanoStatus = 'sleeping'): Volcano => ({
  id,
  gvpNumber: 1,
  name: { de: id, en: id },
  country: { de: 'Testland', en: 'Testland' },
  coordinates,
  elevation: 1000,
  type: 'stratovolcano',
  status,
  lastEruption: { kind: 'year', year: 1900 },
  hasDetailPage: false,
});

// Drei Vulkane nah beieinander in Italien, einer weit weg in Japan, zwei an exakt derselben Stelle auf Island.
const VOLCANOES = [
  volcano('c', [14.43, 40.82], 'active'),
  volcano('a', [14.0, 40.5]),
  volcano('b', [14.2, 40.7]),
  volcano('far', [138.73, 35.36]),
  volcano('twin-1', [-19.0, 64.0]),
  volcano('twin-2', [-19.0, 64.0], 'active'),
];

interface FakeMarker {
  lngLat: LngLat;
  element: HTMLElement;
  offset?: ScreenOffset;
  visible: boolean;
  removed: boolean;
}

/** Karte ohne Darstellung: Marker landen als Kinder eines Containers im Dokument, damit Fokus funktioniert. */
class FakeMap {
  readonly container = document.body.appendChild(document.createElement('div'));
  markers: FakeMarker[] = [];
  view = { center: [0, 0] as [number, number], zoom: MAX_ZOOM };
  bounds: MapBounds = { west: -180, south: -85, east: 180, north: 85 };

  addMarker(lngLat: LngLat, element: HTMLElement, options?: { offset?: ScreenOffset }): MapMarkerHandle {
    const marker: FakeMarker = { lngLat, element, offset: options?.offset, visible: true, removed: false };
    this.container.appendChild(element);
    this.markers.push(marker);
    return {
      isVisible: () => marker.visible,
      remove: () => {
        marker.removed = true;
        element.remove();
      },
    };
  }
  getView() {
    return this.view;
  }
  getBounds() {
    return this.bounds;
  }
  live() {
    return this.markers.filter((m) => !m.removed);
  }
}

describe('VolcanoMarkerLayer', () => {
  let map: FakeMap;
  let events: { [K in keyof VolcanoLayerEvents]: ReturnType<typeof vi.fn> };
  let layer: VolcanoMarkerLayer;

  beforeEach(() => {
    localStorage.clear();
    map = new FakeMap();
    events = { select: vi.fn(), reveal: vi.fn(), zoomTo: vi.fn(), focusMap: vi.fn() };
    layer = new VolcanoMarkerLayer(
      TestBed.inject(EnvironmentInjector),
      map as unknown as WorldMapInstance,
      events as unknown as VolcanoLayerEvents,
    );
    layer.setIndex(new VolcanoClusterIndex(VOLCANOES));
  });

  afterEach(() => {
    layer.destroy();
    map.container.remove();
  });

  const keys = () => [...map.container.querySelectorAll<HTMLElement>('[data-key]')].map((e) => e.dataset['key']);
  const clusterButton = () => map.container.querySelector<HTMLButtonElement>('button.cluster')!;
  const zoom = (z: number) => {
    map.view = { ...map.view, zoom: z };
    layer.update();
  };

  it('shows single markers on the largest zoom level, ordered west to east, and groups when zoomed out', () => {
    // Die Zwillinge liegen auch auf der größten Zoomstufe zusammen: eine Gruppe, die sich auffächert.
    expect(keys()).toEqual([expect.stringMatching(/^c:/), 'v:a', 'v:b', 'v:c', 'v:far']);
    expect(layer.button('a')?.getAttribute('data-volcano')).toBe('a');
    expect(layer.button('twin-1')).toBeNull();

    const far = layer.button('far');
    zoom(0);
    expect(keys()).toEqual([expect.stringMatching(/^c:/), expect.stringMatching(/^c:/), 'v:far']);
    // Unveränderte Elemente bleiben erhalten.
    expect(layer.button('far')).toBe(far);
    const italy = map.container.querySelectorAll('button.cluster')[1];
    expect(italy.getAttribute('aria-label')).toContain('3');
  });

  it('only creates markers inside the bounds once the map is flat', () => {
    map.bounds = { west: 130, south: 30, east: 145, north: 40 };
    zoom(MAX_ZOOM);
    expect(keys()).toEqual(['v:far']);
    // Auf dem Globus zählt die ganze Erde.
    zoom(1);
    expect(keys().length).toBe(3);
  });

  it('passes keyboard focus to the group that now contains the focused volcano', () => {
    layer.button('b')!.focus();
    zoom(0);
    const focused = document.activeElement as HTMLElement;
    expect(focused.closest('.cluster')).not.toBeNull();
    expect(focused.getAttribute('aria-label')).toContain('3');
  });

  it('focuses the map when no element is left after the focused one disappears', () => {
    layer.button('far')!.focus();
    map.bounds = { west: 0, south: -10, east: 1, north: -9 };
    zoom(MAX_ZOOM);
    expect(keys()).toEqual([]);
    expect(events.focusMap).toHaveBeenCalled();
  });

  it('zooms into a group and moves keyboard focus to its westernmost volcano', () => {
    zoom(0);
    const italy = map.container.querySelectorAll<HTMLButtonElement>('button.cluster')[1];
    italy.focus();
    italy.click(); // detail 0: per Tastatur ausgelöst
    expect(events.zoomTo).toHaveBeenCalledTimes(1);
    const [center, target] = events.zoomTo.mock.calls[0] as [LngLat, number];
    expect(center[0]).toBeCloseTo(14.2, 0);
    expect(target).toBeGreaterThan(0);
    expect(target).toBeLessThanOrEqual(MAX_ZOOM);

    zoom(MAX_ZOOM);
    expect((document.activeElement as HTMLElement).getAttribute('data-volcano')).toBe('a');
  });

  it('keeps the focus wish while the camera passes intermediate zoom levels and drops it once settled', () => {
    zoom(0);
    const italy = map.container.querySelectorAll<HTMLButtonElement>('button.cluster')[1];
    italy.focus();
    italy.click();
    const [, target] = events.zoomTo.mock.calls[0] as [LngLat, number];
    // Zwischenstufe: Die Gruppe ist weg, die Kinder gibt es noch nicht. Der Fokus geht vorerst an das nächste Element.
    zoom(1);
    expect(document.activeElement).not.toBe(document.body);
    zoom(target);
    expect((document.activeElement as HTMLElement).getAttribute('data-volcano')).toBe('a');

    // Steht die Kamera, verfällt ein unerfüllter Wunsch: Ein späteres Update zieht den Fokus nicht mehr um.
    zoom(0);
    const group = map.container.querySelectorAll<HTMLButtonElement>('button.cluster')[1];
    group.focus();
    group.click();
    map.view = { ...map.view, zoom: 1 };
    layer.update(true);
    layer.button('far')!.focus();
    zoom(MAX_ZOOM);
    expect((document.activeElement as HTMLElement).getAttribute('data-volcano')).toBe('far');
  });

  it('does not move focus after a group was opened with the mouse', () => {
    zoom(0);
    const italy = map.container.querySelectorAll<HTMLButtonElement>('button.cluster')[1];
    italy.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
    zoom(MAX_ZOOM);
    expect(document.activeElement).toBe(document.body);
  });

  it('spreads out volcanoes at the same spot, selects one and closes with focus back on the group', () => {
    const group = clusterButton();
    expect(group.getAttribute('aria-label')).toContain('Auffächern');
    group.focus();
    group.click();
    expect(events.zoomTo).not.toHaveBeenCalled();
    expect(layer.spreadOpen).toBe(true);

    const spread = map.live().filter((m) => m.offset);
    for (const [lng, lat] of spread.map((m) => m.lngLat)) {
      expect(lng).toBeCloseTo(-19, 4);
      expect(lat).toBeCloseTo(64, 4);
    }
    expect(spread.map((m) => m.offset)).toEqual([spreadOffset(0, 2), spreadOffset(1, 2)]);
    expect(map.container.querySelector('.volcano-spread-lines path')?.getAttribute('d')).toContain('M');
    expect((document.activeElement as HTMLElement).getAttribute('data-volcano')).toBe('twin-1');

    layer.button('twin-2')!.click();
    expect(events.select).toHaveBeenCalledWith(VOLCANOES[5], true);

    layer.button('twin-1')!.focus();
    layer.closeSpread();
    expect(layer.spreadOpen).toBe(false);
    expect(map.container.querySelector('.volcano-spread-lines')).toBeNull();
    expect(layer.button('twin-1')).toBeNull();
    expect(document.activeElement).toBe(clusterButton());
  });

  it('closes the spread when its group disappears', () => {
    clusterButton().click();
    map.bounds = { west: 130, south: 30, east: 145, north: 40 };
    zoom(MAX_ZOOM);
    expect(layer.spreadOpen).toBe(false);
    expect(map.container.querySelector('.volcano-spread-lines')).toBeNull();
  });

  it('asks the map to reveal a focused marker or group that is hidden behind the globe', () => {
    map.markers.find((m) => m.element.dataset['key'] === 'v:far')!.visible = false;
    layer.button('far')!.focus();
    expect(events.reveal).toHaveBeenCalledWith([138.73, 35.36]);

    map.markers.find((m) => m.element.dataset['key']?.startsWith('c:'))!.visible = false;
    clusterButton().focus();
    const [lng, lat] = events.reveal.mock.lastCall![0] as LngLat;
    expect(lng).toBeCloseTo(-19, 4);
    expect(lat).toBeCloseTo(64, 4);
  });

  it('focuses a volcano, or the group containing it, when the preview closes', () => {
    layer.focusVolcano(VOLCANOES[3]);
    expect((document.activeElement as HTMLElement).getAttribute('data-volcano')).toBe('far');
    layer.focusVolcano(VOLCANOES[4]);
    expect(document.activeElement).toBe(clusterButton());
  });

  it('removes every marker when destroyed', () => {
    clusterButton().click();
    layer.destroy();
    expect(map.live()).toEqual([]);
    expect(map.container.children.length).toBe(0);
  });

  it('places spread markers on a circle clockwise from the top', () => {
    expect(spreadOffset(0, 4)).toEqual([0, -40]);
    expect(spreadOffset(1, 4)).toEqual([40, 0]);
    expect(spreadOffset(0, 10)).toEqual([0, -90]);
  });
});

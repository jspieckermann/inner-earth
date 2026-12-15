import { TestBed } from '@angular/core/testing';
import { SettingsService } from '../../core/settings/settings.service';
import { createMapLibreMap, isWebGLSupported } from './map-factory';
import { MapStateService } from './map-state.service';
import { buildMapStyle, GLOBE_TO_FLAT_END_ZOOM, GLOBE_TO_FLAT_START_ZOOM, MAP_COLORS, projectionFor } from './map-style';

const mapMock = vi.hoisted(() => {
  const listeners: Record<string, () => void> = {};
  const instance = {
    touchZoomRotate: { disableRotation: vi.fn() },
    keyboard: { disableRotation: vi.fn() },
    setProjection: vi.fn(),
    zoomIn: vi.fn(),
    zoomOut: vi.fn(),
    getCenter: () => ({ lng: 10, lat: 20 }),
    getZoom: () => 2.5,
    getCanvas: () => canvas,
    on: vi.fn((type: string, l: () => void) => (listeners[type] = l)),
    remove: vi.fn(),
  };
  const canvas = { setAttribute: vi.fn() };
  return {
    instance,
    canvas,
    listeners,
    Map: vi.fn(function () {
      return instance;
    }),
    setWorkerUrl: vi.fn(),
  };
});

vi.mock('maplibre-gl', () => ({ Map: mapMock.Map, setWorkerUrl: mapMock.setWorkerUrl }));

describe('map style', () => {
  it('uses a globe that blends into a flat map at country zoom', () => {
    expect(projectionFor('globe')).toEqual({
      type: [
        'interpolate',
        ['linear'],
        ['zoom'],
        GLOBE_TO_FLAT_START_ZOOM,
        'vertical-perspective',
        GLOBE_TO_FLAT_END_ZOOM,
        'mercator',
      ],
    });
    expect(projectionFor('flat')).toEqual({ type: 'mercator' });
  });

  it('draws ocean, land, coast and borders from local Natural Earth data without labels', () => {
    const style = buildMapStyle('flat', '/data/');
    expect(style.projection).toEqual({ type: 'mercator' });
    expect(style.layers.map((l) => l.type)).toEqual(['background', 'fill', 'line', 'line']);
    expect(style.layers.some((l) => l.type === 'symbol')).toBe(false);
    expect(style.layers[0]).toMatchObject({ paint: { 'background-color': MAP_COLORS.ocean } });
    expect(style.sources['land']).toMatchObject({ type: 'geojson', data: '/data/land.geojson' });
    expect(JSON.stringify(style.sources['land'])).toContain('Natural Earth');
    expect(style.sources['borders']).toMatchObject({ data: '/data/country-borders.geojson' });
  });
});

describe('MapStateService', () => {
  beforeEach(() => localStorage.clear());

  it('starts as globe and follows a change of the animation setting', () => {
    const state = TestBed.inject(MapStateService);
    expect(state.mode()).toBe('globe');
    expect(state.welcomeDismissed()).toBe(false);

    TestBed.inject(SettingsService).setReduceMotion(true);
    expect(state.mode()).toBe('flat');

    state.mode.set('globe');
    state.dismissWelcome();
    expect(state.mode()).toBe('globe');
    expect(state.welcomeDismissed()).toBe(true);
  });
});

describe('isWebGLSupported', () => {
  it('detects a WebGL context', () => {
    const doc = { createElement: () => ({ getContext: (t: string) => (t === 'webgl' ? {} : null) }) };
    expect(isWebGLSupported(doc as unknown as Document)).toBe(true);
  });

  it('reports no support without a context or on errors', () => {
    const none = { createElement: () => ({ getContext: () => null }) };
    const broken = {
      createElement: () => {
        throw new Error('no canvas');
      },
    };
    expect(isWebGLSupported(none as unknown as Document)).toBe(false);
    expect(isWebGLSupported(broken as unknown as Document)).toBe(false);
  });
});

describe('createMapLibreMap', () => {
  it('creates a MapLibre map without rotation and wraps it', async () => {
    const container = document.createElement('div');
    const map = await createMapLibreMap({
      container,
      style: buildMapStyle('globe', '/data/'),
      view: { center: [12, 25], zoom: 1.4 },
      label: 'Interaktive Weltkarte',
      reduceMotion: true,
    });

    expect(mapMock.setWorkerUrl).toHaveBeenCalledWith(expect.stringMatching(/vendor\/maplibre\/maplibre-gl-worker\.mjs$/));
    expect(mapMock.Map).toHaveBeenCalledWith(
      expect.objectContaining({
        container,
        center: [12, 25],
        zoom: 1.4,
        dragRotate: false,
        fadeDuration: 0,
        locale: { 'Map.Title': 'Interaktive Weltkarte' },
      }),
    );
    expect(mapMock.instance.touchZoomRotate.disableRotation).toHaveBeenCalled();

    map.setProjection({ type: 'mercator' });
    map.zoomIn(false);
    map.zoomOut(true);
    map.setLabel('Interactive world map');
    expect(mapMock.instance.setProjection).toHaveBeenCalledWith({ type: 'mercator' });
    expect(mapMock.instance.zoomIn).toHaveBeenCalledWith({ animate: false });
    expect(mapMock.instance.zoomOut).toHaveBeenCalledWith({ animate: true });
    expect(mapMock.canvas.setAttribute).toHaveBeenCalledWith('aria-label', 'Interactive world map');
    expect(map.getView()).toEqual({ center: [10, 20], zoom: 2.5 });

    const zoomEnd = vi.fn();
    const error = vi.fn();
    map.onZoomEnd(zoomEnd);
    map.onError(error);
    mapMock.listeners['zoomend']();
    mapMock.listeners['error']();
    expect(zoomEnd).toHaveBeenCalledWith(2.5);
    expect(error).toHaveBeenCalled();

    map.remove();
    expect(mapMock.instance.remove).toHaveBeenCalled();
  });
});

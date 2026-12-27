import { TestBed } from '@angular/core/testing';
import type { FeatureCollection } from 'geojson';
import { GlobeGlow } from './globe-glow';
import {
  createMapLibreMap,
  globeRadius,
  isWebGLSupported,
  limitToGlobe,
  MapOverlay,
  visibleGlobeRadius,
  zoomForGlobeRadius,
  zoomForVisibleGlobe,
} from './map-factory';
import { MapStateService } from './map-state.service';
import { LayerDataFile } from './map-layer-catalog';
import {
  buildLayerOverlays,
  buildMapStyle,
  buildRelief,
  contrastRatio,
  globeShare,
  LAYER_COLORS,
  PLATE_OPACITY,
  PLATES_ATTRIBUTION,
  GLOBE_PROJECTION,
  GLOBE_TO_FLAT_END_ZOOM,
  GLOBE_TO_FLAT_START_ZOOM,
  INITIAL_VIEW,
  MAP_COLORS,
  MAX_ZOOM,
  NATURAL_EARTH_ATTRIBUTION,
  RELIEF_ATTRIBUTION,
  RELIEF_MAX_LUMINANCE,
  zoomLevel,
} from './map-style';

const mapMock = vi.hoisted(() => {
  const listeners: Record<string, (event?: unknown) => void> = {};
  const container = { clientWidth: 800, clientHeight: 600 };
  const instance = {
    easeTo: vi.fn(),
    project: vi.fn(() => ({ x: 100, y: 100 })),
    getContainer: () => container,
    touchZoomRotate: { disableRotation: vi.fn() },
    keyboard: { disableRotation: vi.fn() },
    zoomIn: vi.fn(),
    zoomOut: vi.fn(),
    setZoom: vi.fn(),
    setMinZoom: vi.fn(),
    getCenter: () => ({ lng: 10, lat: 20 }),
    getZoom: () => 2.5,
    getBounds: () => ({ getWest: () => -10, getSouth: () => 30, getEast: () => 40, getNorth: () => 60 }),
    getCanvas: () => canvas,
    on: vi.fn((type: string, l: (event?: unknown) => void) => (listeners[type] = l)),
    addSource: vi.fn(),
    addLayer: vi.fn(),
    setPaintProperty: vi.fn(),
    setLayoutProperty: vi.fn(),
    remove: vi.fn(),
  };
  const canvas = { setAttribute: vi.fn() };
  const marker = { setLngLat: vi.fn(), addTo: vi.fn(), remove: vi.fn() };
  marker.setLngLat.mockReturnValue(marker);
  marker.addTo.mockReturnValue(marker);
  return {
    instance,
    canvas,
    listeners,
    marker,
    Map: vi.fn(function () {
      return instance;
    }),
    Marker: vi.fn(function () {
      return marker;
    }),
    setWorkerUrl: vi.fn(),
  };
});

vi.mock('maplibre-gl', () => ({ Map: mapMock.Map, Marker: mapMock.Marker, setWorkerUrl: mapMock.setWorkerUrl }));

describe('map style', () => {
  it('uses a globe that blends into a flat map at country zoom', () => {
    expect(GLOBE_PROJECTION).toEqual({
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
  });

  it('draws ocean, land, coast and borders from local Natural Earth data without labels', () => {
    const style = buildMapStyle('/data/');
    expect(style.projection).toEqual(GLOBE_PROJECTION);
    expect(style.layers.map((l) => l.type)).toEqual(['background', 'fill', 'line', 'line']);
    expect(style.layers.some((l) => l.type === 'symbol')).toBe(false);
    expect(style.layers[0]).toMatchObject({ paint: { 'background-color': MAP_COLORS.ocean } });
    expect(style.sources['land']).toMatchObject({ type: 'geojson', data: '/data/land.geojson' });
    expect(JSON.stringify(style.sources['land'])).toContain('Natural Earth');
    expect(style.sources['borders']).toMatchObject({ data: '/data/country-borders.geojson' });
  });
});

describe('realistic globe', () => {
  it('shows a relief from own tiles below coast and borders and names its sources', () => {
    const { source, below, covers } = buildRelief('https://example.org/data/');
    expect(source).toEqual({
      type: 'raster',
      tiles: ['https://example.org/data/globe/{z}/{x}/{y}.webp'],
      tileSize: 512,
      maxzoom: 5,
      attribution: RELIEF_ATTRIBUTION,
    });
    expect(RELIEF_ATTRIBUTION).toContain('NOAA, USGS');
    expect(RELIEF_ATTRIBUTION).toContain('NASA');
    expect(RELIEF_ATTRIBUTION).not.toContain(NATURAL_EARTH_ATTRIBUTION);
    const ids = buildMapStyle('/data/').layers.map((l) => l.id);
    expect(ids.slice(ids.indexOf(below) - 1)).toEqual([covers, 'coast', 'borders']);
  });

  it('starts without the relief, so that its tiles cannot delay the map', () => {
    expect(Object.keys(buildMapStyle('/data/').sources)).toEqual(['land', 'borders']);
  });

  it('surrounds the globe with a glow that fades out until the map is flat', async () => {
    const fixture = TestBed.createComponent(GlobeGlow);
    fixture.componentRef.setInput('radius', 200);
    fixture.componentRef.setInput('strength', 0.4);
    await fixture.whenStable();
    const glow = fixture.nativeElement as HTMLElement;
    expect(glow.getAttribute('aria-hidden')).toBe('true');
    // Feste Größe in Pixeln, skaliert auf die Kugel und 2,5 % darüber hinaus
    expect(glow.style.height).toBe(glow.style.width);
    expect(Number(glow.style.scale) * parseFloat(glow.style.width)).toBeCloseTo(410);
    expect(glow.style.opacity).toBe('0.4');

    expect(globeShare(1.4)).toBe(1);
    expect(globeShare(GLOBE_TO_FLAT_START_ZOOM)).toBe(1);
    expect(globeShare((GLOBE_TO_FLAT_START_ZOOM + GLOBE_TO_FLAT_END_ZOOM) / 2)).toBeCloseTo(0.5);
    expect(globeShare(GLOBE_TO_FLAT_END_ZOOM)).toBe(0);
    expect(globeShare(MAX_ZOOM)).toBe(0);
  });

  it('draws nothing of the atmosphere on the map itself, so that contrasts hold up to the rim', () => {
    expect(buildMapStyle('/data/').sky).toBeUndefined();
  });

  it.each([
    [false, 300],
    [true, 0],
  ])('inserts the relief below the given layer (reduced motion: %s, fade: %i ms)', async (reduceMotion, fade) => {
    mapMock.instance.addSource.mockClear();
    mapMock.instance.addLayer.mockClear();
    const map = await createMapLibreMap({
      container: document.createElement('div'),
      style: buildMapStyle('/data/'),
      view: { center: [12, 25], zoom: 1.4 },
      label: 'Interaktive Weltkarte',
      reduceMotion,
    });
    const relief = buildRelief('/data/');
    map.addRelief(relief);
    expect(mapMock.instance.addSource).toHaveBeenCalledExactlyOnceWith('relief', relief.source);
    expect(mapMock.instance.addLayer).toHaveBeenCalledExactlyOnceWith(
      { id: 'relief', type: 'raster', source: 'relief', paint: { 'raster-fade-duration': fade } },
      'coast',
    );
  });
});

describe('land below the relief', () => {
  async function relief() {
    const map = await createMapLibreMap({
      container: document.createElement('div'),
      style: buildMapStyle('/data/'),
      view: { center: [12, 25], zoom: 1.4 },
      label: 'Interaktive Weltkarte',
      reduceMotion: false,
    });
    map.addRelief(buildRelief('/data/'));
    mapMock.instance.setPaintProperty.mockClear();
    const fire = (type: string, event = {}) => mapMock.listeners[type](event);
    const opacities = () => mapMock.instance.setPaintProperty.mock.calls.map(([layer, property, value]) => [layer, property, value]);
    return { fire, opacities };
  }
  const HIDDEN = ['land', 'fill-opacity', 0];
  const SHOWN = ['land', 'fill-opacity', 1];

  it('is only drawn while tiles of the relief are loading', async () => {
    const { fire, opacities } = await relief();
    fire('sourcedataloading', { sourceId: 'relief', tile: {} });
    expect(opacities()).toEqual([]);
    fire('idle');
    fire('idle');
    expect(opacities()).toEqual([HIDDEN]);
    fire('sourcedataloading', { sourceId: 'plates', tile: {} });
    fire('sourcedata', { sourceId: 'relief', tile: { state: 'loaded' } });
    expect(opacities()).toEqual([HIDDEN]);
    fire('sourcedataloading', { sourceId: 'relief', tile: {} });
    expect(opacities()).toEqual([HIDDEN, SHOWN]);
  });

  it.each([
    ['cannot be loaded', 'error', { sourceId: 'relief' }],
    ['does not exist', 'sourcedata', { sourceId: 'relief', tile: { state: 'errored' } }],
  ])('stays visible as soon as a tile %s', async (_, type, event) => {
    const { fire, opacities } = await relief();
    fire('idle');
    fire('error', { sourceId: 'land' });
    expect(opacities()).toEqual([HIDDEN]);
    fire(type, event);
    fire('idle');
    expect(opacities()).toEqual([HIDDEN, SHOWN]);
  });
});

describe('MapStateService', () => {
  it('starts with the initial view and remembers a closed welcome text', () => {
    const state = TestBed.inject(MapStateService);
    expect(state.view()).toEqual(INITIAL_VIEW);
    expect(state.welcomeDismissed()).toBe(false);

    state.dismissWelcome();
    expect(state.welcomeDismissed()).toBe(true);
  });

  it('remembers the selected volcano for the session', () => {
    const state = TestBed.inject(MapStateService);
    expect(state.selectedVolcanoId()).toBeNull();
    state.selectVolcano('fuji');
    expect(state.selectedVolcanoId()).toBe('fuji');
  });

  it('starts without layers and switches them on and off independently for the session', () => {
    const state = TestBed.inject(MapStateService);
    expect(state.layers().size).toBe(0);
    state.setLayer('plates', true);
    state.setLayer('ringOfFire', true);
    const both = state.layers();
    state.setLayer('plates', true);
    expect(state.layers()).toBe(both);
    expect([...state.layers()]).toEqual(['plates', 'ringOfFire']);
    state.setLayer('plates', false);
    expect([...TestBed.inject(MapStateService).layers()]).toEqual(['ringOfFire']);
    state.clearLayers();
    expect(state.layers().size).toBe(0);
    const empty = state.layers();
    state.clearLayers();
    expect(state.layers()).toBe(empty);
  });

  it('starts every session with the most famous volcanoes and keeps the chosen mode in the service', () => {
    const state = TestBed.inject(MapStateService);
    expect(state.showAll()).toBe(false);
    state.showAll.set(true);
    expect(TestBed.inject(MapStateService).showAll()).toBe(true);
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
      style: buildMapStyle('/data/'),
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
        maxZoom: MAX_ZOOM,
        fadeDuration: 0,
        locale: { 'Map.Title': 'Interaktive Weltkarte' },
      }),
    );
    expect(mapMock.instance.touchZoomRotate.disableRotation).toHaveBeenCalled();

    map.zoomIn(false);
    map.zoomOut(true);
    map.setZoom(2.3);
    expect(mapMock.instance.setZoom).toHaveBeenCalledWith(2.3);
    map.setMinZoom(0.5);
    expect(mapMock.instance.setMinZoom).toHaveBeenCalledWith(0.5);
    map.setLabel('Interactive world map');
    expect(mapMock.instance.zoomIn).toHaveBeenCalledWith({ animate: false });
    expect(mapMock.instance.zoomOut).toHaveBeenCalledWith({ animate: true });
    expect(mapMock.canvas.setAttribute).toHaveBeenCalledWith('aria-label', 'Interactive world map');
    expect(map.getView()).toEqual({ center: [10, 20], zoom: 2.5 });

    const zoomEnd = vi.fn();
    const error = vi.fn();
    const resize = vi.fn();
    map.onZoomEnd(zoomEnd);
    map.onError(error);
    map.onResize(resize);
    mapMock.listeners['zoomend']();
    mapMock.listeners['error']();
    mapMock.listeners['resize']();
    expect(zoomEnd).toHaveBeenCalledWith(2.5);
    expect(resize).toHaveBeenCalled();
    expect(error).toHaveBeenCalled();

    map.remove();
    expect(mapMock.instance.remove).toHaveBeenCalled();
  });

  it('adds markers that hide behind the globe and aligns the camera', async () => {
    const map = await createMapLibreMap({
      container: document.createElement('div'),
      style: buildMapStyle('/data/'),
      view: { center: [12, 25], zoom: 1.4 },
      label: 'Interaktive Weltkarte',
      reduceMotion: false,
    });
    const element = document.createElement('div');
    const handle = map.addMarker([14.4, 40.8], element);
    expect(mapMock.Marker).toHaveBeenCalledWith({ element, opacityWhenCovered: '0' });
    expect(mapMock.marker.setLngLat).toHaveBeenCalledWith([14.4, 40.8]);
    expect(handle.isVisible()).toBe(true);

    mapMock.instance.project.mockReturnValueOnce({ x: 900, y: 100 });
    expect(handle.isVisible()).toBe(false);
    element.classList.add('maplibregl-marker-covered');
    expect(handle.isVisible()).toBe(false);
    handle.remove();
    expect(mapMock.marker.remove).toHaveBeenCalled();

    map.easeTo([14.4, 40.8], { animate: false, offset: [-200, 0] });
    expect(mapMock.instance.easeTo).toHaveBeenCalledWith({ center: [14.4, 40.8], animate: false, offset: [-200, 0] });

    const click = vi.fn();
    map.onMapClick(click);
    element.classList.add('maplibregl-marker');
    const button = element.appendChild(document.createElement('button'));
    mapMock.listeners['click']({ originalEvent: { target: button } });
    expect(click).not.toHaveBeenCalled();
    mapMock.listeners['click']({ originalEvent: { target: document.createElement('canvas') } });
    expect(click).toHaveBeenCalledTimes(1);
  });

  it('reports camera movements and bounds, zooms while aligning and offsets markers', async () => {
    const map = await createMapLibreMap({
      container: document.createElement('div'),
      style: buildMapStyle('/data/'),
      view: { center: [12, 25], zoom: 1.4 },
      label: 'Interaktive Weltkarte',
      reduceMotion: false,
    });
    expect(map.getBounds()).toEqual({ west: -10, south: 30, east: 40, north: 60 });

    const move = vi.fn();
    const moveEnd = vi.fn();
    const zoomStart = vi.fn();
    map.onMove(move);
    map.onMoveEnd(moveEnd);
    map.onZoomStart(zoomStart);
    mapMock.listeners['move']();
    mapMock.listeners['moveend']();
    mapMock.listeners['zoomstart']();
    expect(move).toHaveBeenCalled();
    expect(moveEnd).toHaveBeenCalled();
    expect(zoomStart).toHaveBeenCalled();

    map.easeTo([14.4, 40.8], { animate: true, zoom: 6 });
    expect(mapMock.instance.easeTo).toHaveBeenLastCalledWith({ center: [14.4, 40.8], animate: true, offset: [0, 0], zoom: 6 });

    const element = document.createElement('div');
    map.addMarker([14.4, 40.8], element, { offset: [30, -10] });
    expect(mapMock.Marker).toHaveBeenLastCalledWith({ element, opacityWhenCovered: '0', offset: [30, -10] });
  });
});

describe('createMapLibreMap overlays', () => {
  it('adds each overlay once as hidden source layers above the base map and switches their visibility', async () => {
    const map = await createMapLibreMap({
      container: document.createElement('div'),
      style: buildMapStyle('/data/'),
      view: { center: [12, 25], zoom: 1.4 },
      label: 'Interaktive Weltkarte',
      reduceMotion: false,
    });
    const data: FeatureCollection = { type: 'FeatureCollection', features: [] };
    const overlay: MapOverlay = {
      id: 'plates',
      data,
      attribution: 'PB2002',
      layers: [
        { id: 'plates-glow', type: 'line', paint: { 'line-blur': 4 } },
        { id: 'plates-core', type: 'line', layout: { 'line-cap': 'round' } },
      ],
    };
    mapMock.instance.addSource.mockClear();
    mapMock.instance.addLayer.mockClear();
    map.addOverlay(overlay);
    map.addOverlay(overlay);
    expect(mapMock.instance.addSource).toHaveBeenCalledTimes(1);
    expect(mapMock.instance.addSource).toHaveBeenCalledWith('plates', { type: 'geojson', data, attribution: 'PB2002' });
    expect(mapMock.instance.addLayer.mock.calls.map(([l]) => l)).toEqual([
      { id: 'plates-glow', type: 'line', source: 'plates', paint: { 'line-blur': 4 }, layout: { visibility: 'none' } },
      { id: 'plates-core', type: 'line', source: 'plates', layout: { 'line-cap': 'round', visibility: 'none' } },
    ]);

    map.setOverlayVisible('plates', true);
    expect(mapMock.instance.setLayoutProperty.mock.calls).toEqual([
      ['plates-glow', 'visibility', 'visible'],
      ['plates-core', 'visibility', 'visible'],
    ]);
    map.setOverlayVisible('plates', false);
    expect(mapMock.instance.setLayoutProperty).toHaveBeenLastCalledWith('plates-core', 'visibility', 'none');
    mapMock.instance.setLayoutProperty.mockClear();
    map.setOverlayVisible('unknown', true);
    expect(mapMock.instance.setLayoutProperty).not.toHaveBeenCalled();
  });
});

describe('zoomLevel', () => {
  it('maps zoom values to the named levels of the concept', () => {
    expect(zoomLevel(1.4)).toBe('world');
    expect(zoomLevel(2.5)).toBe('region');
    expect(zoomLevel(4)).toBe('country');
    expect(zoomLevel(6.9)).toBe('country');
    expect(zoomLevel(7)).toBe('near');
    expect(zoomLevel(MAX_ZOOM)).toBe('near');
  });
});

describe('limitToGlobe', () => {
  it('keeps short offsets and shortens long ones to 60 % of the globe radius', () => {
    // Zoom 0 am Äquator: Radius 512 / 2π ≈ 81,5 px, Grenze ≈ 48,9 px.
    expect(limitToGlobe([0, -40], 0, 0)).toEqual([0, -40]);
    const [x, y] = limitToGlobe([-300, -400], 0, 0);
    expect(Math.hypot(x, y)).toBeCloseTo((512 / (2 * Math.PI)) * 0.6);
    expect(x / y).toBeCloseTo(0.75);
    // Zu den Polen hin ist der Globus größer: Bei 60° Breite verdoppelt sich der Radius.
    expect(Math.hypot(...limitToGlobe([0, -400], 0, 60))).toBeCloseTo((1024 / (2 * Math.PI)) * 0.6);
  });
});

describe('globe size', () => {
  it('converts between zoom and globe radius in pixels', () => {
    expect(globeRadius(0, 0)).toBeCloseTo(512 / (2 * Math.PI));
    expect(globeRadius(1, 60)).toBeCloseTo((4 * 512) / (2 * Math.PI));
    expect(zoomForGlobeRadius(globeRadius(1.7, 25), 25)).toBeCloseTo(1.7);
  });

  it('accounts for perspective: the globe looks smaller than its radius', () => {
    // Gemessen bei 736 px Kartenhöhe: Zoom 1,4 über 25° Breite ergibt eine Kugel mit 198 px sichtbarem Radius.
    expect(zoomForVisibleGlobe(198, 736, 25)).toBeCloseTo(1.4, 1);
    expect(zoomForVisibleGlobe(300, 736, 25)).toBeGreaterThan(zoomForGlobeRadius(300, 25));
    expect(visibleGlobeRadius(zoomForVisibleGlobe(300, 736, 25), 736, 25)).toBeCloseTo(300);
    expect(visibleGlobeRadius(1.4, 0, 25)).toBe(0);
  });

  it.each([87, 90, -87, -90])('stops growing beyond the edge of the map data, like MapLibre (latitude %d)', (latitude) => {
    expect(globeRadius(0, latitude)).toBeCloseTo(globeRadius(0, 85.051129));
    expect(zoomForGlobeRadius(332, latitude)).toBeCloseTo(zoomForGlobeRadius(332, 85.051129));
    // Gemessen beim Ziehen zum Pol bei 736 px Kartenhöhe: Die Kugel behält ihren sichtbaren Radius von 332 px.
    expect(Math.round(visibleGlobeRadius(-1.0831248, 736, latitude))).toBe(332);
  });
});

/** Mischfarbe einer halbtransparenten Farbe über einem Untergrund (alle `#rrggbb`). */
function blend(color: string, background: string, alpha: number): string {
  const channel = (hex: string, i: number) => parseInt(hex.slice(i, i + 2), 16);
  return '#' + [1, 3, 5].map((i) => Math.round(alpha * channel(color, i) + (1 - alpha) * channel(background, i)).toString(16).padStart(2, '0')).join('');
}

describe('layer style', () => {
  const DATA: LayerDataFile = {
    meta: {},
    boundaries: {
      type: 'FeatureCollection',
      features: [
        { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[-30, 0], [-30, 10]] } },
        { type: 'Feature', properties: {}, geometry: { type: 'LineString', coordinates: [[140, 30], [145, 40]] } },
      ],
    },
    ringOfFire: { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: [] } },
    plates: { type: 'FeatureCollection', features: [] },
  };

  it('computes WCAG contrast ratios', () => {
    expect(contrastRatio('#ffffff', '#000000')).toBeCloseTo(21);
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21);
    expect(contrastRatio('#777777', '#777777')).toBe(1);
  });

  it('keeps lines and symbols at least 3:1 and labels at least 4.5:1 against ocean and land', () => {
    // Die Plattengrenze ist halbtransparent: maßgeblich ist die Mischfarbe mit dem Untergrund.
    for (const background of [MAP_COLORS.ocean, MAP_COLORS.land]) {
      expect(contrastRatio(blend(LAYER_COLORS.plate, background, PLATE_OPACITY), background)).toBeGreaterThanOrEqual(3);
      expect(contrastRatio(LAYER_COLORS.ringEdge, background)).toBeGreaterThanOrEqual(3);
    }
    expect(contrastRatio(LAYER_COLORS.label, MAP_COLORS.ocean)).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio(LAYER_COLORS.label, MAP_COLORS.land)).toBeGreaterThanOrEqual(4.5);
  });

  it('keeps the same contrasts against the brightest spot of the relief', () => {
    // Die Kacheln begrenzen nur die Leuchtdichte; die Mischfarbe rechnet darum mit dem Grau dieser Leuchtdichte.
    const brightest = '#6a6a6a';
    expect(contrastRatio(brightest, RELIEF_MAX_LUMINANCE)).toBeLessThan(1.02);
    expect(contrastRatio(blend(LAYER_COLORS.plate, brightest, PLATE_OPACITY), RELIEF_MAX_LUMINANCE)).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(LAYER_COLORS.ringEdge, RELIEF_MAX_LUMINANCE)).toBeGreaterThanOrEqual(3);
    expect(contrastRatio(LAYER_COLORS.label, RELIEF_MAX_LUMINANCE)).toBeGreaterThanOrEqual(4.5);
  });

  it('stacks the band below the plate boundaries with the source named on every layer', () => {
    const overlays = buildLayerOverlays(DATA);
    expect(overlays.map((o) => o.id)).toEqual(['ringOfFire', 'plates']);
    expect(overlays.flatMap((o) => o.layers.map((l) => l.id))).toEqual([
      'ringOfFire-glow',
      'ringOfFire-band',
      'ringOfFire-edge',
      'plates-line',
    ]);
    overlays.forEach((o) => expect(o.attribution).toContain(PLATES_ATTRIBUTION));
    expect(PLATES_ATTRIBUTION).toContain('PB2002');
    expect(PLATES_ATTRIBUTION).toContain('ODC-BY 1.0');
    // Die Plattengrenzen sind einheitlich: eine dünne, gestrichelte, halbtransparente Linie ohne Unterscheidung.
    expect(overlays[1].layers).toEqual([
      expect.objectContaining({ paint: expect.objectContaining({ 'line-dasharray': [3, 2], 'line-opacity': PLATE_OPACITY }) }),
    ]);
    expect(JSON.stringify(overlays[1].layers)).not.toContain('filter');
  });
});

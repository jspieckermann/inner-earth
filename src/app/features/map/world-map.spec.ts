import { signal, WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { ReducedMotionService } from '../../core/motion/reduced-motion.service';
import { VOLCANO_DATA_LOADER, VolcanoDataFile, VolcanoRecord } from '../../core/volcanoes/volcano-catalog';
import { TOP_VOLCANOES } from '../../core/volcanoes/famous-volcanoes';
import {
  LngLat,
  MAP_FACTORY,
  MapBounds,
  MapCreateOptions,
  MapMarkerHandle,
  MapOverlay,
  MapRelief,
  ScreenOffset,
  visibleGlobeRadius,
  WEBGL_SUPPORTED,
  WorldMapInstance,
} from './map-factory';
import { LayerDataFile, MAP_LAYER_DATA_LOADER } from './map-layer-catalog';
import { MapStateService } from './map-state.service';
import { buildRelief, GLOBE_PROJECTION, GLOBE_TO_FLAT_END_ZOOM, GLOBE_TO_FLAT_START_ZOOM } from './map-style';
import { WorldMap } from './world-map';

interface FakeMarker {
  lngLat: LngLat;
  element: HTMLElement;
  offset?: ScreenOffset;
  visible: boolean;
  removed: boolean;
}

const WORLD_BOUNDS: MapBounds = { west: -180, south: -85, east: 180, north: 85 };

class FakeMap implements WorldMapInstance {
  zoomCalls: string[] = [];
  label = '';
  removed = false;
  /** Zoom 12: Alle Vulkane liegen einzeln (bis auf solche an derselben Stelle). */
  view = { center: [138.7, 35.4] as [number, number], zoom: 12 };
  bounds: MapBounds = WORLD_BOUNDS;
  markers: FakeMarker[] = [];
  eases: { center: LngLat; animate: boolean; offset?: ScreenOffset; zoom?: number }[] = [];
  move?: () => void;
  moveEnd?: () => void;
  zoomStart?: () => void;
  zoomEnd?: (zoom: number) => void;
  resize?: () => void;
  zooms: number[] = [];
  minZooms: number[] = [];
  error?: () => void;
  load?: () => void;
  click?: () => void;
  /** Lässt das Anlegen des n-ten Markers scheitern (0 = nie). */
  failOnMarker = 0;
  /** Wie eine Karte, deren Daten schon geladen sind: meldet das Laden sofort. */
  loadImmediately = true;
  reliefs: MapRelief[] = [];
  overlays: MapOverlay[] = [];
  /** Sichtbarkeit je Zusatzebene. */
  overlayVisible = new Map<string, boolean>();

  constructor(private readonly container: () => HTMLElement | undefined) {}

  addMarker(lngLat: LngLat, element: HTMLElement, options?: { offset?: ScreenOffset }): MapMarkerHandle {
    if (this.markers.length + 1 === this.failOnMarker) throw new Error('marker failed');
    const marker: FakeMarker = { lngLat, element, offset: options?.offset, visible: true, removed: false };
    element.classList.add('maplibregl-marker');
    this.container()?.appendChild(element);
    this.markers.push(marker);
    return {
      isVisible: () => marker.visible,
      remove: () => {
        marker.removed = true;
        element.remove();
      },
    };
  }
  easeTo(center: LngLat, options: { animate: boolean; offset?: ScreenOffset; zoom?: number }) {
    this.eases.push({ center, ...options });
  }
  getBounds() {
    return this.bounds;
  }
  onMove(l: () => void) {
    this.move = l;
  }
  onMoveEnd(l: () => void) {
    this.moveEnd = l;
  }
  onZoomStart(l: () => void) {
    this.zoomStart = l;
  }
  /** Bewegt die Kamera wie nach einer abgeschlossenen Kamerafahrt. */
  moveTo(zoom: number, bounds: MapBounds = this.bounds) {
    this.view = { ...this.view, zoom };
    this.bounds = bounds;
    this.moveEnd?.();
  }
  /** Marker, die gerade auf der Karte liegen. */
  live() {
    return this.markers.filter((m) => !m.removed);
  }
  onMapClick(l: () => void) {
    this.click = l;
  }
  zoomIn(animate: boolean) {
    this.zoomCalls.push(`in:${animate}`);
  }
  zoomOut(animate: boolean) {
    this.zoomCalls.push(`out:${animate}`);
  }
  getView() {
    return this.view;
  }
  setLabel(label: string) {
    this.label = label;
  }
  onZoomEnd(l: (zoom: number) => void) {
    this.zoomEnd = l;
  }
  onResize(l: () => void) {
    this.resize = l;
  }
  setZoom(zoom: number) {
    this.zooms.push(zoom);
    this.view = { ...this.view, zoom };
  }
  /** Wie MapLibre: hebt eine kleinere Zoomstufe sofort an und meldet das als Zoomen. */
  setMinZoom(zoom: number) {
    this.minZooms.push(zoom);
    if (this.view.zoom >= zoom) return;
    this.view = { ...this.view, zoom };
    this.zoomEnd?.(zoom);
  }
  onLoad(l: () => void) {
    if (this.loadImmediately) l();
    else this.load = l;
  }
  onError(l: () => void) {
    this.error = l;
  }
  addRelief(relief: MapRelief) {
    this.reliefs.push(relief);
  }
  addOverlay(overlay: MapOverlay) {
    this.overlays.push(overlay);
  }
  setOverlayVisible(id: string, visible: boolean) {
    this.overlayVisible.set(id, visible);
  }
  /** Zusatzebenen, die gerade sichtbar sind. */
  visibleOverlays() {
    return [...this.overlayVisible].filter(([, v]) => v).map(([id]) => id);
  }
  remove() {
    this.removed = true;
  }
}

const LAYER_DATA: LayerDataFile = {
  meta: {},
  boundaries: { type: 'FeatureCollection', features: [] },
  ringOfFire: { type: 'Feature', properties: {}, geometry: { type: 'MultiLineString', coordinates: [] } },
  plates: {
    type: 'FeatureCollection',
    features: [{ type: 'Feature', properties: { id: 'pacific', de: 'Pazifische Platte', en: 'Pacific Plate' }, geometry: { type: 'Point', coordinates: [-160, 2] } }],
  },
};

describe('WorldMap', () => {
  let fake: FakeMap;
  let created: MapCreateOptions | undefined;
  let webgl: boolean;
  let factory: (o: MapCreateOptions) => Promise<WorldMapInstance>;
  let reduceMotion: WritableSignal<boolean>;
  let loadData: () => Promise<VolcanoDataFile>;
  let loadLayers: () => Promise<LayerDataFile>;

  beforeEach(() => {
    localStorage.clear();
    fake = new FakeMap(() => created?.container);
    created = undefined;
    webgl = true;
    reduceMotion = signal(false);
    // Standard: Die Datei mit allen Vulkanen lädt, sobald angefordert, nie fertig.
    loadData = () => new Promise(() => undefined);
    loadLayers = () => Promise.resolve(LAYER_DATA);
    factory = (o) => {
      created = o;
      return Promise.resolve(fake);
    };
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: MAP_FACTORY, useValue: (o: MapCreateOptions) => factory(o) },
        { provide: WEBGL_SUPPORTED, useValue: () => webgl },
        { provide: ReducedMotionService, useValue: { reduceMotion } },
        { provide: VOLCANO_DATA_LOADER, useValue: () => loadData() },
        { provide: MAP_LAYER_DATA_LOADER, useValue: () => loadLayers() },
      ],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(WorldMap);
    await fixture.whenStable();
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  /** Schaltet „Alle Vulkane“ in den Kartenoptionen um. */
  async function toggleShowAll(fixture: { whenStable(): Promise<unknown> }, el: HTMLElement) {
    el.querySelector<HTMLInputElement>('input[data-show-all]')!.click();
    await fixture.whenStable();
    await fixture.whenStable();
  }
  const optionsButton = (el: HTMLElement) => el.querySelector<HTMLButtonElement>('app-map-options > button')!;
  const optionsPanel = (el: HTMLElement) => el.querySelector<HTMLElement>('#map-options-panel')!;

  const markerButton = (el: HTMLElement, id: string) =>
    el.querySelector<HTMLButtonElement>(`button[data-volcano="${id}"]`) as HTMLButtonElement;

  it('starts as a globe with an accessible map label and the initial view', async () => {
    const { el } = await render();
    expect(el.getAttribute('data-status')).toBe('ready');
    expect(created?.label).toBe('Interaktive Weltkarte');
    expect(created?.style.projection).toEqual(GLOBE_PROJECTION);
    expect(created?.view.zoom).toBeLessThan(GLOBE_TO_FLAT_START_ZOOM);
    expect(created?.reduceMotion).toBe(false);
    expect(el.querySelector('h1')?.textContent).toBe('Weltkarte');
  });

  it('fits the globe to the map size and refits on resize until the user zooms', async () => {
    let size = { width: 1280, height: 736 };
    Object.defineProperty(HTMLElement.prototype, 'clientWidth', { configurable: true, get: () => size.width });
    Object.defineProperty(HTMLElement.prototype, 'clientHeight', { configurable: true, get: () => size.height });
    try {
      const { el } = await render();
      // 90 % von 736 px Höhe: deutlich größer als die Startzoomstufe 1,4.
      const fitted = created!.view.zoom;
      expect(fitted).toBeCloseTo(2.31, 1);
      expect(el.getAttribute('data-zoom')).toBe(String(fitted));

      fake.view = { center: [12, 25], zoom: fitted };
      size = { width: 1280, height: 500 };
      fake.resize!();
      expect(fake.zooms.at(-1)).toBeLessThan(fitted);
      expect(fake.zooms.at(-1)).toBeGreaterThanOrEqual(1.4);

      // Der Nutzer zoomt selbst: Danach bleibt seine Zoomstufe bei jeder Größenänderung.
      fake.zoomEnd!(4);
      const count = fake.zooms.length;
      size = { width: 1600, height: 1000 };
      fake.resize!();
      expect(fake.zooms.length).toBe(count);
    } finally {
      // Die Größen stammen sonst von Element.prototype (in jsdom immer 0).
      Reflect.deleteProperty(HTMLElement.prototype, 'clientWidth');
      Reflect.deleteProperty(HTMLElement.prototype, 'clientHeight');
    }
  });

  it.each([
    { name: 'desktop', width: 1280, height: 736, resized: 716, radius: 322 },
    // Schmale Karte: Hier gilt die Untergrenze, der Globus erscheint so groß wie auf der Startzoomstufe.
    { name: 'phone', width: 375, height: 700, resized: 680, radius: 195 },
  ])('keeps the globe size when the map is resized at a pole ($name)', async ({ width, height, resized, radius }) => {
    let current = height;
    const widthSpy = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(width);
    const heightSpy = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(() => current);
    onTestFinished(() => {
      widthSpy.mockRestore();
      heightSpy.mockRestore();
    });
    await render();
    fake.view = { center: [12, 90], zoom: -1.08 };
    current = resized;
    fake.resize!();
    expect(Math.abs(visibleGlobeRadius(fake.zooms.at(-1)!, resized, 90) - radius)).toBeLessThan(3);
  });

  it('limits zooming out to a third of the starting size and adapts the limit on resize', async () => {
    const size = { width: 1280, height: 736 };
    const width = vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockImplementation(() => size.width);
    const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(() => size.height);
    onTestFinished(() => {
      width.mockRestore();
      height.mockRestore();
    });
    await render();
    // Startgröße: 90 % von 736 px Höhe, also 331 px Radius.
    expect(visibleGlobeRadius(fake.minZooms.at(-1)!, 736, 0)).toBeCloseTo(331.2 / 3, 0);

    // Viel größere Karte: Die Grenze hebt die Zoomstufe an, trotzdem passt sich der Globus danach wieder ganz an.
    fake.view = { center: [12, 25], zoom: 0.5 };
    Object.assign(size, { width: 4000, height: 3000 });
    fake.resize!();
    expect(visibleGlobeRadius(fake.minZooms.at(-1)!, 3000, 0)).toBeCloseTo(1350 / 3, -1);
    expect(visibleGlobeRadius(fake.zooms.at(-1)!, 3000, 25)).toBeCloseTo(1350, -1);
  });

  it('zooms via buttons, without animation when the system reduces motion', async () => {
    const { fixture, el } = await render();
    const zoomIn = el.querySelector<HTMLButtonElement>('button[aria-label="Hineinzoomen"]');
    const zoomOut = el.querySelector<HTMLButtonElement>('button[aria-label="Herauszoomen"]');
    zoomIn?.click();
    zoomOut?.click();
    reduceMotion.set(true);
    zoomIn?.click();
    expect(fake.zoomCalls).toEqual(['in:true', 'out:true', 'in:false']);

    fake.zoomEnd?.(3.456);
    await fixture.whenStable();
    expect(el.getAttribute('data-zoom')).toBe('3.46');
  });

  it('translates the controls and the map label after a language change', async () => {
    const { fixture, el } = await render();
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(fake.label).toBe('Interactive world map');
    expect(el.querySelector('button[aria-label="Zoom in"]')).not.toBeNull();
  });

  it('shows the welcome text until it is closed for the session', async () => {
    const { fixture, el } = await render();
    expect(el.textContent).toContain('weit über tausend Vulkane');
    expect(el.textContent).toContain('Tippe auf einen Vulkan');
    el.querySelector<HTMLButtonElement>('button[aria-label="Willkommenstext schließen"]')?.click();
    await fixture.whenStable();
    expect(el.textContent).not.toContain('weit über tausend Vulkane');
    fixture.destroy();

    const second = await render();
    expect(second.el.textContent).not.toContain('weit über tausend Vulkane');
  });

  it('keeps the view for the session and cleans up the map when destroyed', async () => {
    const { fixture } = await render();
    fixture.destroy();
    expect(fake.removed).toBe(true);
    expect(TestBed.inject(MapStateService).view()).toEqual({ center: [138.7, 35.4], zoom: 12 });
  });

  it('shows a hint instead of the map without WebGL', async () => {
    webgl = false;
    const { el } = await render();
    expect(el.getAttribute('data-status')).toBe('error');
    expect(el.textContent).toContain('Die Karte kann auf diesem Gerät leider nicht angezeigt werden.');
    expect(el.querySelector('button[aria-label="Hineinzoomen"]')).toBeNull();
    expect(created).toBeUndefined();
  });

  it('shows the hint when the map cannot be created', async () => {
    factory = () => Promise.reject(new Error('boom'));
    const { el } = await render();
    expect(el.getAttribute('data-status')).toBe('error');
  });

  it('removes the map and the markers created so far when setting up the markers fails', async () => {
    fake.failOnMarker = 3;
    const { el } = await render();
    expect(el.getAttribute('data-status')).toBe('error');
    expect(fake.removed).toBe(true);
    expect(fake.markers.length).toBe(2);
    expect(fake.markers.every((m) => m.removed)).toBe(true);
    expect(el.querySelectorAll('app-volcano-marker').length).toBe(0);
  });

  it('stays loading until the map data has loaded', async () => {
    fake.loadImmediately = false;
    const { fixture, el } = await render();
    expect(el.getAttribute('data-status')).toBe('loading');
    fake.load?.();
    await fixture.whenStable();
    expect(el.getAttribute('data-status')).toBe('ready');
  });

  it('adds the relief only after the base map has loaded and keeps the map when its tiles fail', async () => {
    fake.loadImmediately = false;
    const { fixture, el } = await render();
    expect(fake.reliefs).toEqual([]);
    fake.load?.();
    await fixture.whenStable();
    expect(fake.reliefs).toEqual([buildRelief(new URL('data/', document.baseURI).href)]);
    fake.error?.();
    await fixture.whenStable();
    expect(el.getAttribute('data-status')).toBe('ready');
  });

  it('surrounds the loaded globe with a glow that follows its size', async () => {
    const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(736);
    onTestFinished(() => height.mockRestore());
    fake.view = { center: [12, 25], zoom: 1.4 };
    fake.loadImmediately = false;
    const { fixture, el } = await render();
    const glow = () => el.querySelector<HTMLElement>('app-globe-glow');
    expect(glow()).toBeNull();
    fake.load?.();
    await fixture.whenStable();
    const width = Number(glow()!.style.scale) * 1024;
    expect(width / 1.025 / 2).toBeCloseTo(198, -1);

    fake.view = { ...fake.view, zoom: 2 };
    fake.move?.();
    await fixture.whenStable();
    expect(Number(glow()!.style.scale) * 1024).toBeGreaterThan(width);

    fake.view = { ...fake.view, zoom: GLOBE_TO_FLAT_END_ZOOM };
    fake.move?.();
    await fixture.whenStable();
    expect(glow()).toBeNull();
  });

  it('resizes the glow in the same frame as the globe, without waiting for the next change detection', async () => {
    const height = vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockReturnValue(736);
    onTestFinished(() => height.mockRestore());
    fake.view = { center: [12, 25], zoom: 2 };
    const { el } = await render();
    const glow = () => el.querySelector<HTMLElement>('app-globe-glow');
    const before = Number(glow()!.style.scale);

    // Bewusst ohne whenStable: Der Schein muss stimmen, bevor der Browser das Bild zeichnet.
    fake.view = { ...fake.view, zoom: 1 };
    fake.move?.();
    expect(Number(glow()!.style.scale)).toBeLessThan(before * 0.7);

    fake.view = { ...fake.view, zoom: GLOBE_TO_FLAT_END_ZOOM };
    fake.move?.();
    expect(glow()).toBeNull();
  });

  it('shows the hint when the base map fails to load', async () => {
    fake.loadImmediately = false;
    const { fixture, el } = await render();
    fake.error?.();
    fake.load?.();
    await fixture.whenStable();
    expect(el.getAttribute('data-status')).toBe('error');
    expect(fake.reliefs).toEqual([]);
  });

  it('keeps the map when an error occurs after it has loaded', async () => {
    const { fixture, el } = await render();
    fake.error?.();
    await fixture.whenStable();
    expect(el.getAttribute('data-status')).toBe('ready');
  });

  it('removes a map that finishes loading after the component was destroyed', async () => {
    let resolve!: (m: WorldMapInstance) => void;
    factory = () => new Promise((r) => (resolve = r));
    const fixture = TestBed.createComponent(WorldMap);
    await fixture.whenStable();
    fixture.destroy();
    resolve(fake);
    await Promise.resolve();
    await Promise.resolve();
    expect(fake.removed).toBe(true);
  });
  describe('volcano markers', () => {
    it('places one labelled marker per volcano and removes them with the map', async () => {
      const { fixture, el } = await render();
      expect(fake.live().length).toBe(TOP_VOLCANOES.length);
      expect(fake.markers.map((m) => m.lngLat)).toContainEqual(TOP_VOLCANOES[0].coordinates);
      expect(markerButton(el, 'fuji').getAttribute('aria-label')).toBe('Fuji, Japan, Schichtvulkan, Schlummernd');

      TestBed.inject(I18nService).setLanguage('en');
      await fixture.whenStable();
      expect(markerButton(el, 'fuji').getAttribute('aria-label')).toBe('Mount Fuji, Japan, Stratovolcano, Dozing');

      fixture.destroy();
      expect(fake.markers.every((m) => m.removed)).toBe(true);
    });

    it('turns the map to a focused marker that is hidden behind the globe', async () => {
      const { el } = await render();
      const vesuvius = fake.markers.find((m) => m.element.contains(markerButton(el, 'vesuvius')));
      vesuvius!.visible = false;
      markerButton(el, 'vesuvius').focus();
      expect(fake.eases).toEqual([{ center: [14.426, 40.821], animate: true }]);

      markerButton(el, 'fuji').focus();
      expect(fake.eases.length).toBe(1);
    });

    it('turns without animation when the system reduces motion', async () => {
      reduceMotion.set(true);
      const { el } = await render();
      fake.markers.forEach((m) => (m.visible = false));
      markerButton(el, 'etna').focus();
      expect(fake.eases.at(-1)?.animate).toBe(false);
    });
  });

  describe('preview card', () => {
    it('opens on a marker, closes the welcome text and turns the volcano above the card', async () => {
      const { fixture, el } = await render();
      markerButton(el, 'vesuvius').click();
      await fixture.whenStable();

      const preview = el.querySelector('app-volcano-preview');
      expect(preview?.querySelector('h2')?.textContent?.trim()).toBe('Vesuv');
      expect(document.activeElement).toBe(preview?.querySelector('h2'));
      expect(el.textContent).not.toContain('weit über tausend Vulkane');
      expect(TestBed.inject(MapStateService).selectedVolcanoId()).toBe('vesuvius');
      expect(fake.eases.at(-1)?.center).toEqual([14.426, 40.821]);
      expect(fake.eases.at(-1)?.offset?.[0]).toBe(0);

      markerButton(el, 'etna').click();
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview h2')?.textContent?.trim()).toBe('Ätna');
    });

    it('does not focus the preview after a mouse click or tap and releases a focus left on the map', async () => {
      const { fixture, el } = await render();
      const marker = markerButton(el, 'vesuvius');
      marker.focus();
      marker.dispatchEvent(new MouseEvent('click', { bubbles: true, detail: 1 }));
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview h2')?.textContent?.trim()).toBe('Vesuv');
      expect(document.activeElement).toBe(document.body);

      // Escape schließt die Vorschau auch, wenn der Fokus außerhalb der Karte liegt.
      document.body.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).toBeNull();
    });

    it('closes when the detail page is opened, so it is gone on the way back', async () => {
      const { fixture, el } = await render();
      markerButton(el, 'santorini').click();
      await fixture.whenStable();
      // Mittelklick: löst das Ereignis aus, ohne dass der Router navigiert (im Test gibt es keine Detailseiten-Route).
      el.querySelector('app-volcano-preview a')?.dispatchEvent(new MouseEvent('click', { bubbles: true, button: 1 }));
      await fixture.whenStable();
      expect(TestBed.inject(MapStateService).selectedVolcanoId()).toBeNull();
    });

    it('turns the volcano left of the card on wide screens without moving the globe', async () => {
      const { fixture, el } = await render();
      Object.defineProperty(created!.container, 'clientWidth', { value: 1280 });
      markerButton(el, 'fuji').click();
      await fixture.whenStable();
      expect(fake.eases.at(-1)?.offset).toEqual([-200, 0]);
    });

    it('closes with Escape and returns the focus to the marker', async () => {
      const { fixture, el } = await render();
      markerButton(el, 'hekla').click();
      await fixture.whenStable();
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).toBeNull();
      expect(document.activeElement).toBe(markerButton(el, 'hekla'));
    });

    it('closes with its close button', async () => {
      const { fixture, el } = await render();
      markerButton(el, 'hekla').click();
      await fixture.whenStable();
      const close = el.querySelector<HTMLButtonElement>('button[aria-label="Vorschau schließen"]');
      close?.focus();
      close?.click();
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).toBeNull();
      expect(document.activeElement).toBe(markerButton(el, 'hekla'));
    });

    it('closes on a click into the empty map without moving the focus to the marker', async () => {
      const { fixture, el } = await render();
      markerButton(el, 'teide').click();
      await fixture.whenStable();

      // Ein echter Klick auf die Karte nimmt der Vorschau-Karte zuerst den Fokus.
      (document.activeElement as HTMLElement).blur();
      fake.click?.();
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).toBeNull();
      expect(document.activeElement).not.toBe(markerButton(el, 'teide'));
    });

    it('stays open for the session without taking the focus again', async () => {
      TestBed.inject(MapStateService).selectVolcano('erebus');
      const { el } = await render();
      expect(el.querySelector('app-volcano-preview h2')?.textContent?.trim()).toBe('Erebus');
      expect(document.activeElement).not.toBe(el.querySelector('app-volcano-preview h2'));
    });

    it('ignores Escape without an open preview', async () => {
      const { el } = await render();
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      expect(TestBed.inject(MapStateService).selectedVolcanoId()).toBeNull();
    });
  });

  describe('layers', () => {
    const layerSwitch = (el: HTMLElement, id: string) => el.querySelector<HTMLInputElement>(`input[data-layer="${id}"]`)!;
    const labelTexts = (el: HTMLElement) => Array.from(el.querySelectorAll('.map-label-text')).map((t) => t.textContent);
    async function toggle(fixture: { whenStable(): Promise<unknown> }, el: HTMLElement, id: string) {
      layerSwitch(el, id).click();
      await fixture.whenStable();
      await fixture.whenStable();
    }

    it('starts without layers and without loading their data', async () => {
      const loader = vi.fn(() => Promise.resolve(LAYER_DATA));
      loadLayers = loader;
      const { el } = await render();
      expect(el.querySelectorAll('input[data-layer]').length).toBe(2);
      expect(Array.from(el.querySelectorAll<HTMLInputElement>('input[role="switch"]')).every((s) => !s.checked)).toBe(true);
      expect(loader).not.toHaveBeenCalled();
      expect(fake.overlays.length).toBe(0);
    });

    it('loads the data on first use, adds the overlays once and shows the chosen layers in any combination', async () => {
      const loader = vi.fn(() => Promise.resolve(LAYER_DATA));
      loadLayers = loader;
      const { fixture, el } = await render();

      await toggle(fixture, el, 'ringOfFire');
      expect(fake.overlays.map((o) => o.id)).toEqual(['ringOfFire', 'plates']);
      expect(fake.visibleOverlays()).toEqual(['ringOfFire']);
      expect(labelTexts(el)).toEqual([]);
      expect(layerSwitch(el, 'ringOfFire').checked).toBe(true);

      await toggle(fixture, el, 'plates');
      expect(fake.visibleOverlays().sort()).toEqual(['plates', 'ringOfFire']);
      expect(labelTexts(el)).toEqual(['Pazifische Platte']);

      await toggle(fixture, el, 'ringOfFire');
      expect(fake.visibleOverlays()).toEqual(['plates']);
      expect(labelTexts(el)).toEqual(['Pazifische Platte']);
      expect(fake.overlays.length).toBe(2);
      expect(loader).toHaveBeenCalledTimes(1);

      TestBed.inject(I18nService).setLanguage('en');
      await fixture.whenStable();
      expect(labelTexts(el)).toEqual(['Pacific Plate']);
    });

    it('waits for the base map before adding the overlays', async () => {
      fake.loadImmediately = false;
      const { fixture, el } = await render();
      await toggle(fixture, el, 'ringOfFire');
      expect(fake.overlays.length).toBe(0);
      fake.load!();
      await fixture.whenStable();
      expect(fake.visibleOverlays()).toEqual(['ringOfFire']);
    });

    it('shows a hint, switches back to off when the data cannot be loaded and tries again later', async () => {
      const loader = vi.fn<() => Promise<LayerDataFile>>().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(LAYER_DATA);
      loadLayers = loader;
      const { fixture, el } = await render();
      await toggle(fixture, el, 'plates');
      await fixture.whenStable();
      expect(layerSwitch(el, 'plates').checked).toBe(false);
      expect(TestBed.inject(MapStateService).layers().size).toBe(0);
      expect(el.querySelector('app-map-layer-panel [role="status"]')?.textContent).toContain('im Moment nicht angezeigt');
      expect(fake.overlays.length).toBe(0);

      await toggle(fixture, el, 'plates');
      expect(loader).toHaveBeenCalledTimes(2);
      expect(fake.visibleOverlays()).toEqual(['plates']);
      expect(el.querySelector('app-map-layer-panel [role="status"]')?.textContent?.trim()).toBe('');
    });

    it('keeps the layers when the user leaves the map and comes back in the session', async () => {
      const first = await render();
      await toggle(first.fixture, first.el, 'ringOfFire');
      first.fixture.destroy();
      expect(first.el.querySelectorAll('.map-label').length).toBe(0);

      fake = new FakeMap(() => created?.container);
      const second = await render();
      await second.fixture.whenStable();
      expect(layerSwitch(second.el, 'ringOfFire').checked).toBe(true);
      expect(fake.visibleOverlays()).toEqual(['ringOfFire']);
    });

    it('keeps the volcano markers first in the tab order', async () => {
      const { fixture, el } = await render();
      await toggle(fixture, el, 'plates');
      const focusable = Array.from(el.querySelectorAll<HTMLElement>('button, a[href], input, [tabindex]'));
      const labels = el.querySelectorAll('.map-label');
      expect(labels.length).toBe(1);
      labels.forEach((label) => expect(focusable.some((f) => label.contains(f))).toBe(false));
    });
  });

  describe('all volcanoes', () => {
    const DATA: VolcanoDataFile = {
      countries: { is: { de: 'Island', en: 'Iceland' } },
      volcanoes: (
        [
          ['twin-1', 1, 'active'],
          ['twin-2', 2, 'sleeping'],
        ] as const
      ).map(
        ([id, gvp, status]): VolcanoRecord => ({
          id,
          gvp,
          name: id,
          country: 'is',
          coordinates: [-19, 64],
          elevation: 500,
          type: 'stratovolcano',
          status,
          lastEruption: 2020,
        }),
      ),
    };
    const spreadGroup = (el: HTMLElement) => el.querySelector<HTMLButtonElement>('button.cluster[aria-label*="Auffächern"]')!;

    it('starts with the 50 most famous volcanoes, without groups and without loading all volcanoes', async () => {
      const loader = vi.fn(() => Promise.resolve(DATA));
      loadData = loader;
      const { el } = await render();
      expect(fake.live().length).toBe(TOP_VOLCANOES.length);
      expect(markerButton(el, 'cameroon')).not.toBeNull();
      fake.moveTo(0.5);
      await new Promise((r) => requestAnimationFrame(r));
      expect(el.querySelector('button.cluster')).toBeNull();
      expect(loader).not.toHaveBeenCalled();
      expect(el.querySelector(':scope > div > [role="status"]')?.textContent?.trim()).toBe('');
      expect(el.querySelector<HTMLInputElement>('input[data-show-all]')!.checked).toBe(false);
    });

    it('shows a larger marker for volcanoes with a detail page and names only on the near level', async () => {
      // Alle bekanntesten Vulkane haben eine Seite; der Vulkan ohne Seite kommt aus den Daten aller Vulkane.
      loadData = () => Promise.resolve({ ...DATA, volcanoes: [{ ...DATA.volcanoes[0], id: 'without-page' }] });
      const { fixture, el } = await render();
      await toggleShowAll(fixture, el);
      expect(markerButton(el, 'santorini').classList).toContain('detail');
      expect(markerButton(el, 'without-page').classList).not.toContain('detail');
      fake.zoomEnd!(8);
      await fixture.whenStable();
      expect(el.getAttribute('data-zoom-level')).toBe('near');
      expect(markerButton(el, 'without-page').parentElement?.querySelector('.name')?.getAttribute('aria-hidden')).toBe('true');
      fake.zoomEnd!(1.5);
      await fixture.whenStable();
      expect(el.getAttribute('data-zoom-level')).toBe('world');
    });

    it('loads all volcanoes when switched on, keeping the famous ones and the view until they are there', async () => {
      let resolve!: (data: VolcanoDataFile) => void;
      const loader = vi.fn(() => new Promise<VolcanoDataFile>((r) => (resolve = r)));
      loadData = loader;
      const { fixture, el } = await render();
      const view = fake.getView();
      await toggleShowAll(fixture, el);
      expect(el.querySelector(':scope > div > [role="status"]')?.textContent).toContain('Vulkane werden geladen');
      expect(el.querySelector('input[data-show-all]')!.getAttribute('aria-busy')).toBe('true');
      expect(fake.live().length).toBe(TOP_VOLCANOES.length);

      resolve(DATA);
      await fixture.whenStable();
      await fixture.whenStable();
      expect(el.querySelector(':scope > div > [role="status"]')?.textContent?.trim()).toBe('');
      // Die beiden Vulkane an derselben Stelle bilden auch auf der größten Zoomstufe eine Gruppe.
      expect(spreadGroup(el)).not.toBeNull();
      expect(fake.live().length).toBe(TOP_VOLCANOES.length + 1);
      expect(fake.getView()).toEqual(view);
      expect(fake.eases).toEqual([]);
      expect(el.querySelector('app-volcano-mode-switch')?.textContent).toContain('52');

      // Zurück zu den bekanntesten und wieder an: sofort, ohne neues Laden.
      await toggleShowAll(fixture, el);
      expect(spreadGroup(el)).toBeNull();
      expect(fake.live().length).toBe(TOP_VOLCANOES.length);
      expect(el.querySelector('app-volcano-mode-switch')?.textContent).toContain('50 bekannteste');
      await toggleShowAll(fixture, el);
      expect(spreadGroup(el)).not.toBeNull();
      expect(loader).toHaveBeenCalledTimes(1);
    });

    it('switches back to off and says so when the volcanoes cannot be loaded, and tries again later', async () => {
      const loader = vi.fn<() => Promise<VolcanoDataFile>>().mockRejectedValueOnce(new Error('offline')).mockResolvedValue(DATA);
      loadData = loader;
      const { fixture, el } = await render();
      await toggleShowAll(fixture, el);
      await fixture.whenStable();
      expect(el.querySelector(':scope > div > [role="status"]')?.textContent).toContain('bekanntesten Vulkane');
      expect(el.querySelector<HTMLInputElement>('input[data-show-all]')!.checked).toBe(false);
      expect(TestBed.inject(MapStateService).showAll()).toBe(false);
      expect(fake.live().length).toBe(TOP_VOLCANOES.length);

      await toggleShowAll(fixture, el);
      expect(loader).toHaveBeenCalledTimes(2);
      expect(el.querySelector(':scope > div > [role="status"]')?.textContent?.trim()).toBe('');
      expect(spreadGroup(el)).not.toBeNull();
    });

    it('keeps the mode when the user leaves the map and comes back in the session', async () => {
      loadData = () => Promise.resolve(DATA);
      const first = await render();
      await toggleShowAll(first.fixture, first.el);
      first.fixture.destroy();

      fake = new FakeMap(() => created?.container);
      const second = await render();
      await second.fixture.whenStable();
      expect(second.el.querySelector<HTMLInputElement>('input[data-show-all]')!.checked).toBe(true);
      expect(spreadGroup(second.el)).not.toBeNull();
    });

    it('closes the preview of a volcano that is not among the famous ones when switching back', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await render();
      await toggleShowAll(fixture, el);
      spreadGroup(el).click();
      markerButton(el, 'twin-1').click();
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).not.toBeNull();
      await toggleShowAll(fixture, el);
      expect(el.querySelector('app-volcano-preview')).toBeNull();

      markerButton(el, 'fuji').click();
      await fixture.whenStable();
      await toggleShowAll(fixture, el);
      await toggleShowAll(fixture, el);
      expect(el.querySelector('app-volcano-preview')).not.toBeNull();
    });

    it('closes a spread group with Escape, a map click or a new zoom, returning focus with Escape', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await render();
      await toggleShowAll(fixture, el);
      const open = () => {
        spreadGroup(el).focus();
        spreadGroup(el).click();
        expect(markerButton(el, 'twin-1')).not.toBeNull();
      };

      open();
      expect(document.activeElement).toBe(markerButton(el, 'twin-1'));
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      expect(markerButton(el, 'twin-1')).toBeNull();
      expect(document.activeElement).toBe(spreadGroup(el));

      open();
      fake.click!();
      expect(markerButton(el, 'twin-1')).toBeNull();

      open();
      fake.zoomStart!();
      expect(markerButton(el, 'twin-1')).toBeNull();
    });

    it('opens the preview from a spread marker and keeps the preview when Escape closes it first', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await render();
      await toggleShowAll(fixture, el);
      spreadGroup(el).click();
      markerButton(el, 'twin-2').click();
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview h2')?.textContent?.trim()).toBe('twin-2');
      el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).toBeNull();
      expect(markerButton(el, 'twin-2')).not.toBeNull();
    });

    it('updates groups while zooming as soon as the whole zoom level changes', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await render();
      await toggleShowAll(fixture, el);
      const before = el.querySelectorAll('button.cluster').length;
      fake.view = { ...fake.view, zoom: 0.5 };
      fake.move!();
      await new Promise((r) => requestAnimationFrame(r));
      expect(el.querySelectorAll('button.cluster').length).toBeGreaterThan(before);
    });

    it('zooms into a group in one step, without animation when the system reduces motion', async () => {
      reduceMotion.set(true);
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await render();
      await toggleShowAll(fixture, el);
      fake.moveTo(0);
      await fixture.whenStable();
      const group = el.querySelector<HTMLButtonElement>('button.cluster:not([aria-label*="Auffächern"])')!;
      group.click();
      const ease = fake.eases.at(-1)!;
      expect(ease.animate).toBe(false);
      expect(ease.zoom).toBeGreaterThan(0);
    });
  });

  describe('map options', () => {
    it('hides legend, layers and the mode switch behind one closed round button', async () => {
      const { el } = await render();
      const button = optionsButton(el);
      expect(button.getAttribute('aria-label')).toBe('Kartenoptionen');
      expect(button.getAttribute('aria-expanded')).toBe('false');
      expect(button.getAttribute('aria-controls')).toBe('map-options-panel');
      expect(optionsPanel(el).hidden).toBe(true);
      expect(el.querySelectorAll('app-map-legend, app-map-layer-panel, app-volcano-mode-switch').length).toBe(3);
      expect(Array.from(optionsPanel(el).querySelectorAll('h2')).map((h) => h.textContent?.trim())).toEqual([
        'Ansicht',
        'Ebenen',
        'Legende',
      ]);
    });

    it('opens and closes with the button, Escape (focus back on the button) and a click on the map', async () => {
      const { fixture, el } = await render();
      optionsButton(el).click();
      await fixture.whenStable();
      expect(optionsPanel(el).hidden).toBe(false);
      expect(optionsButton(el).getAttribute('aria-expanded')).toBe('true');

      el.querySelector<HTMLInputElement>('input[data-show-all]')!.focus();
      optionsPanel(el).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await fixture.whenStable();
      expect(optionsPanel(el).hidden).toBe(true);
      expect(document.activeElement).toBe(optionsButton(el));

      optionsButton(el).click();
      await fixture.whenStable();
      fake.click!();
      await fixture.whenStable();
      expect(optionsPanel(el).hidden).toBe(true);
      expect(document.activeElement).toBe(optionsButton(el));

      optionsButton(el).click();
      optionsButton(el).click();
      await fixture.whenStable();
      expect(optionsPanel(el).hidden).toBe(true);
    });

    it('keeps an open preview when Escape closes the options first', async () => {
      const { fixture, el } = await render();
      markerButton(el, 'fuji').click();
      await fixture.whenStable();
      optionsButton(el).click();
      await fixture.whenStable();
      optionsButton(el).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      await fixture.whenStable();
      expect(optionsPanel(el).hidden).toBe(true);
      expect(el.querySelector('app-volcano-preview')).not.toBeNull();
    });

    it('marks the button while all volcanoes or a layer are switched on', async () => {
      const { fixture, el } = await render();
      expect(el.querySelector('[data-adjusted]')).toBeNull();
      el.querySelector<HTMLInputElement>('input[data-layer="plates"]')!.click();
      await fixture.whenStable();
      expect(el.querySelector('[data-adjusted]')).not.toBeNull();
      expect(optionsButton(el).getAttribute('aria-label')).toBe('Kartenoptionen, Anpassungen aktiv');
      el.querySelector<HTMLInputElement>('input[data-layer="plates"]')!.click();
      await fixture.whenStable();
      expect(el.querySelector('[data-adjusted]')).toBeNull();
      await toggleShowAll(fixture, el);
      expect(el.querySelector('[data-adjusted]')).not.toBeNull();

      TestBed.inject(I18nService).setLanguage('en');
      await fixture.whenStable();
      expect(optionsButton(el).getAttribute('aria-label')).toBe('Map options, adjustments active');
    });

    it('explains groups in the legend only while the map shows them', async () => {
      loadData = () => Promise.resolve(DATA_FOR_LEGEND);
      const { fixture, el } = await render();
      expect(el.querySelector('[data-legend-group]')).toBeNull();
      await toggleShowAll(fixture, el);
      expect(el.querySelector('[data-legend-group]')).not.toBeNull();
    });
  });

  describe('type filter', () => {
    const record = (id: string, gvp: number, type: VolcanoRecord['type']): VolcanoRecord => ({
      id,
      gvp,
      name: id,
      country: 'is',
      coordinates: [-19 + gvp, 64],
      elevation: 500,
      type,
      status: 'sleeping',
      lastEruption: null,
    });
    const DATA: VolcanoDataFile = {
      countries: { is: { de: 'Island', en: 'Iceland' } },
      volcanoes: [record('flat-one', 1, 'shield'), record('steep-one', 2, 'stratovolcano')],
    };
    const FAMOUS_SHIELDS = TOP_VOLCANOES.filter((v) => v.type === 'shield').length;
    const status = (el: HTMLElement) => el.querySelector(':scope > div > [role="status"]')?.textContent?.replace(/\s+/g, ' ').trim();
    const clearButton = (el: HTMLElement) => el.querySelector<HTMLButtonElement>('button[aria-label="Filter aufheben, alle Vulkane zeigen"]');

    async function open(type: string | undefined) {
      const { fixture, el } = await render();
      fixture.componentRef.setInput('type', type);
      await fixture.whenStable();
      await fixture.whenStable();
      return { fixture, el };
    }

    it('shows only volcanoes of the type from the address, switches all volcanoes on and names type and number', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await open('shield');
      const state = TestBed.inject(MapStateService);
      expect(state.showAll()).toBe(true);
      expect(markerButton(el, 'flat-one')).not.toBeNull();
      expect(markerButton(el, 'steep-one')).toBeNull();
      expect(markerButton(el, 'fuji')).toBeNull();
      expect(status(el)).toMatch(/^Nur Schildvulkane: \d+$/);
      expect(fake.eases).toEqual([]);
      expect(el.textContent).not.toContain('Tippe auf einen Vulkan');
      TestBed.inject(I18nService).setLanguage('en');
      await fixture.whenStable();
      expect(status(el)).toMatch(/^Only shield volcanoes: \d+$/);
    });

    it.each([undefined, 'gibt-es-nicht', ''])('ignores a missing or unknown type (%s)', async (type) => {
      const { el } = await open(type);
      expect(TestBed.inject(MapStateService).showAll()).toBe(false);
      expect(fake.live().length).toBe(TOP_VOLCANOES.length);
      expect(status(el)).toBe('');
      expect(clearButton(el)).toBeNull();
    });

    it('says nothing about the number while loading and counts the famous ones when loading fails', async () => {
      let fail: () => void = () => undefined;
      loadData = () => new Promise((_, reject) => (fail = () => reject(new Error('offline'))));
      const { fixture, el } = await open('shield');
      expect(status(el)).toBe('Vulkane werden geladen …');
      fail();
      await vi.waitFor(async () => {
        await fixture.whenStable();
        expect(status(el)).toContain('Du siehst die bekanntesten Vulkane.');
      });
      expect(status(el)).toContain(`Nur Schildvulkane: ${FAMOUS_SHIELDS}`);
      expect(fake.live().length).toBe(FAMOUS_SHIELDS);
    });

    it('closes the preview of a volcano of another type and keeps a matching one', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await open(undefined);
      markerButton(el, 'fuji').click();
      await fixture.whenStable();
      fixture.componentRef.setInput('type', 'stratovolcano');
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).not.toBeNull();
      fixture.componentRef.setInput('type', 'shield');
      await fixture.whenStable();
      expect(el.querySelector('app-volcano-preview')).toBeNull();
    });

    it('is removed with its button: address without a type, same view, focus on the map', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await open('shield');
      const canvas = created!.container.appendChild(document.createElement('canvas'));
      const focus = vi.spyOn(canvas, 'focus');
      const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockImplementation(() => {
        fixture.componentRef.setInput('type', undefined);
        return Promise.resolve(true);
      });
      clearButton(el)!.click();
      await fixture.whenStable();
      expect(navigate).toHaveBeenCalledWith(['/map'], { replaceUrl: true });
      expect(focus).toHaveBeenCalled();
      expect(clearButton(el)).toBeNull();
      expect(status(el)).toBe('');
      expect(markerButton(el, 'steep-one')).not.toBeNull();
      expect(fake.eases).toEqual([]);
    });
  });
});

const DATA_FOR_LEGEND: VolcanoDataFile = { countries: {}, volcanoes: [] };

describe('projection thresholds', () => {
  it('blends from globe to flat between continent and country zoom', () => {
    expect(GLOBE_TO_FLAT_START_ZOOM).toBeLessThan(GLOBE_TO_FLAT_END_ZOOM);
  });
});

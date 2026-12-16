import { signal, WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { ReducedMotionService } from '../../core/motion/reduced-motion.service';
import { VOLCANO_DATA_LOADER, VolcanoDataFile, VolcanoRecord } from '../../core/volcanoes/volcano-catalog';
import { VOLCANOES } from '../../core/volcanoes/volcanoes';
import {
  LngLat,
  MAP_FACTORY,
  MapBounds,
  MapCreateOptions,
  MapMarkerHandle,
  MapOverlay,
  ScreenOffset,
  WEBGL_SUPPORTED,
  WorldMapInstance,
} from './map-factory';
import { LayerDataFile, MAP_LAYER_DATA_LOADER } from './map-layer-catalog';
import { MapStateService } from './map-state.service';
import { GLOBE_PROJECTION, GLOBE_TO_FLAT_END_ZOOM, GLOBE_TO_FLAT_START_ZOOM } from './map-style';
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
  /** Zoom 12: Die 25 Vulkane der Startauswahl liegen alle einzeln. */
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
  error?: () => void;
  load?: () => void;
  click?: () => void;
  /** Lässt das Anlegen des n-ten Markers scheitern (0 = nie). */
  failOnMarker = 0;
  /** Wie eine Karte, deren Daten schon geladen sind: meldet das Laden sofort. */
  loadImmediately = true;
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
  onLoad(l: () => void) {
    if (this.loadImmediately) l();
    else this.load = l;
  }
  onError(l: () => void) {
    this.error = l;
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
    // Standard: Die Datei mit allen Vulkanen lädt noch, die Karte zeigt die Startauswahl.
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

  it('shows the hint when the base map fails to load', async () => {
    fake.loadImmediately = false;
    const { fixture, el } = await render();
    fake.error?.();
    fake.load?.();
    await fixture.whenStable();
    expect(el.getAttribute('data-status')).toBe('error');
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
      expect(fake.live().length).toBe(VOLCANOES.length);
      expect(fake.markers.map((m) => m.lngLat)).toContainEqual(VOLCANOES[0].coordinates);
      expect(markerButton(el, 'fuji').getAttribute('aria-label')).toBe('Fuji, Japan, Schichtvulkan, Schlummernd');

      TestBed.inject(I18nService).setLanguage('en');
      await fixture.whenStable();
      expect(markerButton(el, 'fuji').getAttribute('aria-label')).toBe('Mount Fuji, Japan, Stratovolcano, Dozing');

      fixture.destroy();
      expect(fake.markers.every((m) => m.removed)).toBe(true);
    });

    it('shows a larger marker for volcanoes with a detail page and names only on the near level', async () => {
      const { fixture, el } = await render();
      expect(markerButton(el, 'fuji').classList).toContain('detail');
      fake.zoomEnd!(8);
      await fixture.whenStable();
      expect(el.getAttribute('data-zoom-level')).toBe('near');
      expect(markerButton(el, 'fuji').parentElement?.querySelector('.name')?.getAttribute('aria-hidden')).toBe('true');
      fake.zoomEnd!(1.5);
      await fixture.whenStable();
      expect(el.getAttribute('data-zoom-level')).toBe('world');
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
      expect(el.querySelectorAll('input[role="switch"]').length).toBe(2);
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

    it('shows a loading hint with the start selection until all volcanoes have loaded', async () => {
      let resolve!: (data: VolcanoDataFile) => void;
      loadData = () => new Promise((r) => (resolve = r));
      const { fixture, el } = await render();
      expect(el.querySelector(':scope > [role="status"]')?.textContent).toContain('Vulkane werden geladen');
      expect(fake.live().length).toBe(VOLCANOES.length);

      resolve(DATA);
      await fixture.whenStable();
      await fixture.whenStable();
      expect(el.textContent).not.toContain('Vulkane werden geladen');
      // Die beiden Vulkane an derselben Stelle bilden auch auf der größten Zoomstufe eine Gruppe.
      expect(fake.live().length).toBe(VOLCANOES.length + 1);
      expect(spreadGroup(el)).not.toBeNull();
    });

    it('keeps the start selection and says so when the volcanoes cannot be loaded', async () => {
      loadData = () => Promise.reject(new Error('offline'));
      const { fixture, el } = await render();
      await fixture.whenStable();
      expect(el.querySelector(':scope > [role="status"]')?.textContent).toContain('nicht alle Vulkane');
      expect(fake.live().length).toBe(VOLCANOES.length);
    });

    it('closes a spread group with Escape, a map click or a new zoom, returning focus with Escape', async () => {
      loadData = () => Promise.resolve(DATA);
      const { fixture, el } = await render();
      await fixture.whenStable();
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
      await fixture.whenStable();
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
      const { el } = await render();
      expect(el.querySelector('button.cluster')).toBeNull();
      fake.view = { ...fake.view, zoom: 0.5 };
      fake.move!();
      await new Promise((r) => requestAnimationFrame(r));
      expect(el.querySelector('button.cluster')).not.toBeNull();
    });

    it('zooms into a group in one step, without animation when the system reduces motion', async () => {
      reduceMotion.set(true);
      const { fixture, el } = await render();
      fake.moveTo(0);
      await fixture.whenStable();
      const group = el.querySelector<HTMLButtonElement>('button.cluster')!;
      group.click();
      const ease = fake.eases.at(-1)!;
      expect(ease.animate).toBe(false);
      expect(ease.zoom).toBeGreaterThan(0);
    });
  });
});

describe('projection thresholds', () => {
  it('blends from globe to flat between continent and country zoom', () => {
    expect(GLOBE_TO_FLAT_START_ZOOM).toBeLessThan(GLOBE_TO_FLAT_END_ZOOM);
  });
});

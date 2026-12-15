import { signal, WritableSignal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { ReducedMotionService } from '../../core/motion/reduced-motion.service';
import { VOLCANOES } from '../../core/volcanoes/volcanoes';
import { LngLat, MAP_FACTORY, MapCreateOptions, MapMarkerHandle, ScreenOffset, WEBGL_SUPPORTED, WorldMapInstance } from './map-factory';
import { MapStateService } from './map-state.service';
import { GLOBE_PROJECTION, GLOBE_TO_FLAT_END_ZOOM, GLOBE_TO_FLAT_START_ZOOM } from './map-style';
import { WorldMap } from './world-map';

interface FakeMarker {
  lngLat: LngLat;
  element: HTMLElement;
  visible: boolean;
  removed: boolean;
}

class FakeMap implements WorldMapInstance {
  zoomCalls: string[] = [];
  label = '';
  removed = false;
  view = { center: [138.7, 35.4] as [number, number], zoom: 6 };
  markers: FakeMarker[] = [];
  eases: { center: LngLat; animate: boolean; offset?: ScreenOffset }[] = [];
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

  constructor(private readonly container: () => HTMLElement | undefined) {}

  addMarker(lngLat: LngLat, element: HTMLElement): MapMarkerHandle {
    if (this.markers.length + 1 === this.failOnMarker) throw new Error('marker failed');
    const marker: FakeMarker = { lngLat, element, visible: true, removed: false };
    element.classList.add('maplibregl-marker');
    this.container()?.appendChild(element);
    this.markers.push(marker);
    return { isVisible: () => marker.visible, remove: () => (marker.removed = true) };
  }
  easeTo(center: LngLat, options: { animate: boolean; offset?: ScreenOffset }) {
    this.eases.push({ center, ...options });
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
  remove() {
    this.removed = true;
  }
}

describe('WorldMap', () => {
  let fake: FakeMap;
  let created: MapCreateOptions | undefined;
  let webgl: boolean;
  let factory: (o: MapCreateOptions) => Promise<WorldMapInstance>;
  let reduceMotion: WritableSignal<boolean>;

  beforeEach(() => {
    localStorage.clear();
    fake = new FakeMap(() => created?.container);
    created = undefined;
    webgl = true;
    reduceMotion = signal(false);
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
    expect(TestBed.inject(MapStateService).view()).toEqual({ center: [138.7, 35.4], zoom: 6 });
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
      expect(fake.markers.length).toBe(VOLCANOES.length);
      expect(fake.markers[0].lngLat).toEqual(VOLCANOES[0].coordinates);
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

});

describe('projection thresholds', () => {
  it('blends from globe to flat between continent and country zoom', () => {
    expect(GLOBE_TO_FLAT_START_ZOOM).toBeLessThan(GLOBE_TO_FLAT_END_ZOOM);
  });
});

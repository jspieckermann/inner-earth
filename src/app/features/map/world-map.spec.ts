import { TestBed } from '@angular/core/testing';
import type { ProjectionSpecification } from 'maplibre-gl';
import { I18nService } from '../../core/i18n/i18n.service';
import { SettingsService } from '../../core/settings/settings.service';
import { MAP_FACTORY, MapCreateOptions, WEBGL_SUPPORTED, WorldMapInstance } from './map-factory';
import { MapStateService } from './map-state.service';
import { GLOBE_TO_FLAT_END_ZOOM, GLOBE_TO_FLAT_START_ZOOM, projectionFor } from './map-style';
import { WorldMap } from './world-map';

class FakeMap implements WorldMapInstance {
  projections: ProjectionSpecification[] = [];
  zoomCalls: string[] = [];
  label = '';
  removed = false;
  zoomEnd?: (zoom: number) => void;
  error?: () => void;
  load?: () => void;
  /** Wie eine Karte, deren Daten schon geladen sind: meldet das Laden sofort. */
  loadImmediately = true;

  setProjection(p: ProjectionSpecification) {
    this.projections.push(p);
  }
  zoomIn(animate: boolean) {
    this.zoomCalls.push(`in:${animate}`);
  }
  zoomOut(animate: boolean) {
    this.zoomCalls.push(`out:${animate}`);
  }
  getView() {
    return { center: [138.7, 35.4] as [number, number], zoom: 6 };
  }
  setLabel(label: string) {
    this.label = label;
  }
  onZoomEnd(l: (zoom: number) => void) {
    this.zoomEnd = l;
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

  beforeEach(() => {
    localStorage.clear();
    fake = new FakeMap();
    created = undefined;
    webgl = true;
    factory = (o) => {
      created = o;
      return Promise.resolve(fake);
    };
    TestBed.configureTestingModule({
      providers: [
        { provide: MAP_FACTORY, useValue: (o: MapCreateOptions) => factory(o) },
        { provide: WEBGL_SUPPORTED, useValue: () => webgl },
      ],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(WorldMap);
    await fixture.whenStable();
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  const pressed = (el: HTMLElement) =>
    Array.from(el.querySelectorAll('[role="group"] button')).map((b) => b.getAttribute('aria-pressed'));

  it('starts as a globe with an accessible map label and the initial view', async () => {
    const { el } = await render();
    expect(el.getAttribute('data-status')).toBe('ready');
    expect(el.getAttribute('data-projection')).toBe('globe');
    expect(pressed(el)).toEqual(['true', 'false']);
    expect(created?.label).toBe('Interaktive Weltkarte');
    expect(created?.style.projection).toEqual(projectionFor('globe'));
    expect(created?.view.zoom).toBeLessThan(GLOBE_TO_FLAT_START_ZOOM);
    expect(created?.reduceMotion).toBe(false);
    expect(el.querySelector('h1')?.textContent).toBe('Weltkarte');
  });

  it('starts as a flat map when animations are off', async () => {
    TestBed.inject(SettingsService).setReduceMotion(true);
    const { el } = await render();
    expect(el.getAttribute('data-projection')).toBe('flat');
    expect(pressed(el)).toEqual(['false', 'true']);
    expect(created?.style.projection).toEqual({ type: 'mercator' });
  });

  it('switches between globe and flat map without losing the view', async () => {
    const { fixture, el } = await render();
    const [globe, flat] = Array.from(el.querySelectorAll<HTMLButtonElement>('[role="group"] button'));
    expect(flat.textContent?.trim()).toBe('Flache Karte');

    flat.click();
    await fixture.whenStable();
    expect(fake.projections.at(-1)).toEqual({ type: 'mercator' });
    expect(pressed(el)).toEqual(['false', 'true']);
    expect(TestBed.inject(MapStateService).mode()).toBe('flat');

    globe.click();
    await fixture.whenStable();
    expect(fake.projections.at(-1)).toEqual(projectionFor('globe'));
  });

  it('zooms via buttons, without animation when animations are off', async () => {
    const { fixture, el } = await render();
    const zoomIn = el.querySelector<HTMLButtonElement>('button[aria-label="Hineinzoomen"]');
    const zoomOut = el.querySelector<HTMLButtonElement>('button[aria-label="Herauszoomen"]');
    zoomIn?.click();
    zoomOut?.click();
    TestBed.inject(SettingsService).setReduceMotion(true);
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
    expect(el.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Map view');
    expect(el.textContent).toContain('3D globe');
  });

  it('shows the welcome text until it is closed for the session', async () => {
    const { fixture, el } = await render();
    expect(el.textContent).toContain('weit über tausend Vulkane');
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
    expect(el.querySelector('[role="group"]')).toBeNull();
    expect(created).toBeUndefined();
  });

  it('shows the hint when the map cannot be created', async () => {
    factory = () => Promise.reject(new Error('boom'));
    const { el } = await render();
    expect(el.getAttribute('data-status')).toBe('error');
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
});

describe('projection thresholds', () => {
  it('blends from globe to flat between continent and country zoom', () => {
    expect(GLOBE_TO_FLAT_START_ZOOM).toBeLessThan(GLOBE_TO_FLAT_END_ZOOM);
  });
});

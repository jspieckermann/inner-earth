import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { LayerDataFile, MAP_LAYER_DATA_LOADER, MapLayerCatalog } from './map-layer-catalog';
import { MapLayerPanel } from './map-layer-panel';
import { MapStateService } from './map-state.service';

const DATA = {} as LayerDataFile;

describe('MapLayerPanel', () => {
  let loader: () => Promise<LayerDataFile>;

  beforeEach(() => {
    localStorage.clear();
    loader = () => Promise.resolve(DATA);
    TestBed.configureTestingModule({
      providers: [provideRouter([]), { provide: MAP_LAYER_DATA_LOADER, useValue: () => loader() }],
    });
  });

  async function render() {
    const fixture = TestBed.createComponent(MapLayerPanel);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  const switches = (el: HTMLElement) => Array.from(el.querySelectorAll<HTMLInputElement>('input[role="switch"]'));
  const names = (el: HTMLElement) => switches(el).map((s) => s.closest('label')?.textContent?.replace(/\s+/g, ' ').trim());
  const info = (el: HTMLElement, id: string) => el.querySelector<HTMLButtonElement>(`button[data-info="${id}"]`)!;

  it('offers two labelled switches with swatches as a section without its own panel, in both languages', async () => {
    const { fixture, el } = await render();
    expect(el.querySelector('details')).toBeNull();
    expect(names(el)).toEqual(['Tektonische Platten', 'Pazifischer Feuerring']);
    switches(el).forEach((s) => {
      expect(s.type).toBe('checkbox');
      expect(s.checked).toBe(false);
    });
    expect(el.querySelectorAll('label svg.swatch[aria-hidden="true"]').length).toBe(2);
    expect(info(el, 'ringOfFire').getAttribute('aria-label')).toBe('Erklärung: Pazifischer Feuerring');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(names(el)).toEqual(['Tectonic plates', 'Pacific Ring of Fire']);
    expect(info(el, 'plates').getAttribute('aria-label')).toBe('Explanation: Tectonic plates');
  });

  it('marks terms in an explanation, but only once it is open', async () => {
    const { fixture, el } = await render();
    expect(el.querySelector('app-explained-text')).toBeNull();
    info(el, 'ringOfFire').click();
    await fixture.whenStable();
    await vi.waitFor(() => expect(el.querySelector('app-glossary-term')).not.toBeNull());
    expect(el.querySelector('label app-glossary-term')).toBeNull();
  });

  it('switches layers on and off and loads their data on first use', async () => {
    const { fixture, el } = await render();
    const state = TestBed.inject(MapStateService);
    const catalog = TestBed.inject(MapLayerCatalog);
    // Ein Klick wie die Leertaste: Der native Schalter ändert seinen Zustand ohne eigenen Tastatur-Code.
    switches(el)[0].click();
    await fixture.whenStable();
    expect([...state.layers()]).toEqual(['plates']);
    expect(switches(el)[0].checked).toBe(true);
    await vi.waitFor(() => expect(catalog.status()).toBe('ready'));

    switches(el)[1].click();
    switches(el)[0].click();
    await fixture.whenStable();
    expect([...state.layers()]).toEqual(['ringOfFire']);
  });

  it('announces that a layer is loading', async () => {
    let resolve!: (data: LayerDataFile) => void;
    loader = () => new Promise((r) => (resolve = r));
    const { fixture, el } = await render();
    switches(el)[1].click();
    await fixture.whenStable();
    expect(switches(el)[1].getAttribute('aria-busy')).toBe('true');
    expect(switches(el)[0].getAttribute('aria-busy')).toBe('false');
    expect(names(el)[1]).toBe('Pazifischer Feuerring lädt …');
    expect(el.querySelector('[role="status"]')?.textContent?.trim()).toBe('Ebene wird geladen …');

    resolve(DATA);
    await fixture.whenStable();
    await fixture.whenStable();
    expect(switches(el)[1].getAttribute('aria-busy')).toBe('false');
    expect(el.querySelector('[role="status"]')?.textContent?.trim()).toBe('');
  });

  it('loads the data for layers that are still on from earlier in the session', async () => {
    TestBed.inject(MapStateService).setLayer('ringOfFire', true);
    const { el } = await render();
    expect(switches(el)[1].checked).toBe(true);
    expect(TestBed.inject(MapLayerCatalog).status()).not.toBe('idle');
  });

  it('opens a short explanation with a link into Volcano knowledge', async () => {
    const { fixture, el } = await render();
    const button = info(el, 'ringOfFire');
    const region = el.querySelector<HTMLElement>(`#${button.getAttribute('aria-controls')}`)!;
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(region.hidden).toBe(true);

    button.click();
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(region.hidden).toBe(false);
    expect(region.textContent).toContain('Pazifik');
    const link = region.querySelector('a')!;
    expect(link.textContent?.trim()).toBe('Mehr im Bereich Vulkanwissen');
    expect(link.getAttribute('href')).toBe('/knowledge/how-volcanoes-form#subduction');
    expect(el.querySelector('#layer-info-plates a')?.getAttribute('href')).toBe('/knowledge/how-volcanoes-form#plate-tectonics');

    // Ein anderes Info-Symbol schließt die offene Erklärung; ein zweiter Klick schließt sie ebenfalls.
    info(el, 'plates').click();
    await fixture.whenStable();
    expect(region.hidden).toBe(true);
    info(el, 'plates').click();
    await fixture.whenStable();
    expect(info(el, 'plates').getAttribute('aria-expanded')).toBe('false');
  });

  it('closes the explanation with Escape and returns the focus to the info button', async () => {
    const { fixture, el } = await render();
    const button = info(el, 'plates');
    button.click();
    await fixture.whenStable();
    const link = el.querySelector<HTMLAnchorElement>('#layer-info-plates a')!;
    link.focus();
    const outer = vi.fn();
    document.body.addEventListener('keydown', outer);
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await fixture.whenStable();
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(button);
    // Die Karte schließt mit derselben Taste die Vorschau: Das Escape gehört hier nur der Erklärung.
    expect(outer).not.toHaveBeenCalled();

    // Ohne offene Erklärung bleibt Escape für die Karte.
    button.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    expect(outer).toHaveBeenCalledTimes(1);
    document.body.removeEventListener('keydown', outer);
  });
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { Volcano } from '../../core/volcanoes/volcano';
import { TOP_VOLCANOES } from '../../core/volcanoes/famous-volcanoes';
import { VOLCANOES } from '../../core/volcanoes/volcanoes';
import { VolcanoPreview } from './volcano-preview';

const vesuvius = VOLCANOES.find((v) => v.id === 'vesuvius')!;
const santorini = TOP_VOLCANOES.find((v) => v.id === 'santorini')!;
// Bekommt nach dem Konzept keine Detailseite.
const shasta: Volcano = {
  id: 'shasta',
  gvpNumber: 323010,
  name: { de: 'Shasta', en: 'Shasta' },
  country: { de: 'USA', en: 'United States' },
  coordinates: [-122.193, 41.409],
  elevation: 4317,
  type: 'stratovolcano',
  status: 'sleeping',
  lastEruption: { kind: 'year', year: 1250 },
};
const kolumbo: Volcano = {
  id: 'kolumbo',
  gvpNumber: 212050,
  name: { de: 'Kolumbo', en: 'Kolumbo' },
  country: { de: 'Griechenland', en: 'Greece' },
  coordinates: [25.486, 36.519],
  elevation: -10,
  type: 'submarine',
  status: 'sleeping',
  lastEruption: { kind: 'year', year: 1650 },
};

describe('VolcanoPreview', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  async function render(volcano: Volcano = vesuvius) {
    const fixture = TestBed.createComponent(VolcanoPreview);
    fixture.componentRef.setInput('volcano', volcano);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('explains the volcano type', async () => {
    const { fixture, el } = await render();
    const term = () => el.querySelector('[data-term]');
    await vi.waitFor(() => expect(term()?.textContent).toBe('Schichtvulkan'));
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(term()?.textContent).toBe('Stratovolcano');
    expect(el.querySelectorAll('[data-term]')).toHaveLength(1);
  });

  it('shows the short profile as a named region', async () => {
    const { el } = await render();
    const section = el.querySelector('section');
    expect(section?.getAttribute('aria-labelledby')).toBe('volcano-preview-title');
    expect(el.querySelector('#volcano-preview-title')?.textContent?.trim()).toBe('Vesuv');
    const text = el.textContent ?? '';
    for (const part of ['Italien', 'Schichtvulkan', '1.281 m', 'Schlummernd', 'kann jederzeit erwachen', '1944']) {
      expect(text).toContain(part);
    }
    expect(el.querySelector('app-volcano-symbol svg')?.getAttribute('class')).toBe('status-dozing');
  });

  it('links to the finished detail page of Vesuvius', async () => {
    const { el } = await render(vesuvius);
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/volcano/vesuvius');
  });

  it('has no link while the detail page is not finished', async () => {
    const { el } = await render(shasta);
    expect(el.querySelector('#volcano-preview-title')?.textContent?.trim()).toBe('Shasta');
    expect(el.querySelector('a')).toBeNull();
  });

  it('links to a finished detail page', async () => {
    const { el } = await render(santorini);
    const link = el.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/volcano/santorini');
    expect(link?.textContent).toContain('Mehr erfahren');
    expect(link?.textContent).toContain('über Santorin');
  });

  it('switches to English', async () => {
    const { fixture, el } = await render();
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    const text = el.textContent ?? '';
    for (const part of ['Vesuvius', 'Italy', 'Stratovolcano', '1,281 m', 'Dozing', 'can wake up at any time']) {
      expect(text).toContain(part);
    }
  });

  it('focuses its heading, knows whether it has the focus and reports closing', async () => {
    const { fixture, el } = await render();
    const closed = vi.fn();
    fixture.componentInstance.closed.subscribe(closed);
    expect(fixture.componentInstance.hasFocus()).toBe(false);
    fixture.componentInstance.focusHeading();
    expect(document.activeElement).toBe(el.querySelector('h2'));
    expect(fixture.componentInstance.hasFocus()).toBe(true);
    el.querySelector<HTMLButtonElement>('button[aria-label="Vorschau schließen"]')?.click();
    expect(closed).toHaveBeenCalled();
  });

  it('shows only the short profile for a volcano without detail page, with depth below sea level', async () => {
    const { fixture, el } = await render(kolumbo);
    expect(el.querySelector('a')).toBeNull();
    expect(el.textContent).toContain('Unterseevulkan');
    expect(el.textContent).toContain('10 m unter dem Meeresspiegel');
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.textContent).toContain('Submarine volcano');
    expect(el.textContent).toContain('10 m below sea level');
  });
});

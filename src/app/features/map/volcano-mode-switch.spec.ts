import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/i18n/i18n.service';
import { VOLCANO_DATA_LOADER, VolcanoCatalog, VolcanoDataFile } from '../../core/volcanoes/volcano-catalog';
import { MapStateService } from './map-state.service';
import { VolcanoModeSwitch } from './volcano-mode-switch';

describe('VolcanoModeSwitch', () => {
  let loader: () => Promise<VolcanoDataFile>;

  beforeEach(() => {
    localStorage.clear();
    loader = () => new Promise(() => undefined);
    TestBed.configureTestingModule({ providers: [{ provide: VOLCANO_DATA_LOADER, useValue: () => loader() }] });
  });

  async function render() {
    const fixture = TestBed.createComponent(VolcanoModeSwitch);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    return { fixture, el, input: el.querySelector<HTMLInputElement>('input')! };
  }

  it('is a labelled switch that names how many volcanoes the map shows, in both languages', async () => {
    const { fixture, el, input } = await render();
    expect(input.type).toBe('checkbox');
    expect(input.getAttribute('role')).toBe('switch');
    expect(input.checked).toBe(false);
    expect(input.closest('label')?.textContent?.replace(/\s+/g, ' ').trim()).toBe('Alle Vulkane 50 bekannteste');
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.textContent?.replace(/\s+/g, ' ').trim()).toBe('All volcanoes 50 best known');
  });

  it('switches the mode like the space bar does and follows the state, also when it is reset', async () => {
    const { fixture, input } = await render();
    const state = TestBed.inject(MapStateService);
    input.click();
    await fixture.whenStable();
    expect(state.showAll()).toBe(true);
    expect(input.checked).toBe(true);
    expect(input.getAttribute('aria-busy')).toBe('false');
    state.showAll.set(false);
    await fixture.whenStable();
    expect(input.checked).toBe(false);
  });

  it('is busy while all volcanoes load and then names their number', async () => {
    let resolve!: (data: VolcanoDataFile) => void;
    loader = () => new Promise((r) => (resolve = r));
    const { fixture, el, input } = await render();
    input.click();
    TestBed.inject(VolcanoCatalog).load();
    await fixture.whenStable();
    expect(input.getAttribute('aria-busy')).toBe('true');
    expect(el.querySelector('[data-mode-hint]')?.textContent).toContain('Vulkane werden geladen');
    expect(el.querySelector('[data-mode-hint]')?.getAttribute('aria-hidden')).toBe('true');
    resolve({ countries: {}, volcanoes: [] });
    await vi.waitFor(() => expect(TestBed.inject(VolcanoCatalog).status()).toBe('ready'));
    await fixture.whenStable();
    expect(el.textContent).toContain('50');
    expect(el.textContent).not.toContain('bekannteste');
  });

  it('shows the failure next to the switch until it is switched on again', async () => {
    loader = () => Promise.reject(new Error('offline'));
    const { fixture, el } = await render();
    TestBed.inject(VolcanoCatalog).load();
    await vi.waitFor(() => expect(TestBed.inject(VolcanoCatalog).status()).toBe('error'));
    await fixture.whenStable();
    expect(el.querySelector('[data-mode-hint]')?.textContent).toContain('bekanntesten Vulkane');
  });
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { VOLCANOES } from '../../core/volcanoes/volcanoes';
import { VolcanoPreview } from './volcano-preview';

const vesuvius = VOLCANOES.find((v) => v.id === 'vesuvius')!;

describe('VolcanoPreview', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  async function render() {
    const fixture = TestBed.createComponent(VolcanoPreview);
    fixture.componentRef.setInput('volcano', vesuvius);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('shows the short profile as a named region with a link to the detail page', async () => {
    const { el } = await render();
    const section = el.querySelector('section');
    expect(section?.getAttribute('aria-labelledby')).toBe('volcano-preview-title');
    expect(el.querySelector('#volcano-preview-title')?.textContent?.trim()).toBe('Vesuv');
    const text = el.textContent ?? '';
    for (const part of ['Italien', 'Schichtvulkan', '1.281 m', 'Schlummernd', 'kann jederzeit erwachen', '1944']) {
      expect(text).toContain(part);
    }
    const link = el.querySelector('a');
    expect(link?.getAttribute('href')).toBe('/volcano/vesuvius');
    expect(link?.textContent).toContain('Mehr erfahren');
    expect(link?.textContent).toContain('über Vesuv');
    expect(el.querySelector('app-volcano-symbol svg')?.getAttribute('class')).toBe('status-dozing');
  });

  it('switches to English', async () => {
    const { fixture, el } = await render();
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    const text = el.textContent ?? '';
    for (const part of ['Vesuvius', 'Italy', 'Stratovolcano', '1,281 m', 'Dozing', 'can wake up at any time', 'Learn more']) {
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
});

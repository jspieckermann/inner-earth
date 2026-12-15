import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/i18n/i18n.service';
import { MapLegend } from './map-legend';

describe('MapLegend', () => {
  beforeEach(() => localStorage.clear());

  it('explains the three activity levels and the type symbols in a collapsible panel', async () => {
    const fixture = TestBed.createComponent(MapLegend);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('details')?.open).toBe(false);
    expect(el.querySelector('summary')?.textContent?.trim()).toBe('Legende');
    const items = Array.from(el.querySelectorAll('li')).map((li) => li.textContent?.replace(/\s+/g, ' ').trim());
    expect(items).toEqual([
      'Aktiv bricht aus oder brach in den letzten 10 Jahren aus',
      'Schlummernd letzter Ausbruch vor weniger als 500 Jahren, kann jederzeit erwachen',
      'Schlafend seit über 500 Jahren kein Ausbruch',
      'Schichtvulkan',
      'Schildvulkan',
      'Caldera',
    ]);
    const classes = Array.from(el.querySelectorAll('li svg')).map((svg) => svg.getAttribute('class'));
    expect(classes).toEqual(['status-active', 'status-dozing', 'status-sleeping', 'status-none', 'status-none', 'status-none']);
    expect(el.querySelectorAll('li svg .halo').length).toBe(1);
    expect(el.querySelectorAll('li svg .hollow').length).toBe(1);
    expect(el.querySelectorAll('li svg .glyph').length).toBe(3);

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.querySelector('summary')?.textContent?.trim()).toBe('Legend');
    expect(el.textContent).toContain('Shield volcano');
  });
});

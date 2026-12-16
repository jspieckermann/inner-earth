import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/i18n/i18n.service';
import { MapLegend } from './map-legend';

const items = (el: HTMLElement) => Array.from(el.querySelectorAll('li')).map((li) => li.textContent?.replace(/\s+/g, ' ').trim());

describe('MapLegend', () => {
  beforeEach(() => localStorage.clear());

  it('explains activity levels, all type symbols, detail pages and groups in a collapsible panel', async () => {
    const fixture = TestBed.createComponent(MapLegend);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('details')?.open).toBe(false);
    expect(el.querySelector('summary')?.textContent?.trim()).toBe('Legende');
    expect(items(el)).toEqual([
      'Aktiv bricht aus oder brach in den letzten 10 Jahren aus',
      'Schlummernd letzter Ausbruch vor weniger als 500 Jahren, kann jederzeit erwachen',
      'Schlafend kein Ausbruch in den letzten 500 Jahren bekannt, kann aber wieder erwachen',
      'Schichtvulkan',
      'Schildvulkan',
      'Caldera',
      'Lavadom',
      'Vulkanfeld, Kegel oder Spalte',
      'Unterseevulkan',
      'Vulkankomplex',
      'etwas größer, mit kräftigem hellem Rand',
      '12Mehrere Vulkane nah beieinander. Roter Ring: mindestens einer ist aktiv. Antippen zoomt hinein.',
    ]);
    const headings = Array.from(el.querySelectorAll('h2')).map((h) => h.textContent?.trim());
    expect(headings).toEqual(['Aktivität', 'Vulkantyp', 'Mit Detailseite', 'Gruppe']);
    const classes = Array.from(el.querySelectorAll('li svg')).map((svg) => svg.getAttribute('class'));
    expect(classes.slice(0, 3)).toEqual(['status-active', 'status-dozing', 'status-sleeping']);
    expect(classes.slice(3, 10).every((c) => c === 'status-none')).toBe(true);
    expect(classes[10]?.split(' ').sort()).toEqual(['detail', 'status-active']);
    expect(el.querySelectorAll('li svg .glyph').length).toBe(8);
    expect(el.querySelector('.group-example')?.getAttribute('aria-hidden')).toBe('true');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.querySelector('summary')?.textContent?.trim()).toBe('Legend');
    expect(items(el).slice(3)).toEqual([
      'Stratovolcano',
      'Shield volcano',
      'Caldera',
      'Lava dome',
      'Volcanic field, cone or fissure',
      'Submarine volcano',
      'Volcanic complex',
      'slightly larger, with a bold light border',
      '12Several volcanoes close together. Red ring: at least one is active. Tap to zoom in.',
    ]);
  });
});

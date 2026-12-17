import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/i18n/i18n.service';
import { MapLegend } from './map-legend';

const items = (el: HTMLElement) => Array.from(el.querySelectorAll('li')).map((li) => li.textContent?.replace(/\s+/g, ' ').trim());

describe('MapLegend', () => {
  beforeEach(() => localStorage.clear());

  async function render(showClusters: boolean) {
    const fixture = TestBed.createComponent(MapLegend);
    fixture.componentRef.setInput('showClusters', showClusters);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('explains activity levels and detail pages at once and the type symbols on request', async () => {
    const { fixture, el } = await render(false);
    expect(el.querySelector('details')?.open).toBe(false);
    expect(el.querySelector('summary')?.textContent?.trim()).toBe('Alle Symbole');
    expect(items(el)).toEqual([
      'Aktiv bricht aus oder brach in den letzten 10 Jahren aus',
      'Schlummernd letzter Ausbruch vor weniger als 500 Jahren, kann jederzeit erwachen',
      'Schlafend kein Ausbruch in den letzten 500 Jahren bekannt, kann aber wieder erwachen',
      'etwas größer, mit kräftigem hellem Rand',
      'Schichtvulkan',
      'Schildvulkan',
      'Caldera',
      'Lavadom',
      'Vulkanfeld, Kegel oder Spalte',
      'Unterseevulkan',
      'Vulkankomplex',
    ]);
    // Die Typsymbole stehen im zugeklappten Bereich „Alle Symbole“.
    expect(el.querySelectorAll('details li').length).toBe(7);
    const headings = Array.from(el.querySelectorAll('h3')).map((h) => h.textContent?.trim());
    expect(headings).toEqual(['Aktivität', 'Mit Detailseite', 'Vulkantyp']);
    const classes = Array.from(el.querySelectorAll('li svg')).map((svg) => svg.getAttribute('class'));
    expect(classes.slice(0, 3)).toEqual(['status-active', 'status-dozing', 'status-sleeping']);
    expect(classes[3]?.split(' ').sort()).toEqual(['detail', 'status-active']);
    expect(classes.slice(4, 11).every((c) => c === 'status-none')).toBe(true);
    expect(el.querySelectorAll('li svg .glyph').length).toBe(8);
    expect(el.querySelector('[data-legend-group]')).toBeNull();

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.querySelector('summary')?.textContent?.trim()).toBe('All symbols');
    expect(items(el).slice(3)).toEqual([
      'slightly larger, with a bold light border',
      'Stratovolcano',
      'Shield volcano',
      'Caldera',
      'Lava dome',
      'Volcanic field, cone or fissure',
      'Submarine volcano',
      'Volcanic complex',
    ]);
  });

  it('explains groups only while the map shows them', async () => {
    const { fixture, el } = await render(true);
    expect(el.querySelector('[data-legend-group] h3')?.textContent?.trim()).toBe('Gruppe');
    expect(items(el)).toContain('12Mehrere Vulkane nah beieinander. Roter Ring: mindestens einer ist aktiv. Antippen zoomt hinein.');
    expect(el.querySelector('.group-example')?.getAttribute('aria-hidden')).toBe('true');
    fixture.componentRef.setInput('showClusters', false);
    await fixture.whenStable();
    expect(el.querySelector('[data-legend-group]')).toBeNull();
  });
});

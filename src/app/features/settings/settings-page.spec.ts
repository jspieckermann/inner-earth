import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/i18n/i18n.service';
import { SettingsPage } from './settings-page';

describe('SettingsPage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  async function render() {
    const fixture = TestBed.createComponent(SettingsPage);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('preselects the active language with options labelled in their own language', async () => {
    const { el } = await render();
    const radios = Array.from(el.querySelectorAll<HTMLInputElement>('input[type="radio"]'));
    expect(radios.map((r) => r.closest('label')?.textContent?.trim())).toEqual(['Deutsch', 'English']);
    expect(radios.map((r) => r.closest('label')?.getAttribute('lang'))).toEqual(['de', 'en']);
    expect(radios[0].checked).toBe(true);
    expect(radios[1].checked).toBe(false);
  });

  it('switches the language when another option is chosen', async () => {
    const { fixture, el } = await render();
    const english = el.querySelectorAll<HTMLInputElement>('input[type="radio"]')[1];
    english.click();
    await fixture.whenStable();

    expect(TestBed.inject(I18nService).language()).toBe('en');
    expect(el.querySelector('h1')?.textContent).toBe('Settings');
    expect(el.textContent).toContain('First marvel, then understand.');
  });

  it('contains "About" with the motto and the sources with licences and external links', async () => {
    const { el } = await render();
    const headings = Array.from(el.querySelectorAll('h2, legend')).map((h) => h.textContent?.trim());
    expect(headings).toEqual(['Sprache', 'Über Inside Earth', 'Quellen']);
    expect(el.textContent).toContain('„Erst staunen, dann verstehen.“');

    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('a'));
    expect(links.map((a) => a.href)).toEqual([
      'https://www.naturalearthdata.com/',
      'https://www.naturalearthdata.com/about/terms-of-use/',
      'https://registry.opendata.aws/terrain-tiles/',
      'https://doi.org/10.7289/V5C8276M',
      'https://www.usgs.gov/coastal-changes-and-impacts/gmted2010',
      'https://github.com/tilezen/joerd/blob/master/docs/attribution.md',
      'https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg',
      'https://maplibre.org/',
      'https://volcano.si.edu/',
      'https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4',
      'https://volcano.si.edu/gvp_termsofuse.cfm',
      'https://github.com/fraxen/tectonicplates',
      'https://opendatacommons.org/licenses/by/1-0/',
      'https://doi.org/10.1029/2001GC000252',
    ]);
    links.forEach((a) => {
      expect(a.target).toBe('_blank');
      expect(a.textContent).toContain('(öffnet in neuem Tab)');
    });
    expect(el.textContent).toContain('gemeinfrei (Public Domain)');
    expect(el.textContent).toContain('BSD-3-Clause');
    expect(el.textContent).toContain('Global Volcanism Program, Smithsonian Institution');
    expect(el.textContent).toContain('Nichtkommerzielle Nutzung mit Quellenangabe');
  });

  it('names source, licence and changes of the elevation data and the satellite colours of the relief', async () => {
    const { fixture, el } = await render();
    expect(el.textContent).toContain('ETOPO1, GMTED2010 (Terrain Tiles)');
    expect(el.textContent).toContain('in den USA nicht urheberrechtlich geschützt');
    expect(el.textContent).toContain('GMTED2010 data courtesy of the U.S. Geological Survey');
    expect(el.textContent).toContain('Nicht zur Navigation geeignet');
    expect(el.textContent).toContain('NASA Blue Marble (2002)');
    expect(el.textContent).toContain('Bild von Reto Stöckli, Bearbeitung von Robert Simmon');
    expect(el.textContent).toContain('Lizenzhinweise');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.textContent).toContain('Elevation and seafloor depth data of the relief');
    expect(el.textContent).toContain('Not to be used for navigation');
    expect(el.textContent).toContain('image by Reto Stöckli, enhancements by Robert Simmon');
    expect(el.textContent).toContain('Licence information');
  });

  it('names source, author, licence and changes of the layer data', async () => {
    const { fixture, el } = await render();
    expect(el.textContent).toContain('PB2002 – World tectonic plates and boundaries');
    expect(el.textContent).toContain('Peter Bird');
    expect(el.textContent).toContain('Hugo Ahlenius, Nordpil');
    expect(el.textContent).toContain('Open Data Commons Attribution License 1.0 (ODC-BY 1.0)');
    expect(el.textContent).toContain('Von Inside Earth bearbeitet: Linien vereinfacht');
    expect(el.textContent).toContain('Lizenz ODC-BY 1.0');
    expect(el.textContent).toContain('Verlauf des Pazifischen Feuerrings und Lage der Plattennamen');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.textContent).toContain('Contains information from the collection');
    expect(el.textContent).toContain('Licence ODC-BY 1.0');
    expect(el.textContent).toContain('Course of the Pacific Ring of Fire');
  });

  it('names version and data date of the volcano database in both languages', async () => {
    const { fixture, el } = await render();
    expect(el.textContent).toContain('Version 5.4.1, Datenstand 16. Dezember 2026');
    expect(el.textContent).toContain('Global Volcanism Program, 2026. [Database] Volcanoes of the World (v. 5.4.1; 15 Nov 2026)');
    expect(el.textContent).toContain('Nutzungsbedingungen');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.textContent).toContain('version 5.4.1, data as of December 16, 2026');
    expect(el.textContent).toContain('Citation: Global Volcanism Program, 2026.');
    expect(el.textContent).toContain('Terms of Use');
  });
});

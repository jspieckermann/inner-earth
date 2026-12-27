import { Type } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { VOLCANOES } from '../../core/volcanoes/volcanoes';
import { detailImageLoader, mapImageLoader } from '../../shared/detail-image-loader';
import { DetailSources } from '../../shared/detail-sources';
import { AGUNG } from './content/agung';
import { SANTORINI } from './content/santorini';
import { CrossSectionView } from './cross-section';
import { DetailCards } from './detail-cards';
import { DetailHeader } from './detail-header';
import { DetailProfile } from './detail-profile';
import { EruptionTimeline } from './eruption-timeline';
import { KnowledgeBridge } from './knowledge-bridge';
import { PlateMiniMap } from './plate-mini-map';

const santorini = VOLCANOES.find((v) => v.id === 'santorini')!;

async function render<T>(component: Type<T>, inputs: Record<string, unknown>): Promise<ComponentFixture<T>> {
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  return fixture;
}

const text = (fixture: ComponentFixture<unknown>) =>
  ((fixture.nativeElement as HTMLElement).textContent ?? '').replace(/\s+/g, ' ');

function english() {
  TestBed.inject(I18nService).setLanguage('en');
}

describe('detail page sections', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('DetailHeader', () => {
    it('shows image with alt text and credit, country, name as h1 and the summary', async () => {
      const fixture = await render(DetailHeader, { volcano: santorini, image: SANTORINI.image });
      const el = fixture.nativeElement as HTMLElement;
      const img = el.querySelector('img')!;
      expect(img.getAttribute('alt')).toContain('Santorin aus der Raumstation');
      expect(img.getAttribute('src')).toBe('images/volcanoes/santorini/header-1600.webp');
      expect(img.getAttribute('srcset')).toContain('header-800.webp 800w');
      expect(el.querySelector('figcaption')?.textContent).toBe(
        'Bild: NASA Johnson Space Center, Earth Science and Remote Sensing Unit (ISS048-E-72284)',
      );
      expect(el.querySelector('h1')?.textContent?.trim()).toBe('Santorin');
      expect(text(fixture)).toContain('Griechenland');
      expect(text(fixture)).toContain('Die ringförmig angeordneten Inseln');
    });

    it('follows a language change', async () => {
      const fixture = await render(DetailHeader, { volcano: santorini, image: SANTORINI.image });
      english();
      await fixture.whenStable();
      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelector('h1')?.textContent?.trim()).toBe('Santorini');
      expect(el.querySelector('img')?.getAttribute('alt')).toContain('photographed from the space station');
      expect(el.querySelector('figcaption')?.textContent).toContain('Image: courtesy of');
    });

    it('picks the image file by width', () => {
      expect(detailImageLoader({ src: 'a/b', width: 640 })).toBe('a/b-800.webp');
      expect(detailImageLoader({ src: 'a/b', width: 1200 })).toBe('a/b-1600.webp');
      expect(detailImageLoader({ src: 'a/b' })).toBe('a/b-1600.webp');
      expect(mapImageLoader({ src: 'a/map', width: 640 })).toBe('a/map-640.webp');
      expect(mapImageLoader({ src: 'a/map', width: 1080 })).toBe('a/map-1280.webp');
      expect(mapImageLoader({ src: 'a/map' })).toBe('a/map-1280.webp');
    });
  });

  describe('DetailProfile', () => {
    it('shows the same values as the preview card plus location and plate setting', async () => {
      const fixture = await render(DetailProfile, { volcano: santorini, plateSetting: SANTORINI.plateSetting });
      const content = text(fixture);
      for (const expected of ['367 m', 'Caldera', 'Schlummernd', 'kann jederzeit erwachen', '1950']) {
        expect(content).toContain(expected);
      }
      expect(content).toContain('36,40° N, 25,40° O');
      expect(content).toContain('Afrikanische Platte unter die Ägäische Platte');
      const symbol = (fixture.nativeElement as HTMLElement).querySelector('app-volcano-symbol svg')!;
      expect([...symbol.classList].sort()).toEqual(['detail', 'status-dozing']);
    });

    it('is translated into English', async () => {
      english();
      const fixture = await render(DetailProfile, { volcano: santorini, plateSetting: SANTORINI.plateSetting });
      const content = text(fixture);
      expect(content).toContain('Dozing');
      expect(content).toContain('36.40° N, 25.40° E');
      expect(content).toContain('Plate setting');
    });
  });

  describe('PlateMiniMap', () => {
    it('is an image named by its visible caption, with labels in the active language', async () => {
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: SANTORINI.formation.map });
      const el = fixture.nativeElement as HTMLElement;
      const svg = el.querySelector('svg')!;
      expect(svg.getAttribute('role')).toBe('img');
      expect(el.querySelector(`#${svg.getAttribute('aria-labelledby')}`)?.textContent).toContain(
        'Afrikanische Platte taucht',
      );
      const labels = () => [...el.querySelectorAll('text')].map((t) => t.textContent?.trim());
      expect(labels()).toEqual(expect.arrayContaining(['Ägäische Platte', 'Santorin', 'Milos', 'Plattenbewegung', '100 km']));
      expect(el.querySelectorAll('path[data-volcano]')).toHaveLength(4);
      expect(el.querySelector('path[data-teeth]')?.getAttribute('d')).toMatch(/^M[\d.]+ [\d.]+L/);
      expect([...el.querySelectorAll('li')].map((li) => li.textContent?.trim())).toEqual([
        'Subduktionszone',
        'Vulkanbogen',
        'Vulkan',
        'weitere Plattengrenze',
      ]);

      english();
      await fixture.whenStable();
      expect(labels()).toEqual(expect.arrayContaining(['Aegean Plate', 'Santorini', 'Plate motion']));
      expect(el.querySelector('li')?.textContent?.trim()).toBe('Subduction zone');
    });

    it('lies on the relief of the volcano, which loads only when needed', async () => {
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: SANTORINI.formation.map });
      const img = (fixture.nativeElement as HTMLElement).querySelector('img')!;
      expect(img.getAttribute('src')).toBe('images/volcanoes/santorini/map-1280.webp');
      expect(img.getAttribute('srcset')).toBe(
        'images/volcanoes/santorini/map-640.webp 640w, images/volcanoes/santorini/map-1280.webp 1280w',
      );
      expect(img.getAttribute('loading')).toBe('lazy');
      // Die Aussage der Karte steht in der Bildunterschrift; das Relief allein ist Hintergrund.
      expect(img.getAttribute('alt')).toBe('');
    });

    it('draws a dark outline under every line so that it stays readable on the relief', async () => {
      const map = SANTORINI.formation.map;
      const geo = { ...map.geo, hotspot: { at: [300, 200] as const, track: 'M0 120L300 200' }, spreading: { line: 'M0 9L9 9', arrows: 'M1 1L2 2' } };
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: { ...map, geo } });
      const casing = [...(fixture.nativeElement as HTMLElement).querySelectorAll('[data-casing] path')].map((p) => p.getAttribute('d'));
      expect(casing).toEqual([
        map.geo.boundaries,
        map.geo.arc,
        map.geo.subduction!.line + map.geo.subduction!.teeth,
        'M0 9L9 9M1 1L2 2',
        'M0 120L300 200',
        expect.stringMatching(/^M[\d. ]+L[\d. ]+$/),
      ]);
    });

    it('calls the only boundary plain "Plattengrenze" when nothing is highlighted', async () => {
      const map = SANTORINI.formation.map;
      const geo = { ...map.geo, subduction: undefined, spreading: undefined, arc: undefined, boundaries: 'M0 100L400 100' };
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: { ...map, geo } });
      const el = fixture.nativeElement as HTMLElement;
      expect([...el.querySelectorAll('li')].map((li) => li.textContent?.trim())).toEqual(['Vulkan', 'Plattengrenze']);
      english();
      await fixture.whenStable();
      expect([...el.querySelectorAll('li')].map((li) => li.textContent?.trim())).toEqual(['Volcano', 'Plate boundary']);
    });

    it('leaves out subduction zone and arc, with their legend entries, when the region has none', async () => {
      const map = SANTORINI.formation.map;
      const geo = { ...map.geo, subduction: undefined, arc: undefined };
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: { ...map, geo } });
      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelector('[data-teeth]')).toBeNull();
      expect([...el.querySelectorAll('li')].map((li) => li.textContent?.trim())).toEqual(['Vulkan', 'Plattengrenze']);
    });

    it('draws a hotspot with rings, its track and its legend entry', async () => {
      const map = SANTORINI.formation.map;
      const geo = {
        ...map.geo,
        subduction: undefined,
        arc: undefined,
        boundaries: '',
        hotspot: { at: [300, 200] as const, track: 'M0 120L300 200' },
      };
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: { ...map, geo } });
      const el = fixture.nativeElement as HTMLElement;
      const rings = [...el.querySelectorAll('[data-hotspot] circle')];
      expect(rings.map((c) => [c.getAttribute('cx'), c.getAttribute('cy')])).toEqual([
        ['300', '200'],
        ['300', '200'],
      ]);
      expect(rings[0].getAttribute('stroke-dasharray')).toBe('4 3');
      expect(el.querySelector('path[data-hotspot-track]')?.getAttribute('d')).toBe('M0 120L300 200');
      expect([...el.querySelectorAll('li')].map((li) => li.textContent?.trim())).toEqual(['Hotspot und seine Spur', 'Vulkan']);
      english();
      await fixture.whenStable();
      expect(el.querySelector('li')?.textContent?.trim()).toBe('Hotspot and its track');
    });

    it('draws a hotspot without track when the entry names none', async () => {
      const map = SANTORINI.formation.map;
      const geo = { ...map.geo, hotspot: { at: [300, 200] as const } };
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: { ...map, geo } });
      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelectorAll('[data-hotspot] circle').length).toBe(2);
      expect(el.querySelector('path[data-hotspot-track]')).toBeNull();
    });

    it('draws a ridge with arrows and its legend entry when plates move apart', async () => {
      const map = SANTORINI.formation.map;
      const geo = { ...map.geo, subduction: undefined, spreading: { line: 'M0 100L400 100', arrows: 'M50 96L50 80M50 104L50 120' } };
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: { ...map, geo } });
      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelector('path[data-spreading]')?.getAttribute('d')).toBe('M50 96L50 80M50 104L50 120');
      expect(el.querySelector('[data-teeth]')).toBeNull();
      expect([...el.querySelectorAll('li')].map((li) => li.textContent?.trim())).toEqual([
        'Rücken: Platten driften auseinander',
        'Vulkanbogen',
        'Vulkan',
        'weitere Plattengrenze',
      ]);
      english();
      await fixture.whenStable();
      expect(el.querySelector('li')?.textContent?.trim()).toBe('Ridge: plates moving apart');
    });

    it('leaves out the legend entry for other plate boundaries when the region has none', async () => {
      const map = SANTORINI.formation.map;
      const geo = { ...map.geo, subduction: undefined, arc: undefined, boundaries: '' };
      const fixture = await render(PlateMiniMap, { volcanoId: 'santorini', map: { ...map, geo } });
      const el = fixture.nativeElement as HTMLElement;
      expect([...el.querySelectorAll('li')].map((li) => li.textContent?.trim())).toEqual(['Vulkan']);
    });

    it('gives each map its own IDs', async () => {
      const first = await render(PlateMiniMap, { volcanoId: 'santorini', map: SANTORINI.formation.map });
      const second = await render(PlateMiniMap, { volcanoId: 'santorini', map: SANTORINI.formation.map });
      const label = (f: ComponentFixture<PlateMiniMap>) =>
        (f.nativeElement as HTMLElement).querySelector('svg')?.getAttribute('aria-labelledby');
      expect(label(first)).not.toBe(label(second));
    });
  });

  describe('CrossSectionView', () => {
    it('preselects the first part and shows its explanation', async () => {
      const fixture = await render(CrossSectionView, { volcanoId: 'santorini', data: SANTORINI.structure });
      const el = fixture.nativeElement as HTMLElement;
      const buttons = [...el.querySelectorAll('button')];
      expect(buttons.map((b) => b.textContent?.replace(/\d/g, '').trim())).toEqual([
        'Magmakammer',
        'Schlot',
        'Caldera',
        'Calderawand',
        'Kameni-Inseln',
        'Meer',
      ]);
      expect(buttons[0].getAttribute('aria-pressed')).toBe('true');
      expect(el.querySelector('[data-part-text]')?.textContent).toContain('geschmolzenes Gestein');
      expect(el.querySelector('[data-highlight]')?.getAttribute('d')).toBe(SANTORINI.structure.parts[0].shape.d);
      expect(el.querySelector('svg')?.getAttribute('aria-label')).toBe('Querschnitt durch Santorin von West nach Ost');
      expect(el.querySelector('line')?.getAttribute('y1')).toBe('170');
      // Gezeichnet nach Material: Magma, Wasser, Gesteinsschichten, Lava, Schlot.
      expect([...el.querySelectorAll('svg path[data-part]')].map((p) => p.getAttribute('data-part'))).toEqual([
        'magma',
        'caldera',
        'sea',
        'wall',
        'kameni',
        'conduit',
      ]);
    });

    it('lies on the finished picture, named by the graphic on top', async () => {
      const fixture = await render(CrossSectionView, { volcanoId: 'santorini', data: SANTORINI.structure });
      const img = (fixture.nativeElement as HTMLElement).querySelector('img')!;
      expect(img.getAttribute('src')).toBe('images/volcanoes/santorini/cross-section-1600.webp');
      expect(img.getAttribute('srcset')).toContain('images/volcanoes/santorini/cross-section-800.webp 800w');
      expect(img.getAttribute('loading')).toBe('lazy');
      expect(img.getAttribute('alt')).toBe('');
      expect((fixture.nativeElement as HTMLElement).querySelector('svg')?.getAttribute('role')).toBe('img');
    });

    it('places ice above the rock and below the conduit, selectable like every part', async () => {
      const glacier = {
        id: 'glacier',
        label: { de: 'Gletscher', en: 'Glacier' },
        text: { de: 'Eis über dem Gipfel.', en: 'Ice on the summit.' },
        shape: { d: 'M400 60L560 60L540 90L420 90Z', material: 'ice' as const },
        marker: [480, 75] as const,
      };
      const data = { ...SANTORINI.structure, parts: [...SANTORINI.structure.parts, glacier] };
      const fixture = await render(CrossSectionView, { volcanoId: 'santorini', data });
      const el = fixture.nativeElement as HTMLElement;
      const order = [...el.querySelectorAll('svg path[data-part]')].map((p) => p.getAttribute('data-part'));
      expect(order.indexOf('glacier')).toBeGreaterThan(order.indexOf('wall'));
      expect(order.indexOf('glacier')).toBeLessThan(order.indexOf('conduit'));

      (el.querySelector('button[data-part="glacier"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(el.querySelector('[data-part-text]')?.textContent).toContain('Eis über dem Gipfel.');
    });

    it('selects a part by button and by clicking its area or its number in the picture', async () => {
      const fixture = await render(CrossSectionView, { volcanoId: 'santorini', data: SANTORINI.structure });
      const el = fixture.nativeElement as HTMLElement;
      (el.querySelector('button[data-part="kameni"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(el.querySelector('button[data-part="kameni"]')?.getAttribute('aria-pressed')).toBe('true');
      expect(el.querySelector('button[data-part="magma"]')?.getAttribute('aria-pressed')).toBe('false');
      const kameni = SANTORINI.structure.parts.find((p) => p.id === 'kameni')!;
      expect(el.querySelector('[data-highlight]')?.getAttribute('d')).toBe(kameni.shape.d);
      expect(el.querySelector('[data-part-text]')?.textContent).toContain('Nea Kameni');

      el.querySelector('path[data-part="sea"]')!.dispatchEvent(new MouseEvent('click'));
      await fixture.whenStable();
      expect(el.querySelector('button[data-part="sea"]')?.getAttribute('aria-pressed')).toBe('true');
      expect(el.querySelector('[aria-live="polite"]')?.textContent).toContain('Ring aus Inseln');

      el.querySelector('g[data-number="magma"] text')!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      await fixture.whenStable();
      expect(el.querySelector('button[data-part="magma"]')?.getAttribute('aria-pressed')).toBe('true');
    });
  });

  describe('EruptionTimeline', () => {
    it('lists the eruptions from old to young with era and approximation', async () => {
      const fixture = await render(EruptionTimeline, { timeline: SANTORINI.timeline });
      const when = () =>
        [...(fixture.nativeElement as HTMLElement).querySelectorAll('[data-when]')].map((e) => e.textContent);
      expect(when()[0]).toBe('um 1600 v. Chr.');
      expect(when()[1]).toBe('197 v. Chr.');
      expect(when()).toContain('1570–1573');
      expect(when().at(-1)).toBe('1950');

      english();
      await fixture.whenStable();
      expect(when()[0]).toBe('c. 1600 BCE');
      expect(text(fixture)).toContain('lava dome on Nea Kameni');
    });
  });

  describe('KnowledgeBridge', () => {
    it('explains the term and names the topic with a link to the chapter', async () => {
      const bridge = AGUNG.bridges.find((b) => b.topic.de === 'Vulkanüberwachung');
      const fixture = await render(KnowledgeBridge, { bridge });
      expect(text(fixture)).toContain('Mehr verstehen: Wie man Vulkane überwacht');
      const link = (fixture.nativeElement as HTMLElement).querySelector('a');
      expect(link?.textContent).toBe('Thema: Vulkanüberwachung');
      expect(link?.getAttribute('href')).toBe('/knowledge/hazards#monitoring');
    });

    it('links to the start of the article without a section', async () => {
      english();
      const fixture = await render(KnowledgeBridge, { bridge: { ...SANTORINI.bridges[1], articleSection: undefined } });
      const link = (fixture.nativeElement as HTMLElement).querySelector('a');
      expect(link?.getAttribute('href')).toBe('/knowledge/volcano-types');
      expect(link?.textContent).toBe('Topic: Types of volcanoes');
    });

    it('links to the section that explains the term', async () => {
      const fixture = await render(KnowledgeBridge, { bridge: SANTORINI.bridges[1] });
      expect(text(fixture)).toContain('Mehr verstehen: Was ist eine Caldera?');
      const link = (fixture.nativeElement as HTMLElement).querySelector('a');
      expect(link?.getAttribute('href')).toBe('/knowledge/volcano-types#caldera');
    });
  });

  describe('DetailCards', () => {
    it('renders a titled entry per card, in the fact style when highlighted', async () => {
      const fixture = await render(DetailCards, { cards: SANTORINI.facts, highlight: true });
      const el = fixture.nativeElement as HTMLElement;
      expect([...el.querySelectorAll('h3')].map((h) => h.textContent?.trim())).toEqual([
        'Atlantis?',
        'Weinkörbe',
        'Schwarz, rot und weiß',
      ]);
      expect(el.querySelector('h3')?.className).toContain('text-lava-300');

      english();
      await fixture.whenStable();
      expect(el.querySelector('h3')?.textContent?.trim()).toBe('Atlantis?');
      expect(text(fixture)).toContain('Vine baskets');
    });
  });

  describe('DetailSources', () => {
    const inputs = { sources: SANTORINI.sources, checkedOn: '2026-12-17', headingId: 'sources-title' };

    it('starts collapsed, with heading, number of entries and date last checked visible', async () => {
      const fixture = await render(DetailSources, inputs);
      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelector('details')?.open).toBe(false);
      const summary = el.querySelector('summary')!;
      expect(summary.querySelector('h2')?.id).toBe('sources-title');
      expect(summary.querySelector('h2')?.textContent?.trim()).toBe('Quellen');
      expect(summary.textContent).toContain('9 Einträge · Zuletzt geprüft: 17. Dezember 2026');

      english();
      await fixture.whenStable();
      expect(summary.textContent).toContain('9 entries · Last checked: December 17, 2026');
    });

    it('lists sources with external links and licenses once opened', async () => {
      const fixture = await render(DetailSources, inputs);
      const el = fixture.nativeElement as HTMLElement;
      el.querySelector('summary')!.click();
      await fixture.whenStable();
      expect(el.querySelector('details')?.open).toBe(true);
      const gvp = el.querySelector('a[href*="volcano.si.edu"]')!;
      expect(gvp.getAttribute('target')).toBe('_blank');
      expect(gvp.getAttribute('rel')).toBe('noopener noreferrer');
      expect(gvp.textContent).toContain('öffnet in neuem Tab');
      for (const expected of [
        'Global Volcanism Program, Smithsonian Institution',
        'Lizenz: gemeinfrei in den USA',
        'Natural Earth',
        'Lizenz: ODC-BY 1.0',
        'Eigene Illustration, Inside Earth',
      ]) {
        expect(text(fixture)).toContain(expected);
      }
    });

    it('links the license text when the source names one', async () => {
      const sources = [
        {
          title: { de: 'Kopfbild: X', en: 'Header image: X' },
          publisher: { de: 'Jane Doe', en: 'Jane Doe' },
          url: 'https://commons.wikimedia.org/wiki/File:X.jpg',
          license: { de: 'CC BY-SA 4.0 – zugeschnitten', en: 'CC BY-SA 4.0 – cropped' },
          licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
          role: 'image' as const,
        },
      ];
      const fixture = await render(DetailSources, { ...inputs, sources });
      const link = (fixture.nativeElement as HTMLElement).querySelector('a[href*="creativecommons.org"]')!;
      expect(link.textContent).toContain('CC BY-SA 4.0 – zugeschnitten');
      expect(link.textContent).toContain('öffnet in neuem Tab');
      expect(link.getAttribute('target')).toBe('_blank');
      expect(link.getAttribute('rel')).toBe('noopener noreferrer license');
    });
  });
});

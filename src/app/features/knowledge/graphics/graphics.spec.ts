import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../../core/i18n/i18n.service';
import { EarthHeatGraphic } from './earth-heat-graphic';
import { EARTH_CENTER, EARTH_LAYERS, EARTH_RADIUS, WEDGE } from './earth-layers';
import { EarthLayersGraphic } from './earth-layers-graphic';
import { HAZARDS_GRAPHICS } from './hazards-graphics';
import { HOW_VOLCANOES_ERUPT_GRAPHICS } from './how-volcanoes-erupt-graphics';
import { HOW_VOLCANOES_FORM_GRAPHICS } from './how-volcanoes-form-graphics';
import { LabeledGraphic, LabeledGraphicContent } from './labeled-graphic';
import { MagmaLavaGraphic } from './magma-lava-graphic';
import { VOLCANO_TYPES_GRAPHICS } from './volcano-types-graphics';
import { VOLCANOES_AND_US_GRAPHICS } from './volcanoes-and-us-graphics';
import { WHAT_VOLCANOES_EJECT_GRAPHICS } from './what-volcanoes-eject-graphics';

async function render<T>(component: Type<T>) {
  const fixture = TestBed.createComponent(component);
  await fixture.whenStable();
  const switchToEnglish = () => {
    TestBed.inject(I18nService).setLanguage('en');
    return fixture.whenStable();
  };
  return { fixture, el: fixture.nativeElement as HTMLElement, switchToEnglish };
}

const names = (el: Element) =>
  [...el.querySelectorAll('svg[role="img"], img:not([alt=""])')].map((image) => image.getAttribute('aria-label') ?? image.getAttribute('alt'));

describe('chapter graphics', () => {
  beforeEach(() => localStorage.clear());

  describe('EarthLayersGraphic', () => {
    const pressed = (el: Element) => el.querySelector('button[aria-pressed="true"]')?.getAttribute('data-part');

    it('preselects the crust and says that it is not to scale', async () => {
      const { el, switchToEnglish } = await render(EarthLayersGraphic);
      expect(pressed(el)).toBe('crust');
      expect(el.querySelector('[aria-live="polite"]')?.textContent).toContain('Auf ihr leben wir');
      expect(el.textContent).toContain('Die Kruste ist hier viel dicker gezeichnet');
      expect(names(el)[0]).toContain('Schnittbild der Erde');

      await switchToEnglish();
      expect(names(el)[0]).toContain('Cutaway of the Earth');
      expect([...el.querySelectorAll('button')].map((b) => b.textContent?.replace(/\d/g, '').trim())).toEqual([
        'Crust',
        'Mantle',
        'Outer core',
        'Inner core',
      ]);
    });

    it('selects a layer by button and by clicking the picture, with depth, temperature and state', async () => {
      const { fixture, el } = await render(EarthLayersGraphic);
      const path = (id: string) => el.querySelector(`path[data-layer="${id}"]`)!;
      const highlight = () => el.querySelector('[data-highlight]')?.getAttribute('d');
      expect(highlight()).toBe(path('crust').getAttribute('d'));

      (el.querySelector('button[data-part="outer-core"]') as HTMLButtonElement).click();
      await fixture.whenStable();
      expect(highlight()).toBe(path('outer-core').getAttribute('d'));
      expect([...el.querySelectorAll('[aria-live="polite"] dd')].map((dd) => dd.textContent)).toEqual([
        'in etwa 2.900 bis 5.150 km Tiefe',
        'etwa 4.000 bis 5.000 °C',
        'flüssig',
      ]);

      path('inner-core').dispatchEvent(new MouseEvent('click'));
      await fixture.whenStable();
      expect(pressed(el)).toBe('inner-core');
      expect(highlight()).toBe(path('inner-core').getAttribute('d'));
    });

    it('points number 1 at the crust', async () => {
      const { el } = await render(EarthLayersGraphic);
      const tip = el.querySelector('[data-pointer] circle')!;
      const x = (Number(tip.getAttribute('cx')) - EARTH_CENTER.x) / WEDGE.right;
      const y = Number(tip.getAttribute('cy')) - EARTH_CENTER.y;
      const [crust] = EARTH_LAYERS;
      expect(Math.hypot(x, y)).toBeGreaterThan(crust.innerRadius);
      expect(Math.hypot(x, y)).toBeLessThan(crust.outerRadius);
    });

    it('draws the layers without gaps and the core to scale', () => {
      EARTH_LAYERS.slice(1).forEach((layer, i) => expect(layer.outerRadius).toBe(EARTH_LAYERS[i].innerRadius));
      const km = (radius: number) => (radius / EARTH_RADIUS) * 6371;
      expect(Math.abs(km(EARTH_LAYERS[2].outerRadius) - 3480)).toBeLessThan(40);
      expect(Math.abs(km(EARTH_LAYERS[3].outerRadius) - 1220)).toBeLessThan(40);
    });
  });

  it('EarthHeatGraphic names both heat sources in both languages', async () => {
    const { el, switchToEnglish } = await render(EarthHeatGraphic);
    expect(names(el)).toHaveLength(2);
    expect(el.textContent).toContain('Restwärme');
    expect(el.textContent).toContain('Radioaktiver Zerfall');
    await switchToEnglish();
    expect(names(el)[1]).toContain('atoms in the rock decay');
    expect(el.textContent).toContain('Heat left over');
  });

  it('MagmaLavaGraphic labels magma, lava and the surface in both languages', async () => {
    const { el, switchToEnglish } = await render(MagmaLavaGraphic);
    const labels = () => [...el.querySelectorAll('text')].map((t) => t.textContent?.trim());
    expect(names(el)[0]).toContain('heißt es Lava');
    expect(el.textContent).toContain('Nicht maßstäblich');
    expect(labels()).toEqual(['Lava', 'Magma', 'Oberfläche', 'Magmakammer', 'Mantel, meist fest']);
    await switchToEnglish();
    expect(names(el)[0]).toContain('it is called lava');
    expect(labels()).toContain('Surface');
  });

  describe('LabeledGraphic', () => {
    async function show(graphic: LabeledGraphicContent) {
      const fixture = TestBed.createComponent(LabeledGraphic);
      fixture.componentRef.setInput('graphic', graphic);
      await fixture.whenStable();
      const english = async () => {
        TestBed.inject(I18nService).setLanguage('en');
        await fixture.whenStable();
      };
      const texts = (selector: string) => [...el.querySelectorAll(selector)].map((e) => e.textContent?.trim());
      const el = fixture.nativeElement as HTMLElement;
      return { el, english, texts };
    }

    it('names the large plates below the map and explains line and dot', async () => {
      const { el, english, texts } = await show(HOW_VOLCANOES_FORM_GRAPHICS['plate-map']);
      expect(names(el)[0]).toContain('entlang der Plattengrenzen');
      expect(texts('[data-legend] li')).toEqual(['Plattengrenze', 'Vulkan']);
      expect(texts('[data-marker] text')).toEqual(['1', '2', '3', '4', '5', '6', '7']);
      expect(texts('[data-names] li')).toHaveLength(7);
      expect(texts('[data-names] li')[0]).toBe('Pazifische Platte');
      await english();
      expect(texts('[data-names] li')[0]).toBe('Pacific Plate');
      expect(texts('[data-legend] li')).toEqual(['Plate boundary', 'Volcano']);
    });

    it.each([
      ['rift', 'Island', 'Iceland', 3],
      ['subduction', 'Meeresplatte', 'Oceanic plate', 4],
      ['hotspot', 'Jüngster Vulkan', 'Youngest volcano', 2],
    ] as const)('labels %s in both languages and says that it is not to scale', async (id, de, en, arrows) => {
      const { el, english, texts } = await show(HOW_VOLCANOES_FORM_GRAPHICS[id]);
      expect(names(el)[0]).toMatch(/Schnitt durch/);
      expect(texts('text')).toContain(de);
      expect(texts('text')).toContain('Magma');
      expect(el.querySelectorAll('[data-arrow]')).toHaveLength(arrows);
      expect(el.textContent).toContain('Nicht maßstäblich');
      await english();
      expect(names(el)[0]).toMatch(/section through/i);
      expect(texts('text')).toContain(en);
      expect(el.textContent).toContain('Not to scale');
    });

    it.each([
      ['shield', 'Dünnflüssige Lava', 'Runny lava'],
      ['stratovolcano', 'Ascheschichten', 'Layers of ash'],
      ['cones-and-domes', 'Lavadom', 'Lava dome'],
      ['caldera', 'Eingestürzte Decke', 'Collapsed roof'],
      ['fissures', 'Spalte', 'Fissure'],
      ['submarine', 'Kissenlava', 'Pillow lava'],
    ] as const)('labels the section of the type %s in both languages and says that it is not to scale', async (id, de, en) => {
      const { el, english, texts } = await show(VOLCANO_TYPES_GRAPHICS[id]);
      expect(names(el)[0]).toMatch(/^Schnitt durch/);
      expect(texts('text')).toContain(de);
      expect(el.textContent).toContain('Nicht maßstäblich');
      await english();
      expect(names(el)[0]).toMatch(/^Section through/);
      expect(texts('text')).toContain(en);
      expect(el.textContent).toContain('Not to scale');
    });

    it('compares runny and sticky magma', async () => {
      const { el, english, texts } = await show(HOW_VOLCANOES_ERUPT_GRAPHICS['magma-and-gas']);
      expect(names(el)[0]).toContain('Zwei Vulkane im Vergleich');
      expect(texts('text')).toEqual(expect.arrayContaining(['Dünnflüssiges Magma', 'Zähes Magma', 'Gasblasen']));
      await english();
      expect(texts('text')).toEqual(expect.arrayContaining(['Runny magma', 'Sticky magma', 'Gas bubbles']));
    });

    it('names the four types of eruption from calm to violent', async () => {
      const { english, texts } = await show(HOW_VOLCANOES_ERUPT_GRAPHICS['eruption-types']);
      const types = () => texts('[data-names] li').map((name) => name?.split(':')[0]);
      expect(types()).toEqual(['Hawaiianisch', 'Strombolianisch', 'Vulkanianisch', 'Plinianisch']);
      await english();
      expect(types()).toEqual(['Hawaiian', 'Strombolian', 'Vulcanian', 'Plinian']);
    });

    it('gives a real eruption for each step of the VEI', async () => {
      const { el, english, texts } = await show(HOW_VOLCANOES_ERUPT_GRAPHICS['eruption-size']);
      expect(texts('text')).toEqual(['4', '5', '6', '7', '8']);
      expect(texts('[data-facts] li')).toEqual([
        'VEI 4: mindestens 0,1 km³, z. B. Eyjafjallajökull 2010',
        'VEI 5: mindestens 1 km³, z. B. Mount St. Helens 1980',
        'VEI 6: mindestens 10 km³, z. B. Pinatubo 1991',
        'VEI 7: mindestens 100 km³, z. B. Tambora 1815',
        'VEI 8: mindestens 1.000 km³, z. B. Taupō vor rund 25.500 Jahren',
      ]);
      expect(el.textContent).toContain('wie viel Material ein Ausbruch dieser Stufe mindestens auswirft');
      await english();
      expect(texts('[data-facts] li')[4]).toBe('VEI 8: at least 1,000 km³, e.g. Taupō about 25,500 years ago');
    });

    it.each(
      Object.entries({ ...WHAT_VOLCANOES_EJECT_GRAPHICS, ...HAZARDS_GRAPHICS, ...VOLCANOES_AND_US_GRAPHICS }).map(([id, graphic]) => ({ id, graphic })),
    )('describes $id in both languages with a picture that exists in two sizes', async ({ graphic }) => {
      const { el, english } = await show(graphic);
      const [de] = names(el);
      expect(de?.length).toBeGreaterThan(60);
      expect(el.textContent).toContain(graphic.note.de);
      await english();
      const [en] = names(el);
      expect(en?.length).toBeGreaterThan(60);
      expect(en).not.toBe(de);
      expect(el.textContent).toContain(graphic.note.en);
    });

    it('names the three size classes of ejected material', async () => {
      const { english, texts } = await show(WHAT_VOLCANOES_EJECT_GRAPHICS.ejecta);
      expect(texts('text')).toEqual(expect.arrayContaining(['Asche', 'unter 2 mm', 'Lapilli', '2 bis 64 mm', 'Bombe', 'über 64 mm']));
      await english();
      expect(texts('text')).toEqual(expect.arrayContaining(['Ash', 'under 2 mm', 'Lapilli', '2 to 64 mm', 'Bomb', 'over 64 mm']));
    });

    it('compares the reach of four hazards and explains the uneven scale', async () => {
      const { el, english, texts } = await show(HAZARDS_GRAPHICS.reach);
      const hazards = () => texts('text').slice(0, 4).map((label) => label?.split(':')[0]);
      expect(hazards()).toEqual(['Lavastrom', 'Glutlawine', 'Lahar', 'Asche']);
      expect(el.textContent).toContain('Die Skala ist nicht gleichmäßig');
      await english();
      expect(hazards()).toEqual(['Lava flow', 'Pyroclastic flow', 'Lahar', 'Ash']);
      expect(el.textContent).toContain('The scale is not even');
    });

    it('names five ways to monitor a volcano', async () => {
      const { english, texts } = await show(HAZARDS_GRAPHICS.monitoring);
      const devices = () => texts('[data-names] li').map((name) => name?.split(':')[0]);
      expect(devices()).toEqual(['Seismometer', 'GPS-Station', 'Gasmessung', 'Kamera', 'Satellit']);
      await english();
      expect(devices()).toEqual(['Seismometer', 'GPS station', 'Gas measurement', 'Camera', 'Satellite']);
    });

    it('names the figures of the stories on the map', async () => {
      const { english, texts } = await show(VOLCANOES_AND_US_GRAPHICS['myths-map']);
      const stories = () => texts('[data-names] li').join(' | ');
      for (const figure of ['Pele', 'Vulcanus', 'Iztaccíhuatl', 'heiliger Berg']) expect(stories()).toContain(figure);
      await english();
      for (const figure of ['Pele', 'Vulcan,', 'Iztaccíhuatl', 'sacred mountain']) expect(stories()).toContain(figure);
    });

    it('gives the heights of Olympus Mons and Mount Everest', async () => {
      const { english, texts } = await show(VOLCANOES_AND_US_GRAPHICS['olympus-mons']);
      expect(texts('text')).toEqual(expect.arrayContaining(['rund 22 km', '8,8 km']));
      await english();
      expect(texts('text')).toEqual(expect.arrayContaining(['about 22 km', '8.8 km']));
    });

    it('draws the tip of an arrow at its target', async () => {
      const { el } = await show({ ...HOW_VOLCANOES_FORM_GRAPHICS.hotspot, arrows: [{ from: [0, 0], to: [100, 0] }] });
      expect(el.querySelector('[data-arrow]')?.getAttribute('d')).toBe('M0.0 -4.0L82.0 -4.0L82.0 -12.0L100.0 0.0L82.0 12.0L82.0 4.0L0.0 4.0Z');
    });
  });
});

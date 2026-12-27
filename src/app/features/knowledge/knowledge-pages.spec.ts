import { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { I18nTitleStrategy } from '../../core/i18n-title-strategy';
import { I18nService } from '../../core/i18n/i18n.service';
import { PageNameService } from '../../core/page-name.service';
import { ChapterThumb } from './chapter-thumb';
import { GLOSSARY } from '../../core/glossary/glossary';
import { GLOSSARY_ENTRY, KNOWLEDGE_CHAPTERS } from './chapters';
import { KnowledgeChapterPage } from './knowledge-chapter-page';
import { KnowledgeOverviewPage } from './knowledge-overview-page';

async function render<T>(component: Type<T>, inputs: Record<string, unknown> = {}) {
  const fixture = TestBed.createComponent(component);
  for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
  await fixture.whenStable();
  await fixture.whenStable();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

const ENTRIES = [...KNOWLEDGE_CHAPTERS, GLOSSARY_ENTRY];

const texts = (el: Element, selector: string) =>
  [...el.querySelectorAll(selector)].map((e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim());

beforeEach(() => {
  localStorage.clear();
  TestBed.configureTestingModule({
    providers: [provideRouter(routes, withComponentInputBinding()), { provide: TitleStrategy, useClass: I18nTitleStrategy }],
  });
});

afterEach(() => vi.restoreAllMocks());

describe('KnowledgeOverviewPage', () => {
  it('links all entries with number, picture and length', async () => {
    const { fixture, el } = await render(KnowledgeOverviewPage);
    expect(texts(el, 'h1')).toEqual(['Vulkanwissen']);
    const entries = [...el.querySelectorAll('li')];
    expect(entries).toHaveLength(8);
    expect(entries.map((li) => li.querySelector('span')?.textContent)).toEqual(['1', '2', '3', '4', '5', '6', '7', '8']);
    expect(entries.map((li) => li.querySelector('img')?.getAttribute('src'))).toEqual(
      ENTRIES.map((c) => expect.stringContaining(`images/knowledge/thumbs/${c.id}.webp`)),
    );

    expect(entries.map((li) => li.querySelector('a')?.getAttribute('href'))).toEqual(ENTRIES.map((c) => `/knowledge/${c.id}`));
    expect(entries[0].textContent).toContain('Lesezeit: etwa 4 Minuten');
    for (const entry of entries.slice(1, 7)) expect(entry.textContent).toContain('Lesezeit: etwa 5 Minuten');
    expect(entries[7].textContent).toContain(`${GLOSSARY.length} Begriffe`);
    expect(entries[7].textContent).not.toContain('Lesezeit');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(texts(el, 'h1')).toEqual(['Volcano knowledge']);
    expect(entries[0].textContent).toContain('Reading time: about 4 minutes');
    expect(entries[2].textContent).toContain('Types of volcanoes');
    expect(entries[7].textContent).toContain(`${GLOSSARY.length} terms`);
  });
});

describe('ChapterThumb', () => {
  it('shows a different, decorative picture for every entry', async () => {
    const pictures = new Set<string | null>();
    for (const { id } of ENTRIES) {
      const { el } = await render(ChapterThumb, { chapter: id });
      const image = el.querySelector('img')!;
      expect(image.getAttribute('alt')).toBe('');
      pictures.add(image.getAttribute('src'));
    }
    expect(pictures.size).toBe(ENTRIES.length);
  });
});

describe('KnowledgeChapterPage', () => {
  const open = () => render(KnowledgeChapterPage, { chapter: 'inside-the-earth' });

  it('shows the fixed structure in order with exactly one h1', async () => {
    const { fixture, el } = await open();
    expect(texts(el, 'h1')).toEqual(['Die Erde von innen']);
    expect(texts(el, 'h2')).toEqual([
      'Das Wichtigste',
      'Der Schalenbau der Erde',
      'Woher kommt die Hitze?',
      'Was ist Magma, was ist Lava?',
      'Beispiele auf der Karte',
      'Quellen',
    ]);
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/knowledge');
    expect(el.querySelector('img')?.getAttribute('alt')).toContain('glühende Lava');
    expect(el.querySelector('figcaption')?.textContent).toContain('USGS');
    expect(el.textContent).toContain('Lesezeit: etwa 4 Minuten');
    for (const graphic of ['layers', 'heat', 'magma-lava']) {
      expect(el.querySelector(`app-${graphic === 'magma-lava' ? graphic : 'earth-' + graphic}-graphic :is(svg[role="img"], img)`)).not.toBeNull();
    }

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(texts(el, 'h1')).toEqual(['Inside the Earth']);
    expect(texts(el, 'h2')).toEqual([
      'Key points',
      'The layers of the Earth',
      'Where does the heat come from?',
      'What is magma, what is lava?',
      'Examples on the map',
      'Sources',
    ]);
  });

  it('keeps the deeper explanations collapsed and names their section', async () => {
    const { el } = await open();
    const details = [...el.querySelectorAll<HTMLDetailsElement>('details[data-curious]')];
    expect(details.map((d) => d.open)).toEqual([false, false, false]);
    expect(texts(el, 'details[data-curious] summary')[1]).toBe('Für Neugierige: genauer (Woher kommt die Hitze?)');
    // Der Irrtum „flüssiger Mantel“ wird außerhalb der Vertiefung richtiggestellt.
    const section = el.querySelector('#magma-and-lava')!;
    section.querySelector('details')!.remove();
    expect(section.textContent).toContain('überwiegend aus festem Gestein');
  });

  it('links the example volcanoes to their detail pages', async () => {
    const { el } = await open();
    expect([...el.querySelectorAll('a[href^="/volcano/"]')].map((a) => a.getAttribute('href'))).toEqual([
      '/volcano/chimborazo',
      '/volcano/kilauea',
      '/volcano/erta-ale',
    ]);
  });

  it('shows chapter 2 with its sections, one graphic each', async () => {
    const { fixture, el } = await render(KnowledgeChapterPage, { chapter: 'how-volcanoes-form' });
    expect(texts(el, 'h1')).toEqual(['Wie entsteht ein Vulkan?']);
    expect(texts(el, 'h2')).toEqual([
      'Das Wichtigste',
      'Das Puzzle der Erdoberfläche',
      'Wo Platten auseinanderdriften',
      'Wo eine Platte abtaucht',
      'Über einem Hotspot',
      'Beispiele auf der Karte',
      'Quellen',
    ]);
    expect([...el.querySelectorAll('app-labeled-graphic img')].map((img) => img.getAttribute('src'))).toEqual(
      ['plate-map', 'rift', 'subduction-section', 'hotspot'].map((name) => expect.stringContaining(`how-volcanoes-form/${name}-`)),
    );
    // Der Irrtum „schwimmende Platten“ wird außerhalb der Vertiefung richtiggestellt.
    const section = el.querySelector('#plate-tectonics')!;
    section.querySelector('details')!.remove();
    expect(section.textContent).toContain('überwiegend fest');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(texts(el, 'h1')).toEqual(['How does a volcano form?']);
    expect(texts(el, 'h2').slice(1, 5)).toEqual([
      'The puzzle of the Earth’s surface',
      'Where plates drift apart',
      'Where one plate sinks',
      'Above a hotspot',
    ]);
  });

  /** Text eines Abschnitts ohne seine Vertiefung. */
  function basicText(el: Element, id: string): string {
    const section = el.querySelector(`#${id}`)!.cloneNode(true) as Element;
    section.querySelector('details')!.remove();
    return section.textContent ?? '';
  }

  it('shows chapter 3 with a section and a graphic for each type', async () => {
    const { fixture, el } = await render(KnowledgeChapterPage, { chapter: 'volcano-types' });
    expect(texts(el, 'h1')).toEqual(['Vulkantypen']);
    expect(texts(el, 'h2')).toEqual([
      'Das Wichtigste',
      'Schildvulkan: flach und breit',
      'Schichtvulkan: hoch und steil',
      'Schlackenkegel und Lavadom: klein, aber eigen',
      'Caldera und Supervulkan: der eingestürzte Riese',
      'Spaltenvulkan: Vulkan ohne Berg',
      'Unterwasservulkan: verborgen im Meer',
      'Beispiele auf der Karte',
      'Quellen',
    ]);
    expect([...el.querySelectorAll('app-labeled-graphic img')].map((img) => img.getAttribute('src'))).toEqual(
      ['shield', 'stratovolcano', 'cones-and-domes', 'caldera', 'fissures', 'submarine'].map((name) => expect.stringContaining(`volcano-types/${name}-`)),
    );
    expect(texts(el, 'ul li')).toContain('Viele Vulkane sind Mischformen und passen nicht genau zu einem Typ.');
    expect(basicText(el, 'caldera')).toContain('kein eigener Bautyp');
    expect(basicText(el, 'caldera')).toContain('sehr selten');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(texts(el, 'h1')).toEqual(['Types of volcanoes']);
    expect(texts(el, 'h2').slice(1, 7)).toEqual([
      'Shield volcano: flat and wide',
      'Stratovolcano: tall and steep',
      'Cinder cone and lava dome: small but distinctive',
      'Caldera and supervolcano: the collapsed giant',
      'Fissure volcano: a volcano without a mountain',
      'Submarine volcano: hidden in the sea',
    ]);
  });

  it('shows chapter 4 with its sections, one graphic each', async () => {
    const { fixture, el } = await render(KnowledgeChapterPage, { chapter: 'how-volcanoes-erupt' });
    expect(texts(el, 'h1')).toEqual(['Wie ein Vulkan ausbricht']);
    expect(texts(el, 'h2')).toEqual([
      'Das Wichtigste',
      'Warum es fließt oder knallt',
      'Ausbruchsarten',
      'Wie stark ist ein Ausbruch?',
      'Beispiele auf der Karte',
      'Quellen',
    ]);
    expect([...el.querySelectorAll('app-labeled-graphic img')].map((img) => img.getAttribute('src'))).toEqual(
      ['magma-and-gas', 'eruption-types', 'eruption-size'].map((name) => expect.stringContaining(`how-volcanoes-erupt/${name}-`)),
    );
    expect(basicText(el, 'eruption-size')).toContain('nicht, wie gefährlich ein Ausbruch ist');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(texts(el, 'h1')).toEqual(['How a volcano erupts']);
    expect(texts(el, 'h2').slice(1, 4)).toEqual(['Why it flows or explodes', 'Types of eruptions', 'How big is an eruption?']);
  });

  it.each([
    [
      'what-volcanoes-eject',
      ['ejecta', 'gases', 'pyroclastic-flow', 'lahar'],
    ],
    ['hazards', ['reach', 'monitoring', 'forecasting', 'safety']],
    ['volcanoes-and-us', ['soils', 'geothermal', 'climate', 'myths-map', 'olympus-mons']],
  ])('shows chapter %s with key points, its sections with one graphic each, examples and sources', async (id, graphics) => {
    const { fixture, el } = await render(KnowledgeChapterPage, { chapter: id });
    const chapter = KNOWLEDGE_CHAPTERS.find((c) => c.id === id)!;
    const { sections } = await chapter.article.load();
    expect(sections).toHaveLength(graphics.length);
    for (const [language, first, examples, sources] of [
      ['de', 'Das Wichtigste', 'Beispiele auf der Karte', 'Quellen'],
      ['en', 'Key points', 'Examples on the map', 'Sources'],
    ] as const) {
      TestBed.inject(I18nService).setLanguage(language);
      await fixture.whenStable();
      expect(texts(el, 'h1')).toEqual([chapter.title[language]]);
      expect(texts(el, 'h2')).toEqual([first, ...sections.map((s) => s.heading[language]), examples, sources]);
    }
    expect([...el.querySelectorAll('app-labeled-graphic img')].map((img) => img.getAttribute('src'))).toEqual(
      graphics.map((name) => expect.stringContaining(`${id}/${name}-`)),
    );
  });

  it('leads from each type to the map with the volcanoes of that type', async () => {
    const { fixture, el } = await render(KnowledgeChapterPage, { chapter: 'volcano-types' });
    const links = () => [...el.querySelectorAll('a[href^="/map"]')];
    expect(links().map((a) => [a.closest('section')?.id, a.getAttribute('href'), a.textContent])).toEqual([
      ['shield', '/map?type=shield', 'Zeig mir alle Schildvulkane'],
      ['stratovolcano', '/map?type=stratovolcano', 'Zeig mir alle Schichtvulkane'],
      ['cones-and-domes', '/map?type=lava-dome', 'Zeig mir alle Lavadome'],
      ['caldera', '/map?type=caldera', 'Zeig mir alle Calderen'],
      ['fissures', '/map?type=volcanic-field', 'Zeig mir alle Vulkanfelder, Kegel und Spalten'],
      ['submarine', '/map?type=submarine', 'Zeig mir alle Unterseevulkane'],
    ]);
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(links()[0].textContent).toBe('Show me all shield volcanoes');
    expect(links()[4].textContent).toBe('Show me all volcanic fields, cones and fissures');
  });

  it('marks terms in key points, texts and deeper explanations, but not in headings, links and graphics', async () => {
    const { el } = await render(KnowledgeChapterPage, { chapter: 'volcano-types' });
    await vi.waitFor(() => expect(el.querySelector('app-glossary-term')).not.toBeNull());
    for (const place of ['#key-points-title ~ *', 'section p', 'details[data-curious]']) {
      expect(el.querySelector(`:is(${place}) app-glossary-term`), place).not.toBeNull();
    }
    expect(el.querySelector(':is(h1, h2, h3, a, figure, summary, app-labeled-graphic) app-glossary-term')).toBeNull();
    // Der Abschnitt erklärt den Schildvulkan selbst.
    expect(el.querySelector('#shield [data-term="shield-volcano"]')).toBeNull();
  });

  it('sets the chapter title as page name and clears it when the page closes', async () => {
    const pageName = TestBed.inject(PageNameService);
    const { fixture } = await open();
    expect(pageName.name()).toEqual({ de: 'Die Erde von innen', en: 'Inside the Earth' });
    fixture.destroy();
    expect(pageName.name()).toBeUndefined();
  });

  it('explains when the content cannot be loaded and offers the way to the overview', async () => {
    vi.spyOn(KNOWLEDGE_CHAPTERS[0].article, 'load').mockRejectedValue(new Error('offline'));
    const { el } = await open();
    expect(texts(el, 'h1')).toEqual(['Die Erde von innen']);
    expect(el.querySelector('[role="alert"]')?.textContent).toContain('kann im Moment nicht geladen werden');
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/knowledge');
    expect(texts(el, 'h2')).toEqual([]);
  });

  it('shows nothing for an unknown chapter', async () => {
    const { el } = await render(KnowledgeChapterPage, { chapter: 'gibt-es-nicht' });
    expect(el.textContent?.trim()).toBe('');
    expect(TestBed.inject(PageNameService).name()).toBeUndefined();
  });
});

describe('section addresses', () => {
  const scrolled: string[] = [];

  beforeEach(() => {
    scrolled.length = 0;
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this.id);
    };
  });
  afterEach(() => Reflect.deleteProperty(Element.prototype, 'scrollIntoView'));

  async function open(url: string) {
    const harness = await RouterTestingHarness.create(url);
    document.body.append(harness.fixture.nativeElement);
    await harness.fixture.whenStable();
    await harness.fixture.whenStable();
    return harness;
  }

  it('starts at the section and moves the focus to its heading', async () => {
    const harness = await open('/knowledge/inside-the-earth#heat');
    expect(scrolled).toEqual(['heat-title']);
    expect(document.activeElement?.id).toBe('heat-title');

    await harness.navigateByUrl('/knowledge/inside-the-earth#layers');
    await harness.fixture.whenStable();
    expect(scrolled).toEqual(['heat-title', 'layers-title']);
    expect(document.activeElement?.id).toBe('layers-title');
  });

  it('starts at the top without a section or with an unknown one', async () => {
    const harness = await open('/knowledge/inside-the-earth#gibt-es-nicht');
    await harness.navigateByUrl('/knowledge/inside-the-earth');
    await harness.fixture.whenStable();
    expect(scrolled).toEqual([]);
  });
});

describe('knowledge routes', () => {
  it.each([
    ['/knowledge', 'Vulkanwissen', 'Vulkanwissen'],
    ['/knowledge/inside-the-earth', 'Die Erde von innen', 'Die Erde von innen'],
    ['/knowledge/how-volcanoes-form', 'Wie entsteht ein Vulkan?', 'Wie entsteht ein Vulkan?'],
    ['/knowledge/what-volcanoes-eject', 'Was ein Vulkan ausstößt', 'Was ein Vulkan ausstößt'],
    ['/knowledge/hazards', 'Gefahren & Schutz', 'Gefahren & Schutz'],
    ['/knowledge/volcanoes-and-us', 'Vulkane und wir', 'Vulkane und wir'],
    ['/knowledge/glossary', 'Glossar', 'Glossar'],
    ['/knowledge/gibt-es-nicht', 'Seite nicht gefunden', 'Seite nicht gefunden'],
  ])('shows %s with heading and browser title', async (url, heading, title) => {
    const harness = await RouterTestingHarness.create(url);
    await harness.fixture.whenStable();
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe(heading);
    expect(TestBed.inject(Title).getTitle()).toBe(`${title} · Inside Earth`);
  });
});

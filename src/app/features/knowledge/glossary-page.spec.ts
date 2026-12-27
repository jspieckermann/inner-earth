import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from '../../app.routes';
import { GLOSSARY } from '../../core/glossary/glossary';
import { I18nService } from '../../core/i18n/i18n.service';
import { PageNameService } from '../../core/page-name.service';

describe('GlossaryPage', () => {
  const scrolled: string[] = [];

  beforeEach(() => {
    localStorage.clear();
    scrolled.length = 0;
    Element.prototype.scrollIntoView = function (this: Element) {
      scrolled.push(this.id);
    };
    TestBed.configureTestingModule({ providers: [provideRouter(routes, withComponentInputBinding())] });
  });
  afterEach(() => Reflect.deleteProperty(Element.prototype, 'scrollIntoView'));

  async function open(url = '/knowledge/glossary') {
    const harness = await RouterTestingHarness.create();
    document.body.append(harness.fixture.nativeElement);
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    const el = harness.routeNativeElement!;
    const texts = (selector: string) => [...el.querySelectorAll(selector)].map((e) => e.textContent?.trim() ?? '');
    return { harness, el, texts };
  }

  it('lists all terms from A to Z in the chosen language, grouped by letter', async () => {
    const { harness, el, texts } = await open();
    expect(texts('h1')).toEqual(['Glossar']);
    expect(TestBed.inject(PageNameService).name()).toEqual({ de: 'Glossar', en: 'Glossary' });
    for (const language of ['de', 'en'] as const) {
      TestBed.inject(I18nService).setLanguage(language);
      await harness.fixture.whenStable();
      const names = texts('dt');
      expect(names).toHaveLength(GLOSSARY.length);
      expect(names).toEqual([...names].sort(new Intl.Collator(language).compare));
      const letters = texts('nav a');
      expect(letters).toEqual([...new Set(names.map((name) => name.charAt(0)))]);
      expect(texts('h2')).toEqual([...letters, language === 'de' ? 'Quellen' : 'Sources']);
    }
    expect(texts('h1')).toEqual(['Glossary']);
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/knowledge');
  });

  it('gives a sentence for each term and links to the section that explains it', async () => {
    const { el } = await open();
    for (const { id, name, text, article } of GLOSSARY) {
      const item = el.querySelector(`#${id}`)!.parentElement!;
      expect(item.textContent).toContain(text.de);
      const link = item.querySelector('a');
      expect(link?.getAttribute('href'), id).toBe(article && `/knowledge/${article.chapter}#${article.section}`);
      if (article) expect(link?.textContent).toContain(`(${name.de})`);
    }
    expect(el.querySelector('#lahar')!.parentElement!.querySelector('a')?.textContent).toBe('Kapitel: Was ein Vulkan ausstößt (Lahar)');
  });

  it('jumps to a letter and moves the focus there, also when it is chosen again', async () => {
    const { harness, el } = await open();
    const letter = [...el.querySelectorAll<HTMLAnchorElement>('nav a')].find((a) => a.textContent?.trim() === 'L')!;
    expect(letter.getAttribute('href')).toBe('/knowledge/glossary#letter-L');
    for (let i = 0; i < 2; i++) {
      scrolled.length = 0;
      letter.focus();
      letter.click();
      await harness.fixture.whenStable();
      expect(scrolled).toContain('letter-L');
      expect(document.activeElement?.id).toBe('letter-L');
    }
  });

  it('starts at the term in the address, ignoring unknown ones', async () => {
    const { harness } = await open('/knowledge/glossary#lahar');
    await harness.fixture.whenStable();
    expect(scrolled).toEqual(['lahar']);
    expect(document.activeElement?.id).toBe('lahar');
    await harness.navigateByUrl('/knowledge/glossary#gibt-es-nicht');
    await harness.fixture.whenStable();
    expect(scrolled).toEqual(['lahar']);
  });
});

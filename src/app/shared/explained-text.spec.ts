import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GLOSSARY } from '../core/glossary/glossary';
import type { GlossaryEntry } from '../core/glossary/glossary-entry';
import { GLOSSARY_LOADER } from '../core/glossary/glossary.service';
import { I18nService } from '../core/i18n/i18n.service';
import { ExplainedText } from './explained-text';

const TEXT = [
  { de: 'Aus Magma wird Lava.', en: 'Magma turns into lava.' },
  { de: 'Lava ist heiß.', en: 'Lava is hot.' },
];

describe('ExplainedText', () => {
  let load: () => Promise<readonly GlossaryEntry[]>;

  beforeEach(() => {
    localStorage.clear();
    load = () => Promise.resolve(GLOSSARY);
    TestBed.configureTestingModule({ providers: [provideRouter([]), { provide: GLOSSARY_LOADER, useValue: () => load() }] });
  });

  async function render(inputs: Record<string, unknown>) {
    const fixture = TestBed.createComponent(ExplainedText);
    for (const [name, value] of Object.entries(inputs)) fixture.componentRef.setInput(name, value);
    await fixture.whenStable();
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    return { fixture, el, terms: () => [...el.querySelectorAll('[data-term]')].map((term) => term.textContent) };
  }

  it('shows paragraphs with their terms, each only once, in the chosen language', async () => {
    const { fixture, el, terms } = await render({ text: TEXT });
    expect([...el.querySelectorAll('p')].map((p) => p.textContent)).toEqual(TEXT.map((t) => t.de));
    expect(terms()).toEqual(['Magma', 'Lava']);
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect([...el.querySelectorAll('p')].map((p) => p.textContent)).toEqual(TEXT.map((t) => t.en));
    expect(terms()).toEqual(['Magma', 'lava']);
  });

  it('shows a list or only the text, which may already be translated', async () => {
    const list = await render({ text: TEXT, format: 'list' });
    expect([...list.el.querySelectorAll('ul > li')].map((li) => li.textContent)).toEqual(TEXT.map((t) => t.de));
    const inline = await render({ text: ['Glühende Lava, sonst nichts.'], format: 'inline' });
    expect(inline.el.querySelector('p, ul')).toBeNull();
    expect(inline.el.textContent).toBe('Glühende Lava, sonst nichts.');
    expect(inline.terms()).toEqual(['Lava']);
  });

  it('leaves out terms that the section explains', async () => {
    const { terms } = await render({ text: TEXT, within: { chapter: 'inside-the-earth', section: 'magma-and-lava' } });
    expect(terms()).toEqual([]);
  });

  it('shows the text at once and keeps it without terms when the glossary cannot be loaded', async () => {
    let fail: () => void = () => undefined;
    load = () => new Promise((_, reject) => (fail = () => reject(new Error('offline'))));
    const { fixture, el, terms } = await render({ text: TEXT });
    const shown = () => [...el.querySelectorAll('p')].map((p) => p.textContent);
    expect(shown()).toEqual(TEXT.map((t) => t.de));
    fail();
    await fixture.whenStable();
    expect(shown()).toEqual(TEXT.map((t) => t.de));
    expect(terms()).toEqual([]);
  });
});

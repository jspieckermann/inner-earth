import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { GLOSSARY } from '../core/glossary/glossary';
import { I18nService } from '../core/i18n/i18n.service';
import { GlossaryTerm } from './glossary-term';

const LAHAR = GLOSSARY.find((entry) => entry.id === 'lahar')!;
const ANDESITE = GLOSSARY.find((entry) => entry.id === 'andesite')!;

describe('GlossaryTerm', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', children: [] }])] });
  });

  async function render(entry = LAHAR, text = 'Lahare') {
    const fixture = TestBed.createComponent(GlossaryTerm);
    fixture.componentRef.setInput('entry', entry);
    fixture.componentRef.setInput('text', text);
    document.body.append(fixture.nativeElement);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const button = el.querySelector('button')!;
    const card = el.querySelector<HTMLElement>('[role="dialog"]')!;
    // jsdom kennt keine Popover: Das Umschalten des Browsers wird hier nachgestellt.
    const toggle = async (newState: 'open' | 'closed') => {
      card.dispatchEvent(Object.assign(new Event('beforetoggle'), { newState }));
      await fixture.whenStable();
    };
    const hide = vi.fn(() => toggle('closed'));
    card.hidePopover = hide;
    return { fixture, el, button, card, toggle, hide };
  }

  it('is a button that keeps the word of the text and opens its own card', async () => {
    const { el, button, card } = await render();
    expect(el.textContent).toBe('Lahare');
    expect(button.getAttribute('popovertarget')).toBe(card.id);
    expect(card.getAttribute('popover')).toBe('auto');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect((await render()).card.id).not.toBe(card.id);
  });

  it('shows term, sentence and a link to the chapter while open', async () => {
    const { fixture, button, card, toggle } = await render();
    await toggle('open');
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(card.getAttribute('aria-label')).toBe('Lahar');
    expect(card.textContent).toContain(LAHAR.text.de);
    const link = card.querySelector('a')!;
    expect(link.textContent).toBe('Mehr dazu: Lahar');
    expect(link.getAttribute('href')).toBe('/knowledge/what-volcanoes-eject#lahars');
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(card.textContent).toContain(LAHAR.text.en);
    expect(link.textContent).toBe('Read more: Lahar');
    await toggle('closed');
    expect(button.getAttribute('aria-expanded')).toBe('false');
    expect(card.textContent).toBe('');
  });

  it('has no link when no chapter explains the term', async () => {
    const { card, toggle } = await render(ANDESITE, 'Andesit');
    await toggle('open');
    expect(card.textContent).toContain(ANDESITE.text.de);
    expect(card.querySelector('a')).toBeNull();
  });

  it('closes with Escape before anything else hears it and returns the focus to the term', async () => {
    const { button, toggle, hide } = await render();
    const outside = vi.fn();
    document.addEventListener('keydown', outside);
    await toggle('open');
    const press = (key: string) => button.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
    press('a');
    expect(hide).not.toHaveBeenCalled();
    press('Escape');
    expect(hide).toHaveBeenCalledTimes(1);
    expect(outside).toHaveBeenCalledTimes(1);
    expect(document.activeElement).toBe(button);
    press('Escape');
    expect(outside).toHaveBeenCalledTimes(2);
    document.removeEventListener('keydown', outside);
  });

  it('closes when the page scrolls or changes its size, but not when the card itself scrolls', async () => {
    const { card, toggle, hide } = await render();
    await toggle('open');
    card.dispatchEvent(new Event('scroll'));
    expect(hide).not.toHaveBeenCalled();
    document.dispatchEvent(new Event('scroll'));
    expect(hide).toHaveBeenCalledTimes(1);
    await toggle('open');
    window.dispatchEvent(new Event('resize'));
    expect(hide).toHaveBeenCalledTimes(2);
  });

  it('closes when its link is followed and stops listening when the page goes', async () => {
    const { fixture, card, toggle, hide } = await render();
    await toggle('open');
    card.querySelector('a')!.click();
    expect(hide).toHaveBeenCalledTimes(1);
    await toggle('open');
    fixture.destroy();
    document.dispatchEvent(new Event('scroll'));
    expect(hide).toHaveBeenCalledTimes(1);
  });

  it.each([
    { name: 'below the term', term: { left: 100, top: 100 }, expected: { left: '100px', top: '126px' } },
    { name: 'above it at the bottom of the screen', term: { left: 100, top: 560 }, expected: { left: '100px', top: '454px' } },
    { name: 'inside the right edge', term: { left: 360, top: 100 }, expected: { left: '163px', top: '126px' } },
  ])('stands $name', async ({ term, expected }) => {
    const { button, card, toggle } = await render();
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(375);
    vi.spyOn(document.documentElement, 'clientHeight', 'get').mockReturnValue(600);
    vi.spyOn(button, 'getBoundingClientRect').mockReturnValue(new DOMRect(term.left, term.top, 50, 20));
    vi.spyOn(card, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 200, 100));
    await toggle('open');
    expect({ left: card.style.left, top: card.style.top }).toEqual(expected);
    expect(card.style.visibility).toBe('visible');
    vi.restoreAllMocks();
  });
});

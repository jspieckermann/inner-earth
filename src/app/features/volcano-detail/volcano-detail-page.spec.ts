import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../../core/i18n/i18n.service';
import { PageNameService } from '../../core/page-name.service';
import { DETAIL_CONTENT } from './content';
import { VolcanoDetailPage } from './volcano-detail-page';

async function open(id: string) {
  const fixture = TestBed.createComponent(VolcanoDetailPage);
  fixture.componentRef.setInput('id', id);
  await fixture.whenStable();
  await fixture.whenStable();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

describe('VolcanoDetailPage', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('shows the finished Santorini page with all sections in order and exactly one h1', async () => {
    const { el } = await open('santorini');
    expect(el.querySelectorAll('h1')).toHaveLength(1);
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Santorin');
    expect([...el.querySelectorAll('section h2')].map((h) => h.textContent?.trim())).toEqual([
      'Steckbrief',
      'Das Wichtigste in 30 Sekunden',
      'Entstehung',
      'Aufbau',
      'Ausbruchsgeschichte',
      'Berühmter Ausbruch',
      'Vulkan & Mensch',
      'Heute',
      'Besuchen',
      'Wusstest du?',
      'Quellen',
    ]);
    expect(el.querySelector('nav')).toBeNull();
    expect(el.querySelectorAll('section#essentials li')).toHaveLength(5);
    expect(el.querySelectorAll('section#facts li')).toHaveLength(3);
    expect(el.querySelector('section#formation app-knowledge-bridge')?.textContent).toContain('Subduktion');
    expect(el.querySelector('section#structure app-knowledge-bridge')?.textContent).toContain('Caldera');
    expect(el.querySelector('section#famous')?.textContent).toContain('Die minoische Eruption');
  });

  it('marks terms in texts, facts and bridges, but not in headings, links and graphics', async () => {
    const { el } = await open('fuego');
    await vi.waitFor(() => expect(el.querySelector('app-glossary-term')).not.toBeNull());
    for (const place of ['#essentials li', '#formation p', '#famous p', 'app-knowledge-bridge', 'app-detail-cards']) {
      expect(el.querySelector(`${place} app-glossary-term`), place).not.toBeNull();
    }
    expect(el.querySelector(':is(h1, h2, h3, a, figure, svg, dl) app-glossary-term')).toBeNull();
  });

  it('offers the way back to the world map at the top', async () => {
    const { el } = await open('santorini');
    expect([...el.querySelectorAll('a[href="/map"]')].map((a) => a.textContent?.trim())).toEqual(['Zurück zur Weltkarte']);
    expect(el.querySelector('section#sources details')?.hasAttribute('open')).toBe(false);
  });

  it('shows "Heute" with date, warning note and an external link to the monitoring agency', async () => {
    const { el } = await open('santorini');
    const today = el.querySelector('section#today')!;
    expect(today.querySelector('[data-as-of]')?.textContent).toBe('Stand: 17. Dezember 2026');
    expect(today.textContent).toContain('Aktuelle Warnungen findest du bei der Überwachungsstelle');
    const link = today.querySelector('a')!;
    expect(link.getAttribute('href')).toBe('https://www.ismosav.gr/');
    expect(link.getAttribute('target')).toBe('_blank');
  });

  it('sets the volcano name as page name and clears it when the page closes', async () => {
    const pageName = TestBed.inject(PageNameService);
    const { fixture } = await open('santorini');
    expect(pageName.name()).toEqual({ de: 'Santorin', en: 'Santorini' });
    fixture.destroy();
    expect(pageName.name()).toBeUndefined();
  });

  it('links the bridge at Chimborazo to the chapter about the inside of the Earth', async () => {
    const { el } = await open('chimborazo');
    const link = el.querySelector('app-knowledge-bridge a[href="/knowledge/inside-the-earth"]');
    expect(link?.textContent).toBe('Thema: Aufbau der Erde');
  });

  it('shows the placeholder for volcanoes without a finished page', async () => {
    const pageName = TestBed.inject(PageNameService);
    const { el } = await open('shasta');
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Vulkan-Detailseite');
    expect(el.textContent).toContain('Dieser Bereich entsteht gerade.');
    expect(el.querySelector('a[href="/map"]')?.textContent?.trim()).toBe('Zurück zur Weltkarte');
    expect(pageName.name()).toBeUndefined();
  });

  it('falls back to the placeholder when the content cannot be loaded', async () => {
    vi.spyOn(DETAIL_CONTENT, 'santorini').mockRejectedValue(new Error('offline'));
    const pageName = TestBed.inject(PageNameService);
    const { el } = await open('santorini');
    expect(el.textContent).toContain('Dieser Bereich entsteht gerade.');
    expect(pageName.name()).toBeUndefined();
    vi.restoreAllMocks();
  });

  it('switches to the placeholder when the address changes to another volcano', async () => {
    const pageName = TestBed.inject(PageNameService);
    const { fixture, el } = await open('santorini');
    fixture.componentRef.setInput('id', 'shasta');
    await fixture.whenStable();
    expect(el.textContent).toContain('Dieser Bereich entsteht gerade.');
    expect(pageName.name()).toBeUndefined();
  });

  it('follows a language change', async () => {
    const { fixture, el } = await open('santorini');
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent?.trim()).toBe('Santorini');
    const headings = [...el.querySelectorAll('section h2')].map((h) => h.textContent?.trim());
    expect(headings[0]).toBe('Profile');
    expect(headings.at(-1)).toBe('Sources');
    expect(el.querySelector('section#today [data-as-of]')?.textContent).toBe('As of December 17, 2026');
  });
});

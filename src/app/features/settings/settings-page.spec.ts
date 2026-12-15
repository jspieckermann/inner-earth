import { TestBed } from '@angular/core/testing';
import { I18nService } from '../../core/i18n/i18n.service';
import { SettingsService } from '../../core/settings/settings.service';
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

  it('turns animations off and on via the switch', async () => {
    const { fixture, el } = await render();
    const checkbox = el.querySelector<HTMLInputElement>('input[type="checkbox"]') as HTMLInputElement;
    expect(checkbox.checked).toBe(false);
    expect(el.textContent).toContain('Animationen abschalten');

    checkbox.click();
    await fixture.whenStable();
    expect(TestBed.inject(SettingsService).reduceMotion()).toBe(true);

    checkbox.click();
    await fixture.whenStable();
    expect(TestBed.inject(SettingsService).reduceMotion()).toBe(false);
  });

  it('shows the stored animation choice', async () => {
    TestBed.inject(SettingsService).setReduceMotion(true);
    const { el } = await render();
    expect(el.querySelector<HTMLInputElement>('input[type="checkbox"]')?.checked).toBe(true);
  });

  it('contains "About" with the motto and the sources with licences and external links', async () => {
    const { el } = await render();
    const headings = Array.from(el.querySelectorAll('h2, legend')).map((h) => h.textContent?.trim());
    expect(headings).toEqual(['Sprache', 'Animationen', 'Über Inside Earth', 'Quellen']);
    expect(el.textContent).toContain('„Erst staunen, dann verstehen.“');

    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('a'));
    expect(links.map((a) => a.href)).toEqual(['https://www.naturalearthdata.com/', 'https://maplibre.org/']);
    links.forEach((a) => {
      expect(a.target).toBe('_blank');
      expect(a.textContent).toContain('(öffnet in neuem Tab)');
    });
    expect(el.textContent).toContain('gemeinfrei (Public Domain)');
    expect(el.textContent).toContain('BSD-3-Clause');
  });
});

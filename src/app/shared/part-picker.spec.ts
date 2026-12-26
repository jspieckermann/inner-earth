import { TestBed } from '@angular/core/testing';
import { I18nService } from '../core/i18n/i18n.service';
import { PartPicker } from './part-picker';

const parts = [
  { id: 'one', label: { de: 'Eins', en: 'One' }, text: { de: 'Erster Teil.', en: 'First part.' } },
  { id: 'two', label: { de: 'Zwei', en: 'Two' }, text: { de: 'Zweiter Teil.', en: 'Second part.' } },
];

describe('PartPicker', () => {
  beforeEach(() => localStorage.clear());

  it('marks the selected part, explains it and reports a new selection', async () => {
    const fixture = TestBed.createComponent(PartPicker);
    fixture.componentRef.setInput('parts', parts);
    fixture.componentRef.setInput('label', 'Teil wählen');
    fixture.componentRef.setInput('selectedId', 'one');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const pressed = () => [...el.querySelectorAll('button')].map((b) => b.getAttribute('aria-pressed'));
    expect(el.querySelector('[role="group"]')?.getAttribute('aria-label')).toBe('Teil wählen');
    expect(pressed()).toEqual(['true', 'false']);
    expect(el.querySelector('[aria-live="polite"]')?.textContent).toContain('Erster Teil.');
    expect(el.querySelector('[aria-live="polite"]')?.getAttribute('aria-atomic')).toBe('true');

    el.querySelectorAll('button')[1].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.selectedId()).toBe('two');
    expect(pressed()).toEqual(['false', 'true']);
    expect(el.querySelector('[aria-live="polite"]')?.textContent).toContain('Zweiter Teil.');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(el.querySelector('[data-part-text]')?.textContent).toBe('Second part.');
  });
});

import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18nService } from '../core/i18n/i18n.service';
import { NotFoundPage } from '../features/not-found/not-found-page';
import { PlaceholderPage } from './placeholder-page';

describe('PlaceholderPage', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('shows the section name and the under-construction note without a back link', async () => {
    const fixture = TestBed.createComponent(PlaceholderPage);
    fixture.componentRef.setInput('headingKey', 'nav.knowledge');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toBe('Vulkanwissen');
    expect(el.textContent).toContain('Dieser Bereich entsteht gerade.');
    expect(el.querySelector('a')).toBeNull();
  });

  it('offers a link back to the world map on the volcano detail placeholder', async () => {
    const fixture = TestBed.createComponent(PlaceholderPage);
    fixture.componentRef.setInput('headingKey', 'page.volcano');
    fixture.componentRef.setInput('showBackToMap', true);
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('a');
    expect(link?.textContent?.trim()).toBe('Zurück zur Weltkarte');
    expect(link?.getAttribute('href')).toBe('/map');
  });

  it('is translated into English', async () => {
    TestBed.inject(I18nService).setLanguage('en');
    const fixture = TestBed.createComponent(PlaceholderPage);
    fixture.componentRef.setInput('headingKey', 'nav.discover');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toContain('This section is under construction.');
  });
});

describe('NotFoundPage', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
  });

  it('shows the message and a link to the world map', async () => {
    const fixture = TestBed.createComponent(NotFoundPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toBe('Seite nicht gefunden');
    expect(el.querySelector('a')?.getAttribute('href')).toBe('/map');
  });
});

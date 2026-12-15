import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { I18nService } from '../core/i18n/i18n.service';
import { AppHeader } from './app-header';
import { MainNav } from './main-nav';

@Component({ template: '' })
class Stub {}

@Component({
  imports: [MainNav],
  template: `<app-main-nav [layout]="layout()" />`,
})
class NavHost {
  readonly layout = signal<'top' | 'bottom'>('top');
}

describe('MainNav', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'map', component: Stub },
          { path: 'knowledge', component: Stub },
          { path: 'discover', component: Stub },
          { path: 'settings', component: Stub },
          { path: 'volcano/:id', component: Stub },
        ]),
      ],
    });
  });

  it('shows the four entries in order, each with an icon', async () => {
    const fixture = TestBed.createComponent(NavHost);
    await fixture.whenStable();
    const links = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('nav a'));
    expect(links.map((a) => a.textContent?.trim())).toEqual([
      'Weltkarte',
      'Vulkanwissen',
      'Entdecken & Spielen',
      'Einstellungen',
    ]);
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/map', '/knowledge', '/discover', '/settings']);
    links.forEach((a) => expect(a.querySelector('svg[aria-hidden="true"]')).not.toBeNull());
    expect(fixture.nativeElement.querySelector('nav').getAttribute('aria-label')).toBe('Hauptnavigation');
  });

  it('marks the active entry as current page', async () => {
    const fixture = TestBed.createComponent(NavHost);
    await TestBed.inject(Router).navigateByUrl('/knowledge');
    await fixture.whenStable();
    const current = (fixture.nativeElement as HTMLElement).querySelectorAll('[aria-current="page"]');
    expect(current).toHaveLength(1);
    expect(current[0].textContent?.trim()).toBe('Vulkanwissen');
    expect(current[0].classList).toContain('is-active');
  });

  it('marks no entry on the volcano detail page', async () => {
    const fixture = TestBed.createComponent(NavHost);
    await TestBed.inject(Router).navigateByUrl('/volcano/vesuvius');
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).querySelector('[aria-current]')).toBeNull();
  });

  it('uses a grid layout at the bottom and a row in the header', async () => {
    const fixture = TestBed.createComponent(NavHost);
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('ul').className).toContain('flex');

    fixture.componentInstance.layout.set('bottom');
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('ul').className).toContain('grid-cols-4');
    expect(fixture.nativeElement.querySelector('a').className).toContain('min-h-17');
  });

  it('follows a language change', async () => {
    const fixture = TestBed.createComponent(NavHost);
    await fixture.whenStable();
    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    const labels = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll('nav a')).map((a) =>
      a.textContent?.trim(),
    );
    expect(labels).toEqual(['World map', 'Volcano knowledge', 'Discover & play', 'Settings']);
  });
});

describe('AppHeader', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([{ path: 'map', component: Stub }])] });
  });

  it('links the title to the world map', async () => {
    const fixture = TestBed.createComponent(AppHeader);
    await fixture.whenStable();
    const link = (fixture.nativeElement as HTMLElement).querySelector('header > a') as HTMLAnchorElement;
    expect(link.getAttribute('href')).toBe('/map');
    expect(link.textContent?.trim()).toBe('Inside Earth');

    link.click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/map');
  });
});

import { Location } from '@angular/common';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { NavigationEnd, provideRouter, Router, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { filter, firstValueFrom } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { I18nTitleStrategy } from './core/i18n-title-strategy';
import { I18nService } from './core/i18n/i18n.service';
import { PageNameService } from './core/page-name.service';
import { MAP_FACTORY, WEBGL_SUPPORTED } from './features/map/map-factory';

@Component({ template: '<h1>Stub</h1>' })
class StubPage {}

function setup() {
  TestBed.configureTestingModule({
    imports: [App],
    providers: [
      provideRouter(
        [
          { path: 'a', component: StubPage, title: 'nav.knowledge' },
          { path: 'b', component: StubPage, title: 'nav.settings' },
          { path: 'untitled', component: StubPage },
        ],
        withComponentInputBinding(),
      ),
      { provide: TitleStrategy, useClass: I18nTitleStrategy },
    ],
  });
}

describe('App shell', () => {
  beforeEach(() => {
    localStorage.clear();
    setup();
  });

  it('renders skip link, header with title link, main landmark and bottom navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const skip = el.querySelector('a[href="#main"]');
    expect(skip?.textContent?.trim()).toBe('Zum Inhalt springen');
    expect(el.querySelector('header a[href="/map"]')?.textContent).toContain('Inside Earth');
    expect(el.querySelector('main#main')).not.toBeNull();
    expect(el.querySelectorAll('app-main-nav')).toHaveLength(2);
  });

  it('moves the focus to the main content via the skip link', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    document.body.appendChild(el);

    (el.querySelector('a[href="#main"]') as HTMLAnchorElement).click();
    expect(document.activeElement).toBe(el.querySelector('main'));
    el.remove();
  });

  it('focuses the main content after a navigation, but not on the first load', async () => {
    const fixture = TestBed.createComponent(App);
    const el = fixture.nativeElement as HTMLElement;
    document.body.appendChild(el);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/a');
    await fixture.whenStable();
    expect(document.activeElement).not.toBe(el.querySelector('main'));

    await router.navigateByUrl('/b');
    await fixture.whenStable();
    expect(document.activeElement).toBe(el.querySelector('main'));
    el.remove();
  });

  it('starts a new page at the top, but keeps the position for fragments and the browser’s back button', async () => {
    const fixture = TestBed.createComponent(App);
    const main = (fixture.nativeElement as HTMLElement).querySelector('main')!;
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/a');
    await fixture.whenStable();

    main.scrollTop = 300;
    await router.navigateByUrl('/a#part');
    expect(main.scrollTop).toBe(300);

    await router.navigateByUrl('/b');
    expect(main.scrollTop).toBe(0);

    main.scrollTop = 200;
    router.setUpLocationChangeListener();
    const back = firstValueFrom(router.events.pipe(filter((event) => event instanceof NavigationEnd)));
    TestBed.inject(Location).back();
    await back;
    expect(router.url).toBe('/a#part');
    expect(main.scrollTop).toBe(200);
  });

  it('sets the page title in the active language and follows a language change', async () => {
    const fixture = TestBed.createComponent(App);
    const title = TestBed.inject(Title);
    await TestBed.inject(Router).navigateByUrl('/b');
    await fixture.whenStable();
    expect(title.getTitle()).toBe('Einstellungen · Inside Earth');

    TestBed.inject(I18nService).setLanguage('en');
    TestBed.tick();
    expect(title.getTitle()).toBe('Settings · Inside Earth');
  });

  it('prefers a page name over the route title, in the active language, until it is cleared', async () => {
    const fixture = TestBed.createComponent(App);
    const title = TestBed.inject(Title);
    const pageName = TestBed.inject(PageNameService);
    await TestBed.inject(Router).navigateByUrl('/a');
    await fixture.whenStable();

    pageName.set({ de: 'Santorin', en: 'Santorini' });
    TestBed.tick();
    expect(title.getTitle()).toBe('Santorin · Inside Earth');

    TestBed.inject(I18nService).setLanguage('en');
    TestBed.tick();
    expect(title.getTitle()).toBe('Santorini · Inside Earth');

    pageName.clear();
    TestBed.tick();
    expect(title.getTitle()).toBe('Volcano knowledge · Inside Earth');
  });

  it('uses the app name alone for routes without a title', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/untitled');
    await fixture.whenStable();
    expect(TestBed.inject(Title).getTitle()).toBe('Inside Earth');
  });
});

describe('Routes', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: WEBGL_SUPPORTED, useValue: () => false },
        { provide: MAP_FACTORY, useValue: () => Promise.reject(new Error('unused')) },
      ],
    });
  });

  it('redirects the start address to the world map', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(TestBed.inject(Router).url).toBe('/map');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe('Weltkarte');
  });

  it.each([
    ['/knowledge', 'Vulkanwissen'],
    ['/knowledge/inside-the-earth', 'Die Erde von innen'],
    ['/discover', 'Entdecken & Spielen'],
    ['/settings', 'Einstellungen'],
    ['/volcano/shasta', 'Vulkan-Detailseite'],
    ['/gibt-es-nicht', 'Seite nicht gefunden'],
  ])('loads %s lazily with the heading "%s"', async (url, heading) => {
    const harness = await RouterTestingHarness.create(url);
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent?.trim()).toBe(heading);
  });

  it('uses translation keys as route titles', () => {
    const titled = routes.filter((r) => r.title);
    expect(titled.map((r) => r.title)).toEqual([
      'nav.map',
      'nav.knowledge',
      'nav.discover',
      'nav.settings',
      'page.volcano',
      'page.notFound',
    ]);
  });
});

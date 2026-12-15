import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { StorageService } from '../storage.service';
import { DE } from './de';
import { EN } from './en';
import { I18nService, LANGUAGE_STORAGE_KEY } from './i18n.service';
import { TranslatePipe } from './translate.pipe';

describe('I18nService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.lang = 'en';
  });

  afterEach(() => vi.restoreAllMocks());

  it('starts in German without a stored choice', () => {
    const i18n = TestBed.inject(I18nService);
    expect(i18n.language()).toBe('de');
    expect(i18n.t('nav.map')).toBe('Weltkarte');
    expect(document.documentElement.lang).toBe('de');
  });

  it('switches the language at runtime and updates the document language', () => {
    const i18n = TestBed.inject(I18nService);
    i18n.setLanguage('en');
    expect(i18n.language()).toBe('en');
    expect(i18n.t('nav.map')).toBe('World map');
    expect(i18n.t('nav.knowledge')).toBe('Volcano knowledge');
    expect(document.documentElement.lang).toBe('en');
  });

  it('persists the choice and restores it on the next start', () => {
    TestBed.inject(I18nService).setLanguage('en');
    expect(localStorage.getItem(LANGUAGE_STORAGE_KEY)).toBe('en');

    TestBed.resetTestingModule();
    expect(TestBed.inject(I18nService).language()).toBe('en');
  });

  it('ignores invalid stored values', () => {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, 'fr');
    expect(TestBed.inject(I18nService).language()).toBe('de');
  });

  it('keeps working in German when the storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('blocked');
    });
    const i18n = TestBed.inject(I18nService);
    expect(i18n.language()).toBe('de');

    i18n.setLanguage('en');
    expect(i18n.t('nav.settings')).toBe('Settings');
  });

  it('has an English translation for every German key', () => {
    expect(Object.keys(EN).sort()).toEqual(Object.keys(DE).sort());
  });
});

describe('StorageService without a window', () => {
  it('returns null and ignores writes', () => {
    const storage = TestBed.inject(StorageService);
    Object.defineProperty(storage, 'window', { value: null });
    expect(storage.get('x')).toBeNull();
    expect(() => storage.set('x', 'y')).not.toThrow();
  });
});

@Component({
  imports: [TranslatePipe],
  template: `<span>{{ 'nav.discover' | t }}</span>`,
})
class PipeHost {}

describe('TranslatePipe', () => {
  beforeEach(() => localStorage.clear());

  it('updates its output after a language change', async () => {
    const fixture = TestBed.createComponent(PipeHost);
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toBe('Entdecken & Spielen');

    TestBed.inject(I18nService).setLanguage('en');
    await fixture.whenStable();
    expect(fixture.nativeElement.textContent).toBe('Discover & play');
  });
});

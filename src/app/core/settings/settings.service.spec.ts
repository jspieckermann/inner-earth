import { TestBed } from '@angular/core/testing';
import { REDUCE_MOTION_CLASS, REDUCE_MOTION_STORAGE_KEY, SettingsService } from './settings.service';

function stubMatchMedia(matches: boolean) {
  const listeners: ((e: MediaQueryListEvent) => void)[] = [];
  const query = {
    matches,
    addEventListener: (_: string, l: (e: MediaQueryListEvent) => void) => listeners.push(l),
    removeEventListener: vi.fn(),
  };
  vi.stubGlobal('matchMedia', vi.fn(() => query));
  return {
    query,
    emit: (value: boolean) => listeners.forEach((l) => l({ matches: value } as MediaQueryListEvent)),
  };
}

describe('SettingsService', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove(REDUCE_MOTION_CLASS);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('keeps animations on when the system has no preference', () => {
    expect(TestBed.inject(SettingsService).reduceMotion()).toBe(false);
  });

  it('follows the system setting "reduce motion" without an own choice', () => {
    const media = stubMatchMedia(true);
    const settings = TestBed.inject(SettingsService);
    expect(settings.reduceMotion()).toBe(true);

    media.emit(false);
    expect(settings.reduceMotion()).toBe(false);
  });

  it('lets an own choice win over the system setting and stores it', () => {
    stubMatchMedia(true);
    const settings = TestBed.inject(SettingsService);
    settings.setReduceMotion(false);
    expect(settings.reduceMotion()).toBe(false);
    expect(localStorage.getItem(REDUCE_MOTION_STORAGE_KEY)).toBe('false');
  });

  it('restores a stored choice on the next start', () => {
    localStorage.setItem(REDUCE_MOTION_STORAGE_KEY, 'true');
    expect(TestBed.inject(SettingsService).reduceMotion()).toBe(true);
  });

  it('marks the document while animations are off', () => {
    const settings = TestBed.inject(SettingsService);
    settings.setReduceMotion(true);
    TestBed.tick();
    expect(document.documentElement.classList.contains(REDUCE_MOTION_CLASS)).toBe(true);

    settings.setReduceMotion(false);
    TestBed.tick();
    expect(document.documentElement.classList.contains(REDUCE_MOTION_CLASS)).toBe(false);
  });

  it('removes the system listener when destroyed', () => {
    const media = stubMatchMedia(false);
    TestBed.inject(SettingsService);
    TestBed.resetTestingModule();
    expect(media.query.removeEventListener).toHaveBeenCalled();
  });
});

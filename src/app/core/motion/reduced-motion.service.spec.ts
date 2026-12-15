import { TestBed } from '@angular/core/testing';
import { REDUCE_MOTION_CLASS, ReducedMotionService } from './reduced-motion.service';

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

describe('ReducedMotionService', () => {
  beforeEach(() => {
    document.documentElement.classList.remove(REDUCE_MOTION_CLASS);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it('keeps animations on when the system has no preference', () => {
    expect(TestBed.inject(ReducedMotionService).reduceMotion()).toBe(false);
  });

  it('follows the system setting "reduce motion"', () => {
    const media = stubMatchMedia(true);
    const motion = TestBed.inject(ReducedMotionService);
    expect(motion.reduceMotion()).toBe(true);

    media.emit(false);
    expect(motion.reduceMotion()).toBe(false);
  });

  it('marks the document while motion is reduced', () => {
    const media = stubMatchMedia(true);
    TestBed.inject(ReducedMotionService);
    TestBed.tick();
    expect(document.documentElement.classList.contains(REDUCE_MOTION_CLASS)).toBe(true);

    media.emit(false);
    TestBed.tick();
    expect(document.documentElement.classList.contains(REDUCE_MOTION_CLASS)).toBe(false);
  });

  it('removes the system listener when destroyed', () => {
    const media = stubMatchMedia(false);
    TestBed.inject(ReducedMotionService);
    TestBed.resetTestingModule();
    expect(media.query.removeEventListener).toHaveBeenCalled();
  });
});

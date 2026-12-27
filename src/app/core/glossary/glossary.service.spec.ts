import { TestBed } from '@angular/core/testing';
import { I18nService } from '../i18n/i18n.service';
import { GLOSSARY } from './glossary';
import type { GlossaryEntry } from './glossary-entry';
import { GLOSSARY_LOADER, GlossaryService } from './glossary.service';

describe('GlossaryService', () => {
  let loader: ReturnType<typeof vi.fn<() => Promise<readonly GlossaryEntry[]>>>;

  beforeEach(() => {
    localStorage.clear();
    loader = vi.fn(() => Promise.resolve(GLOSSARY));
    TestBed.configureTestingModule({ providers: [{ provide: GLOSSARY_LOADER, useValue: () => loader() }] });
  });

  it('loads the data once, on first use, and follows the language', async () => {
    const service = TestBed.inject(GlossaryService);
    expect(loader).not.toHaveBeenCalled();
    expect(service.index()).toBeUndefined();
    service.load();
    service.load();
    await vi.waitFor(() => expect(service.index()).toBeDefined());
    service.load();
    expect(loader).toHaveBeenCalledTimes(1);
    expect(service.index()?.entries.has('Glutlawine')).toBe(true);
    TestBed.inject(I18nService).setLanguage('en');
    expect(service.index()?.entries.has('pyroclastic flow')).toBe(true);
  });

  it('stays without terms when loading fails and tries again later', async () => {
    loader.mockRejectedValueOnce(new Error('offline'));
    const service = TestBed.inject(GlossaryService);
    service.load();
    await new Promise((resolve) => setTimeout(resolve));
    expect(service.index()).toBeUndefined();
    service.load();
    await vi.waitFor(() => expect(service.index()).toBeDefined());
  });

  it('loads the real glossary by default', async () => {
    TestBed.resetTestingModule();
    expect(await TestBed.inject(GLOSSARY_LOADER)()).toBe(GLOSSARY);
  });
});

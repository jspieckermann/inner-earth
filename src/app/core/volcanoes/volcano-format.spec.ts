import { DE, TranslationKey } from '../i18n/de';
import { EN } from '../i18n/en';
import {
  formatCoordinates,
  formatDate,
  formatElevation,
  formatHistoricYear,
  formatLastEruption,
} from './volcano-format';
import { localize } from './volcano';

const de = (key: TranslationKey) => DE[key];
const en = (key: TranslationKey) => EN[key];

describe('volcano formatting', () => {
  it('formats elevations in the number format of the language', () => {
    expect(formatElevation(1281, 'de', de)).toBe('1.281 m');
    expect(formatElevation(1281, 'en', en)).toBe('1,281 m');
    expect(formatElevation(924, 'de', de)).toBe('924 m');
  });

  it('formats summits below sea level as depth and unknown elevations', () => {
    expect(formatElevation(-1200, 'de', de)).toBe('1.200 m unter dem Meeresspiegel');
    expect(formatElevation(-1200, 'en', en)).toBe('1,200 m below sea level');
    expect(formatElevation(null, 'de', de)).toBe('unbekannt');
    expect(formatElevation(null, 'en', en)).toBe('unknown');
  });

  it('formats every kind of last eruption in both languages', () => {
    expect(formatLastEruption({ kind: 'ongoing' }, 'de', de)).toBe('Ausbruch dauert an');
    expect(formatLastEruption({ kind: 'ongoing' }, 'en', en)).toBe('eruption ongoing');
    expect(formatLastEruption({ kind: 'year', year: 1944 }, 'de', de)).toBe('1944');
    expect(formatLastEruption({ kind: 'year', year: -1610 }, 'de', de)).toBe('1610 v. Chr.');
    expect(formatLastEruption({ kind: 'year', year: -1610 }, 'en', en)).toBe('1610 BCE');
    expect(formatLastEruption({ kind: 'yearsAgo', years: 13000 }, 'de', de)).toBe('vor etwa 13.000 Jahren');
    expect(formatLastEruption({ kind: 'yearsAgo', years: 13000 }, 'en', en)).toBe('about 13,000 years ago');
    expect(formatLastEruption({ kind: 'unknown' }, 'de', de)).toBe('unbekannt');
    expect(formatLastEruption({ kind: 'unknown' }, 'en', en)).toBe('unknown');
  });

  it('formats coordinates with compass directions in both languages', () => {
    expect(formatCoordinates([25.396, 36.404], 'de')).toBe('36,40° N, 25,40° O');
    expect(formatCoordinates([25.396, 36.404], 'en')).toBe('36.40° N, 25.40° E');
    expect(formatCoordinates([-155.6, -19.5], 'de')).toBe('19,50° S, 155,60° W');
    expect(formatCoordinates([-155.6, -19.5], 'en')).toBe('19.50° S, 155.60° W');
  });

  it('formats calendar dates spelled out', () => {
    expect(formatDate('2026-12-17', 'de')).toBe('17. Dezember 2026');
    expect(formatDate('2026-12-17', 'en')).toBe('December 17, 2026');
  });

  it('formats historic years with era and approximation', () => {
    expect(formatHistoricYear(-1600, true, 'de')).toBe('um 1600 v. Chr.');
    expect(formatHistoricYear(-1600, true, 'en')).toBe('c. 1600 BCE');
    expect(formatHistoricYear(-197, false, 'de')).toBe('197 v. Chr.');
    expect(formatHistoricYear(-197, false, 'en')).toBe('197 BCE');
    expect(formatHistoricYear(1950, false, 'de')).toBe('1950');
    expect(formatHistoricYear(726, true, 'en')).toBe('c. 726');
    expect(formatHistoricYear(-2080000, true, 'de')).toBe('um 2.080.000 v. Chr.');
    expect(formatHistoricYear(-2080000, true, 'en')).toBe('c. 2,080,000 BCE');
    expect(formatHistoricYear(-9999, false, 'de')).toBe('9999 v. Chr.');
  });

  it('picks the text of the language', () => {
    expect(localize({ de: 'Vesuv', en: 'Vesuvius' }, 'en')).toBe('Vesuvius');
  });
});

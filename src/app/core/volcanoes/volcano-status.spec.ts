import { deriveStatus } from './volcano-status';

describe('deriveStatus', () => {
  const reference = 2026;

  it('treats ongoing eruptions and eruptions within the last 10 years as active', () => {
    expect(deriveStatus({ kind: 'ongoing' }, reference)).toBe('active');
    expect(deriveStatus({ kind: 'year', year: 2026 }, reference)).toBe('active');
    expect(deriveStatus({ kind: 'year', year: 2016 }, reference)).toBe('active');
  });

  it('treats eruptions less than 500 years ago as dozing', () => {
    expect(deriveStatus({ kind: 'year', year: 2015 }, reference)).toBe('dozing');
    expect(deriveStatus({ kind: 'year', year: 1526 }, reference)).toBe('dozing');
  });

  it('treats older, BCE and unknown eruptions as sleeping', () => {
    expect(deriveStatus({ kind: 'year', year: 1525 }, reference)).toBe('sleeping');
    expect(deriveStatus({ kind: 'year', year: -1610 }, reference)).toBe('sleeping');
    expect(deriveStatus({ kind: 'unknown' }, reference)).toBe('sleeping');
  });

  it('counts years ago from the reference year', () => {
    expect(deriveStatus({ kind: 'yearsAgo', years: 13000 }, reference)).toBe('sleeping');
    expect(deriveStatus({ kind: 'yearsAgo', years: 300 }, reference)).toBe('dozing');
    expect(deriveStatus({ kind: 'yearsAgo', years: 5 }, reference)).toBe('active');
  });
});

import { hasDetailPage } from './detail-pages';

describe('hasDetailPage', () => {
  it('is true only for volcanoes with a finished detail page', () => {
    expect(hasDetailPage('santorini')).toBe(true);
    expect(hasDetailPage('vesuvius')).toBe(false);
  });
});

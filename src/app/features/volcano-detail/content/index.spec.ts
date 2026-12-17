import { DETAIL_PAGE_IDS } from '../../../core/volcanoes/detail-pages';
import { DETAIL_CONTENT, hasDetailContent } from './index';

describe('DETAIL_CONTENT', () => {
  it('holds content for exactly the volcanoes listed as having a finished detail page', () => {
    expect(Object.keys(DETAIL_CONTENT).sort()).toEqual([...DETAIL_PAGE_IDS].sort());
    expect(hasDetailContent('santorini')).toBe(true);
    expect(hasDetailContent('vesuvius')).toBe(false);
  });
});

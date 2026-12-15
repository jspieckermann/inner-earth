import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const PAGES = ['/map', '/knowledge', '/discover', '/settings', '/volcano/vesuvius', '/gibt-es-nicht'];

test.describe('Barrierefreiheit (axe, WCAG 2.1 A/AA)', () => {
  for (const url of PAGES) {
    test(`${url} hat keine Verstöße`, async ({ page }) => {
      await page.goto(url);
      await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
      if (url === '/map') {
        await expect(page.locator('app-world-map')).toHaveAttribute('data-status', 'ready');
      }
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }
});

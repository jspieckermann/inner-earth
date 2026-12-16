import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { marker, openMap, zoomToVolcano } from './support/map';

const PAGES = ['/map', '/knowledge', '/discover', '/settings', '/volcano/vesuvius', '/gibt-es-nicht'];

// Auf allen Bildschirmgrößen: Jedes Layout ordnet die Bedienelemente anders an.
test.describe('Barrierefreiheit (axe, WCAG 2.1 A/AA)', () => {
  for (const url of PAGES) {
    test(`${url} hat keine Verstöße`, { tag: '@layout' }, async ({ page }) => {
      await page.goto(url);
      await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
      if (url === '/map') {
        await expect(page.locator('app-world-map')).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
      }
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }

  test('/map mit offener Legende und Vorschau-Karte hat keine Verstöße', { tag: '@layout' }, async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    // In der Weltansicht liegt der Vesuv in einer Gruppe: erst bis zu seinem Marker hineinzoomen.
    await zoomToVolcano(page, 'Vesuv');
    await page.getByText('Legende', { exact: true }).click();
    await expect(page.getByText('Schildvulkan', { exact: true })).toBeVisible();
    await marker(page, 'Vesuv').focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('region', { name: 'Vesuv' })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
});

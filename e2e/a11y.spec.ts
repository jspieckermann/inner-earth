import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { holdRelief, marker, openMap, openOptions, showAllSwitch } from './support/map';

const PAGES = [
  '/map',
  '/knowledge',
  '/knowledge/inside-the-earth',
  '/knowledge/how-volcanoes-form',
  '/knowledge/volcano-types',
  '/knowledge/how-volcanoes-erupt',
  '/knowledge/what-volcanoes-eject',
  '/knowledge/hazards',
  '/knowledge/volcanoes-and-us',
  '/knowledge/glossary',
  '/map?type=shield',
  '/discover',
  '/settings',
  // Fertige Detailseiten prüft der datengetriebene Test in volcano-detail.spec.ts.
  '/volcano/shasta',
  '/gibt-es-nicht',
];

// Auf allen Bildschirmgrößen: Jedes Layout ordnet die Bedienelemente anders an.
test.describe('Barrierefreiheit (axe, WCAG 2.1 A/AA)', () => {
  for (const url of PAGES) {
    test(`${url} hat keine Verstöße`, { tag: '@layout' }, async ({ page }) => {
      if (url.startsWith('/map')) await holdRelief(page);
      await page.goto(url);
      await expect(page.getByRole('heading', { level: 1 })).toBeAttached();
      // Der Inhalt eines Kapitels wird nachgeladen; die Quellen stehen am Ende.
      if (url.startsWith('/knowledge/')) {
        await expect(page.getByRole('heading', { level: 2, name: 'Quellen' })).toBeAttached();
      }
      if (url.startsWith('/map')) {
        await expect(page.locator('app-world-map')).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
      }
      if (url.includes('type=')) {
        await expect(page.getByRole('status').filter({ hasText: /Nur Schildvulkane: \d+/ })).toBeVisible({ timeout: 15_000 });
      }
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
    });
  }

  test('/map mit offenen Kartenoptionen und Vorschau-Karte hat keine Verstöße', { tag: '@layout' }, async ({ page }) => {
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    // Bekannteste Vulkane: Santorin liegt als einzelner Marker auf der Karte; seine Vorschau bietet „Mehr erfahren“.
    await marker(page, 'Santorin').focus();
    await page.keyboard.press('Enter');
    await expect(
      page.getByRole('region', { name: 'Santorin' }).getByRole('link', { name: /^Mehr erfahren/ }),
    ).toBeVisible();

    // Kartenoptionen offen, „Alle Vulkane“ an (Legende mit Gruppe), alle Symbole aufgeklappt.
    await openOptions(page);
    await showAllSwitch(page).check();
    await expect(page.locator('[data-legend-group]')).toBeVisible();
    await page.getByText('Alle Symbole', { exact: true }).click();
    await expect(page.getByText('Schildvulkan', { exact: true })).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
  });
});

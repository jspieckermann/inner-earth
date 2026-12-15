import { expect, test } from '@playwright/test';

const nav = (page: import('@playwright/test').Page, name = 'Hauptnavigation') =>
  page.getByRole('navigation', { name });

test.describe('Sprache und Einstellungen', () => {
  test('startet auf Deutsch, auch mit englischem Browser', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'en-US' });
    const page = await context.newPage();
    await page.goto('/map');
    await expect(page.locator('html')).toHaveAttribute('lang', 'de');
    await expect(nav(page).getByRole('link', { name: 'Weltkarte' })).toBeVisible();
    await context.close();
  });

  test('wechselt ohne Neuladen auf Englisch und merkt sich die Wahl', async ({ page }) => {
    await page.goto('/settings');
    await expect(page.getByLabel('Deutsch')).toBeChecked();
    await page.evaluate(() => ((window as unknown as { marker: boolean }).marker = true));

    await page.getByLabel('English').check();
    const enNav = nav(page, 'Main navigation');
    for (const name of ['World map', 'Volcano knowledge', 'Discover & play', 'Settings']) {
      await expect(enNav.getByRole('link', { name })).toBeVisible();
    }
    await expect(page).toHaveURL(/\/settings$/);
    await expect(page).toHaveTitle('Settings · Inside Earth');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(await page.evaluate(() => (window as unknown as { marker?: boolean }).marker)).toBe(true);

    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Settings');
    await expect(page.getByLabel('English')).toBeChecked();
  });

  test('zeigt „Über Inside Earth“ und „Quellen“', async ({ page }) => {
    await page.goto('/settings');
    await expect(page.getByText('„Erst staunen, dann verstehen.“')).toBeVisible();
    const source = page.getByRole('link', { name: /Natural Earth/ });
    await expect(source).toHaveAttribute('target', '_blank');
    await expect(source).toHaveAccessibleName('Natural Earth (öffnet in neuem Tab)');

    const gvp = page.getByRole('link', { name: /Global Volcanism Program/ });
    await expect(gvp).toHaveAccessibleName('Global Volcanism Program, Smithsonian Institution (öffnet in neuem Tab)');
    await expect(gvp).toHaveAttribute('href', 'https://volcano.si.edu/');
    await expect(gvp).toHaveAttribute('target', '_blank');
    await expect(page.getByText(/Volcanoes of the World.*Nutzungsbedingungen/)).toBeVisible();
  });

  test('bietet keinen Animationsschalter, folgt aber der Systemeinstellung „Bewegung reduzieren“', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/settings');
    await expect(page.getByRole('checkbox')).toHaveCount(0);
    await expect(page.locator('html')).toHaveClass(/reduce-motion/);
  });
});

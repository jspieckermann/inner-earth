import { expect, test } from '@playwright/test';

const nav = (page: import('@playwright/test').Page) => page.getByRole('navigation', { name: 'Hauptnavigation' });

test.describe('App-Shell', () => {
  test('leitet die Startadresse zur Weltkarte weiter', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL(/\/map$/);
    await expect(page).toHaveTitle('Weltkarte · Inside Earth');
    await expect(nav(page).getByRole('link', { name: 'Weltkarte' })).toHaveAttribute('aria-current', 'page');
  });

  test('navigiert über alle vier Tabs', async ({ page }) => {
    await page.goto('/map');
    const tabs = [
      { name: 'Vulkanwissen', url: /\/knowledge$/ },
      { name: 'Entdecken & Spielen', url: /\/discover$/ },
      { name: 'Einstellungen', url: /\/settings$/ },
      { name: 'Weltkarte', url: /\/map$/ },
    ];
    for (const tab of tabs) {
      await nav(page).getByRole('link', { name: tab.name }).click();
      await expect(page).toHaveURL(tab.url);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(tab.name);
      await expect(page).toHaveTitle(`${tab.name} · Inside Earth`);
      await expect(nav(page).locator('[aria-current="page"]')).toHaveText(tab.name);
    }
  });

  test('der Titel führt zur Weltkarte', async ({ page }) => {
    await page.goto('/settings');
    await page.getByRole('link', { name: /Inside Earth/ }).first().click();
    await expect(page).toHaveURL(/\/map$/);
  });

  test('Platzhalter zeigen den Bereich und den Hinweis', async ({ page }) => {
    await page.goto('/discover');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Entdecken & Spielen');
    await expect(nav(page).getByRole('link', { name: 'Entdecken & Spielen' })).toHaveAttribute('aria-current', 'page');
    await expect(page.getByText('Dieser Bereich entsteht gerade.')).toBeVisible();
  });

  test('Detail-Platzhalter bietet den Weg zurück zur Karte', async ({ page }) => {
    await page.goto('/volcano/shasta');
    await expect(page.getByText('Dieser Bereich entsteht gerade.')).toBeVisible();
    await expect(nav(page).locator('[aria-current]')).toHaveCount(0);
    await page.getByRole('link', { name: 'Zurück zur Weltkarte' }).click();
    await expect(page).toHaveURL(/\/map$/);
  });

  test('unbekannte Adressen zeigen „Seite nicht gefunden“', async ({ page }) => {
    await page.goto('/gibt-es-nicht');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Seite nicht gefunden');
    await page.getByRole('link', { name: 'Zur Weltkarte', exact: true }).click();
    await expect(page).toHaveURL(/\/map$/);
  });

  test('Sprunglink erscheint beim ersten Tab und springt in den Inhalt', async ({ page }) => {
    await page.goto('/settings');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Zum Inhalt springen' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();
  });

  test('nach einem Seitenwechsel liegt der Fokus im Hauptinhalt', async ({ page }) => {
    await page.goto('/map');
    await nav(page).getByRole('link', { name: 'Einstellungen' }).focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/settings$/);
    await expect(page.locator('main')).toBeFocused();
  });

  test('Navigation liegt mobil unten und ab Tablet oben', { tag: '@layout' }, async ({ page }, info) => {
    await page.goto('/knowledge');
    const box = await nav(page).boundingBox();
    const viewport = page.viewportSize();
    expect(box && viewport).toBeTruthy();
    if (info.project.name === 'mobile') {
      expect(box!.y + box!.height).toBeGreaterThan(viewport!.height - 2);
      for (const name of ['Weltkarte', 'Vulkanwissen', 'Entdecken & Spielen', 'Einstellungen']) {
        await expect(nav(page).getByRole('link', { name })).toBeInViewport({ ratio: 1 });
      }
    } else {
      expect(box!.y).toBeLessThan(64);
    }
  });
});

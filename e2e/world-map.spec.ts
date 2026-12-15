import { expect, test } from '@playwright/test';
import { mainNav, mapCanvas, marker, openMap, worldMap } from './support/map';

const map = worldMap;

test.describe('Weltkarte', () => {
  test('füllt den Inhaltsbereich, zeigt Vulkan-Marker und bietet keine flache Karte an', { tag: '@layout' }, async ({ page }) => {
    await openMap(page);
    const canvas = mapCanvas(page);
    await expect(canvas).toBeVisible();
    const box = await page.locator('main').boundingBox();
    const canvasBox = await canvas.boundingBox();
    expect(canvasBox!.width).toBeCloseTo(box!.width, 0);
    expect(canvasBox!.height).toBeCloseTo(box!.height, 0);

    await expect(marker(page, 'Vesuv')).toBeInViewport();
    await expect(page.getByRole('button', { name: 'Flache Karte' })).toHaveCount(0);
    await expect(page.getByText('Natural Earth')).toBeVisible();
  });

  test('zoomt per Schaltfläche', async ({ page }) => {
    await openMap(page);
    const before = Number(await map(page).getAttribute('data-zoom'));
    await page.getByRole('button', { name: 'Hineinzoomen' }).click();
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeGreaterThan(before);
    const zoomed = Number(await map(page).getAttribute('data-zoom'));
    await page.getByRole('button', { name: 'Herauszoomen' }).click();
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeLessThan(zoomed);
  });

  test('ist per Tastatur bedienbar', async ({ page }) => {
    await openMap(page);
    const canvas = mapCanvas(page);
    await canvas.focus();
    await expect(canvas).toBeFocused();
    const before = Number(await map(page).getAttribute('data-zoom'));
    await page.keyboard.press('+');
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeGreaterThan(before);
  });

  test('Willkommenstext mit Hinweis auf die Marker lässt sich für die Sitzung schließen', async ({ page }) => {
    await openMap(page);
    const welcome = page.getByText('Auf der Erde gibt es weit über tausend Vulkane');
    await expect(welcome).toBeVisible();
    await expect(page.getByText('Tippe auf einen Vulkan')).toBeVisible();
    await page.getByRole('button', { name: 'Willkommenstext schließen' }).click();
    await expect(welcome).toBeHidden();

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await mainNav(page).getByRole('link', { name: 'Weltkarte' }).click();
    await expect(map(page)).toHaveAttribute('data-status', 'ready', { timeout: 15_000 });
    await expect(welcome).toBeHidden();
  });
});

import { expect, Page, test } from '@playwright/test';

const map = (page: Page) => page.locator('app-world-map');

async function openMap(page: Page) {
  await page.goto('/map');
  await expect(map(page)).toHaveAttribute('data-status', 'ready');
}

test.describe('Weltkarte', () => {
  test('füllt den Inhaltsbereich und startet als Globus', async ({ page }) => {
    await openMap(page);
    const canvas = page.getByRole('region', { name: 'Interaktive Weltkarte' });
    await expect(canvas).toBeVisible();
    const box = await page.locator('main').boundingBox();
    const canvasBox = await canvas.boundingBox();
    expect(canvasBox!.width).toBeCloseTo(box!.width, 0);
    expect(canvasBox!.height).toBeCloseTo(box!.height, 0);

    await expect(map(page)).toHaveAttribute('data-projection', 'globe');
    await expect(page.getByRole('button', { name: '3D-Globus' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByText('Natural Earth')).toBeVisible();
  });

  test('Umschalter wechselt die Ansicht, die beim Tabwechsel erhalten bleibt', async ({ page }) => {
    await openMap(page);
    await page.getByRole('button', { name: 'Flache Karte' }).click();
    await expect(map(page)).toHaveAttribute('data-projection', 'flat');
    await expect(page.getByRole('button', { name: 'Flache Karte' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Vulkanwissen' }).click();
    await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Weltkarte' }).click();
    await expect(map(page)).toHaveAttribute('data-projection', 'flat');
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
    const canvas = page.getByRole('region', { name: 'Interaktive Weltkarte' });
    await canvas.focus();
    await expect(canvas).toBeFocused();
    const before = Number(await map(page).getAttribute('data-zoom'));
    await page.keyboard.press('+');
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeGreaterThan(before);
  });

  test('Willkommenstext lässt sich für die Sitzung schließen', async ({ page }) => {
    await openMap(page);
    const welcome = page.getByText('Auf der Erde gibt es weit über tausend Vulkane');
    await expect(welcome).toBeVisible();
    await page.getByRole('button', { name: 'Willkommenstext schließen' }).click();
    await expect(welcome).toBeHidden();

    await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByRole('navigation', { name: 'Hauptnavigation' }).getByRole('link', { name: 'Weltkarte' }).click();
    await expect(map(page)).toHaveAttribute('data-status', 'ready');
    await expect(welcome).toBeHidden();
  });
});

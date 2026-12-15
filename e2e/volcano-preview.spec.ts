import { expect, Page, test } from '@playwright/test';
import { emptyMapPoint, mainNav, mapCanvas, marker, openMap, zoomInAt } from './support/map';

const preview = (page: Page, name: string) => page.getByRole('region', { name });

/** Öffnet die Vorschau des Vesuv per Tastatur (ohne Zoomen, Marker liegen beim Start dicht beieinander). */
async function openVesuviusByKeyboard(page: Page) {
  await marker(page, 'Vesuv').focus();
  await page.keyboard.press('Enter');
  await expect(preview(page, 'Vesuv')).toBeVisible();
}

test.describe('Vorschau-Karte öffnen', () => {
  test('Marker antippen; Anderen Vulkan wählen', { tag: '@layout' }, async ({ page }, info) => {
    await openMap(page, { reduceMotion: true });
    const welcome = page.getByText('Auf der Erde gibt es weit über tausend Vulkane');
    await expect(welcome).toBeVisible();

    const vesuvius = marker(page, 'Vesuv');
    await zoomInAt(page, vesuvius, 3);
    await vesuvius.click();

    const card = preview(page, 'Vesuv');
    await expect(card).toBeVisible();
    await expect(welcome).toBeHidden();
    await expect(page).toHaveURL(/\/map$/);
    await expect(mapCanvas(page)).toBeVisible();

    // Der Vesuv bleibt neben bzw. über der Vorschau-Karte sichtbar.
    await expect(vesuvius).toBeInViewport();
    const cardBox = (await card.boundingBox())!;
    const markerBox = (await vesuvius.boundingBox())!;
    const viewport = page.viewportSize()!;
    if (info.project.name === 'mobile') {
      expect(cardBox.y + cardBox.height).toBeGreaterThan(viewport.height * 0.8);
      expect(cardBox.width).toBeGreaterThan(viewport.width * 0.9);
      expect(markerBox.y + markerBox.height).toBeLessThanOrEqual(cardBox.y);
    } else {
      expect(cardBox.x).toBeGreaterThan(viewport.width / 2);
      expect(markerBox.x + markerBox.width).toBeLessThanOrEqual(cardBox.x);
    }

    await marker(page, 'Ätna').click();
    await expect(preview(page, 'Ätna')).toBeVisible();
    await expect(preview(page, 'Vesuv')).toHaveCount(0);
  });
});

test.describe('Inhalt der Vorschau-Karte', () => {
  test('Steckbrief des Vesuv; Zur Detailseite', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    await openVesuviusByKeyboard(page);
    const card = preview(page, 'Vesuv');
    await expect(card.getByRole('heading', { name: 'Vesuv' })).toBeVisible();
    for (const text of ['Italien', 'Schichtvulkan', '1.281 m', 'Schlummernd', '1944']) {
      await expect(card.getByText(text)).toBeVisible();
    }
    await expect(card.locator('svg circle').first()).toBeVisible();

    await card.getByRole('link', { name: /^Mehr erfahren/ }).click();
    await expect(page).toHaveURL(/\/volcano\/vesuvius$/);
  });

  test('Sprachwechsel bei offener Vorschau', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    await openVesuviusByKeyboard(page);

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'World map' }).click();

    const card = preview(page, 'Vesuvius');
    await expect(card).toBeVisible();
    for (const text of ['Italy', 'Stratovolcano', '1,281 m', 'Dozing']) {
      await expect(card.getByText(text)).toBeVisible();
    }
    await expect(card.getByRole('link', { name: /^Learn more/ })).toBeVisible();
    await expect(card.getByRole('button', { name: 'Close preview' })).toBeVisible();
  });
});

test.describe('Vorschau-Karte schließen', () => {
  test('Schließen per Escape, Schaltfläche und Klick ins Leere; Verschieben schließt nicht', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    const card = preview(page, 'Vesuv');

    await openVesuviusByKeyboard(page);
    await page.keyboard.press('Escape');
    await expect(card).toBeHidden();

    await openVesuviusByKeyboard(page);
    await card.getByRole('button', { name: 'Vorschau schließen' }).click();
    await expect(card).toBeHidden();

    await openVesuviusByKeyboard(page);
    const point = await emptyMapPoint(page, 0.2, 0.5);
    await page.mouse.move(point.x, point.y);
    await page.mouse.down();
    await page.mouse.move(point.x + 60, point.y + 20, { steps: 6 });
    await page.mouse.up();
    await expect(card).toBeVisible();

    const empty = await emptyMapPoint(page, 0.2, 0.5);
    await page.mouse.click(empty.x, empty.y);
    await expect(card).toBeHidden();
  });
});

test.describe('Fokusführung der Vorschau-Karte', () => {
  test('Fokus beim Öffnen und Schließen', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    const vesuvius = marker(page, 'Vesuv');
    await vesuvius.focus();
    await page.keyboard.press('Enter');

    const card = preview(page, 'Vesuv');
    await expect(card.getByRole('heading', { name: 'Vesuv' })).toBeFocused();

    await page.keyboard.press('Escape');
    await expect(card).toBeHidden();
    await expect(vesuvius).toBeFocused();
  });
});

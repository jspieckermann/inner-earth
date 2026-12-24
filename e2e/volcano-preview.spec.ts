import { expect, Page, test } from '@playwright/test';
import { NO_TOP_VOLCANO_WITHOUT_PAGE, TOP_WITHOUT_PAGE } from './support/volcanoes';
import { emptyMapPoint, mainNav, mapCanvas, marker, openMap, zoomInAt, zoomToVolcano } from './support/map';

const preview = (page: Page, name: string) => page.getByRole('region', { name });

/** Öffnet die Vorschau eines Vulkans per Tastatur (unabhängig davon, ob der Marker gerade frei liegt). */
async function openByKeyboard(page: Page, name: string) {
  await marker(page, name).focus();
  await page.keyboard.press('Enter');
  await expect(preview(page, name)).toBeVisible();
}

/** Weltkarte öffnen und auf den Vesuv zoomen, bis sein Marker einzeln zu sehen ist. */
async function openAtVesuvius(page: Page) {
  await openMap(page, { reduceMotion: true });
  await zoomToVolcano(page, 'Vesuv');
}

test.describe('Vorschau-Karte öffnen', () => {
  test('Marker antippen; Anderen Vulkan wählen', { tag: '@layout' }, async ({ page }, info) => {
    await openMap(page, { reduceMotion: true });
    const welcome = page.getByText('Auf der Erde gibt es weit über tausend Vulkane');
    await expect(welcome).toBeVisible();

    await zoomToVolcano(page, 'Vesuv');
    const vesuvius = marker(page, 'Vesuv');
    // Auf der Zoomstufe „Nah“ liegen Vesuv und Campi Flegrei einzeln und dicht beieinander.
    await zoomInAt(page, vesuvius, 7);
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

    await marker(page, 'Campi Flegrei').click();
    await expect(preview(page, 'Campi Flegrei')).toBeVisible();
    await expect(preview(page, 'Vesuv')).toHaveCount(0);
  });
});

test.describe('Inhalt der Vorschau-Karte', () => {
  test('Steckbrief des Vesuv; Zur Detailseite des Vesuv', async ({ page }) => {
    await openAtVesuvius(page);
    await openByKeyboard(page, 'Vesuv');
    const card = preview(page, 'Vesuv');
    await expect(card.getByRole('heading', { name: 'Vesuv' })).toBeVisible();
    for (const text of ['Italien', 'Schichtvulkan', '1.281 m', 'Schlummernd', '1944']) {
      await expect(card.getByText(text)).toBeVisible();
    }
    await expect(card.locator('svg circle').first()).toBeVisible();

    await card.getByRole('link', { name: /^Mehr erfahren/ }).click();
    await expect(page).toHaveURL(/\/volcano\/vesuvius$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Vesuv');
  });

  test('Startauswahl ohne fertige Seite', async ({ page }) => {
    test.skip(TOP_WITHOUT_PAGE.length === 0, NO_TOP_VOLCANO_WITHOUT_PAGE);
    // Bekannteste Vulkane: Die Vulkane der Top 50 ohne Seite (aus den Daten) liegen als einzelne Marker auf der Karte.
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    for (const volcano of TOP_WITHOUT_PAGE.slice(0, 2)) {
      const name = volcano.name.de;
      await openByKeyboard(page, name);
      const card = preview(page, name);
      await expect(card.getByText(volcano.country.de, { exact: true })).toBeVisible();
      await expect(card.getByRole('link', { name: /^Mehr erfahren/ })).toHaveCount(0);
    }
  });

  test('Zur Detailseite', async ({ page }) => {
    // Bekannteste Vulkane: Santorin liegt als einzelner Marker auf der Karte.
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    await openByKeyboard(page, 'Santorin');
    await preview(page, 'Santorin').getByRole('link', { name: /^Mehr erfahren/ }).click();
    await expect(page).toHaveURL(/\/volcano\/santorini$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Santorin');
  });

  test('Vulkan ohne Detailseite; Unterseevulkan', async ({ page }) => {
    await openAtVesuvius(page);
    await zoomInAt(page, marker(page, 'Vesuv'), 7);

    // Ischia: außerhalb der Startauswahl und ohne Detailseite, neben dem Vesuv. Nur der Kurz-Steckbrief.
    await openByKeyboard(page, 'Ischia');
    const ischia = preview(page, 'Ischia');
    for (const text of ['Italien', 'Vulkankomplex', '789 m', 'Schlafend', '1302']) {
      await expect(ischia.getByText(text)).toBeVisible();
    }
    await expect(ischia.getByRole('link', { name: /^Mehr erfahren/ })).toHaveCount(0);

    // Marsili: Unterseevulkan im Tyrrhenischen Meer, Gipfel 779 m unter dem Meeresspiegel.
    await openByKeyboard(page, 'Marsili');
    const marsili = preview(page, 'Marsili');
    await expect(marsili.getByText('Unterseevulkan')).toBeVisible();
    await expect(marsili.getByText('779 m unter dem Meeresspiegel')).toBeVisible();
    await expect(marsili.getByRole('link', { name: /^Mehr erfahren/ })).toHaveCount(0);
  });

  test('Sprachwechsel bei offener Vorschau', async ({ page }) => {
    await openAtVesuvius(page);
    await openByKeyboard(page, 'Vesuv');

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'World map' }).click();

    const card = preview(page, 'Vesuvius');
    await expect(card).toBeVisible();
    for (const text of ['Italy', 'Stratovolcano', '1,281 m', 'Dozing']) {
      await expect(card.getByText(text)).toBeVisible();
    }
    await expect(card.getByRole('button', { name: 'Close preview' })).toBeVisible();
  });
});

test.describe('Vorschau-Karte schließen', () => {
  test('Schließen per Escape, Schaltfläche und Klick ins Leere; Verschieben schließt nicht', async ({ page }) => {
    await openAtVesuvius(page);
    const card = preview(page, 'Vesuv');

    await openByKeyboard(page, 'Vesuv');
    await page.keyboard.press('Escape');
    await expect(card).toBeHidden();

    await openByKeyboard(page, 'Vesuv');
    await card.getByRole('button', { name: 'Vorschau schließen' }).click();
    await expect(card).toBeHidden();

    await openByKeyboard(page, 'Vesuv');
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
    await openAtVesuvius(page);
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

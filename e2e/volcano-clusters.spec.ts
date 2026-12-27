import { expect, Locator, Page, test } from '@playwright/test';
import {
  clusters,
  currentZoom,
  dragMap,
  effectiveOpacity,
  findCluster,
  loadingHint,
  mainNav,
  mapCanvas,
  mapItem,
  marker,
  openMap,
  singleMarkers,
  volcanoesOnMap,
  worldMap,
  zoomInAt,
  zoomToVolcano,
} from './support/map';

/** Vulkane der Startauswahl, die das GVP nicht zum Holozän zählt (Yellowstone, Kilimandscharo, Laacher See). */
const START_SELECTION_OUTSIDE_HOLOCENE = 3;

/** Anzahlen aller Gruppen, sortiert: beschreibt die Gruppenbildung unabhängig von Schlüsseln und Reihenfolge. */
const groupCounts = (page: Page) =>
  clusters(page).evaluateAll((els) => els.map((e) => Number(e.getAttribute('data-count'))).sort((a, b) => a - b));

const borderColor = (target: Locator) => target.evaluate((el) => getComputedStyle(el).borderTopColor);

test.describe('Zoomabhängige Gruppenbildung', () => {
  test('Weltansicht; Gruppe zerfällt beim Hineinzoomen; Zusammenfügen beim Herauszoomen', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    const data = (await (await page.request.get('/data/volcanoes.json')).json()) as { volcanoes: unknown[] };
    const total = data.volcanoes.length + START_SELECTION_OUTSIDE_HOLOCENE;
    expect(total).toBeGreaterThan(1000);

    await expect(worldMap(page)).toHaveAttribute('data-zoom-level', 'world');
    const startZoom = await currentZoom(page);
    const startGroups = await groupCounts(page);
    expect(startGroups.length).toBeGreaterThan(await singleMarkers(page).count());
    expect(await volcanoesOnMap(page)).toBe(total);

    // Hineinzoomen auf den Golf von Neapel: Die Gruppe Italiens zerfällt, bis Vesuv, Campi Flegrei und Ischia einzeln sind.
    await zoomToVolcano(page, 'Vesuv');
    await zoomInAt(page, marker(page, 'Vesuv'), 7);
    await expect(worldMap(page)).toHaveAttribute('data-zoom-level', 'near');
    for (const name of ['Vesuv', 'Campi Flegrei', 'Ischia']) await expect(marker(page, name)).toBeInViewport();

    // Zurück auf die Weltansicht: dieselben Gruppen wie zu Beginn.
    while (Math.floor(await currentZoom(page)) > Math.floor(startZoom)) {
      const before = await currentZoom(page);
      await page.getByRole('button', { name: 'Herauszoomen', exact: true }).click();
      await expect.poll(() => currentZoom(page)).toBeLessThan(before);
    }
    await expect.poll(() => groupCounts(page)).toEqual(startGroups);
    expect(await volcanoesOnMap(page)).toBe(total);
  });
});

test.describe('Darstellung einer Gruppe', () => {
  test('Größenstufen; Aktive Region aus der Ferne erkennbar', async ({ page }) => {
    await openMap(page);
    const small = worldMap(page).getByRole('button', { name: /^Gruppe mit ([2-9]|10) Vulkanen/ }).first();
    const large = worldMap(page).getByRole('button', { name: /^Gruppe mit (5[1-9]|[6-9]\d|1\d\d|200) Vulkanen/ }).first();
    const smallBox = (await small.boundingBox())!;
    const largeBox = (await large.boundingBox())!;
    expect(largeBox.width).toBeGreaterThan(smallBox.width + 10);

    const active = worldMap(page).getByRole('button', { name: /^Gruppe mit [\d.]+ Vulkanen, davon [\d.]+ aktiv\./ });
    const inactive = worldMap(page).getByRole('button', { name: /^Gruppe mit [\d.]+ Vulkanen, keiner davon aktiv\./ });
    const ring = await borderColor(active.first());
    expect(ring).not.toBe('rgba(0, 0, 0, 0)');
    expect(await borderColor(inactive.first())).toBe('rgba(0, 0, 0, 0)');
    // Alle Gruppen mit aktivem Vulkan tragen denselben Ring, alle anderen keinen.
    expect(new Set(await active.evaluateAll((els) => els.map((e) => getComputedStyle(e).borderTopColor)))).toEqual(
      new Set([ring]),
    );
  });
});

test.describe('Vorschau einer Gruppe', () => {
  test('Überfahren einer Gruppe; Gruppe ohne Vulkan der Startauswahl', async ({ page }) => {
    // WebGL läuft in Software; im vollen Lauf reichen 30 s nicht immer.
    test.setTimeout(60_000);
    await openMap(page, { reduceMotion: true });

    // Indonesien liegt beim Start auf der Rückseite: Globus per Ziehen nach Osten drehen.
    await dragMap(page, 0.85, 0.15);
    const indonesia = mapItem(page, await findCluster(page, 'bekanntester: Krakatau'));
    const group = indonesia.getByRole('button');

    // Escape schließt die Vorschau, der Fokus bleibt.
    const famous = indonesia.getByText('bekanntester: Krakatau');
    await page.keyboard.press('Escape');
    await expect(famous).toBeHidden();
    await expect(group).toBeFocused();

    await group.hover();
    await expect(indonesia.getByText(/^[\d.]+ Vulkane$/)).toBeVisible();
    await expect(indonesia.getByText(/^davon [\d.]+ aktiv · bekanntester: Krakatau$/)).toBeVisible();
    await page.mouse.move(5, 5);
    await expect(famous).toBeHidden();

    const plain = mapItem(page, await findCluster(page, 'bekanntester', { without: true }));
    await expect(plain.getByText(/^[\d.]+ Vulkane$/)).toBeVisible();
    await expect(plain.getByText(/^(davon [\d.]+ aktiv|keiner davon aktiv)$/)).toBeVisible();
  });
});

test.describe('Gruppe per Klick auflösen', () => {
  test('Gruppe antippen', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    const iceland = mapItem(page, await findCluster(page, 'bekanntester: Eyjafjallajökull'));
    const count = Number(await iceland.getByRole('button').getAttribute('data-count'));
    const before = await currentZoom(page);
    await iceland.getByRole('button').click();

    await expect(iceland).toHaveCount(0);
    expect(await currentZoom(page)).toBeGreaterThan(before);
    // An der Stelle der Gruppe (jetzt in der Bildmitte) liegen mehrere kleinere Gruppen oder einzelne Vulkane.
    const viewport = page.viewportSize()!;
    const near = await worldMap(page)
      .locator('[data-key]')
      .evaluateAll(
        (hosts, { w, h }) =>
          hosts.filter((el) => {
            const r = el.getBoundingClientRect();
            return Math.hypot(r.x + r.width / 2 - w / 2, r.y + r.height / 2 - h / 2) < 250;
          }).length,
        { w: viewport.width, h: viewport.height },
      );
    expect(near).toBeGreaterThanOrEqual(2);
    expect(near).toBeLessThanOrEqual(count);
  });

  test('Auflösen per Tastatur', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    const key = await findCluster(page, 'bekanntester: Vesuv');
    const before = await currentZoom(page);
    await page.keyboard.press('Enter');

    await expect(mapItem(page, key)).toHaveCount(0);
    expect(await currentZoom(page)).toBeGreaterThan(before);
    const focused = worldMap(page).locator('[data-key] button:focus');
    await expect(focused).toHaveCount(1);
    await expect(focused).toHaveAccessibleName(/^Gruppe mit |, (Aktiv|Schlummernd|Schlafend)$/);
    await expect(focused).toBeInViewport();
  });
});

test.describe('Auffächern übereinanderliegender Vulkane', () => {
  test('Auffächern', async ({ page }) => {
    // Testdaten: drei Vulkane an fast derselben Stelle im Atlantik (in den echten Daten gibt es keinen solchen Fall).
    const record = (n: number, lng: number, lat: number) => ({
      id: `testberg-${n}`,
      gvp: 990000 + n,
      name: `Testberg ${n}`,
      country: 'Portugal',
      coordinates: [lng, lat],
      elevation: 500,
      type: 'shield',
      status: 'sleeping',
      lastEruption: null,
    });
    await page.route('**/data/volcanoes.json', (route) =>
      route.fulfill({
        json: {
          meta: {},
          countries: { Portugal: { de: 'Portugal', en: 'Portugal' } },
          volcanoes: [record(1, -30, 40), record(2, -30.0004, 40.0002), record(3, -29.9997, 39.9998)],
        },
      }),
    );
    await openMap(page, { reduceMotion: true });

    const group = worldMap(page).getByRole('button', {
      name: 'Gruppe mit 3 Vulkanen an fast derselben Stelle, keiner davon aktiv. Auffächern',
    });
    await group.click();
    for (const n of [1, 2, 3]) await expect(marker(page, `Testberg ${n}`)).toBeInViewport();
    await expect(worldMap(page).locator('.volcano-spread-lines')).toHaveCount(1);
    const boxes = await Promise.all([1, 2, 3].map((n) => marker(page, `Testberg ${n}`).boundingBox()));
    expect(new Set(boxes.map((b) => `${Math.round(b!.x)}/${Math.round(b!.y)}`)).size).toBe(3);

    await marker(page, 'Testberg 2').click();
    await expect(page.getByRole('region', { name: 'Testberg 2' })).toBeVisible();

    // Escape schließt zuerst die Vorschau-Karte, dann das Auffächern.
    await page.keyboard.press('Escape');
    await expect(page.getByRole('region', { name: 'Testberg 2' })).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(marker(page, 'Testberg 1')).toHaveCount(0);
    await expect(worldMap(page).locator('.volcano-spread-lines')).toHaveCount(0);
    await expect(group).toBeVisible();
  });
});

test.describe('Gruppen barrierefrei bedienbar', () => {
  test('Screenreader-Name einer Gruppe; Sprachwechsel', async ({ page }) => {
    await openMap(page);
    const group = mapItem(page, await findCluster(page, 'bekanntester: Vesuv'));
    await expect(group.getByRole('button')).toHaveAccessibleName(
      /^Gruppe mit [\d.]+ Vulkanen, (davon [\d.]+ aktiv|keiner davon aktiv)\. Hineinzoomen$/,
    );
    const box = (await group.getByRole('button').boundingBox())!;
    expect(box.width).toBeGreaterThanOrEqual(24);
    expect(box.height).toBeGreaterThanOrEqual(24);

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'World map' }).click();
    await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
    await expect(loadingHint(page)).toHaveCount(0);

    const english = mapItem(page, await findCluster(page, 'best known: Vesuvius'));
    await expect(english.getByRole('button')).toHaveAccessibleName(
      /^Group of [\d,]+ volcanoes, ([\d,]+ of them active|none of them active)\. Zoom in$/,
    );
    await expect(english.getByText(/^([\d,]+ of them active|none of them active) · best known: Vesuvius$/)).toBeVisible();
  });
});

test.describe('Gruppen barrierefrei bedienbar', () => {
  test('Fokus auf eine Gruppe auf der Rückseite des Globus', async ({ page }) => {
    await openMap(page, { reduceMotion: true });
    // Von der Karte aus führt Tab zum westlichsten Element (an der Datumsgrenze), das beim Start hinter dem Globus liegt.
    const first = worldMap(page).locator('[data-key]').first().getByRole('button');
    await expect.poll(() => effectiveOpacity(first)).toBe(0);
    await mapCanvas(page).focus();
    await page.keyboard.press('Tab');
    const focused = worldMap(page).locator('[data-key] button:focus');
    await expect(focused).toHaveAccessibleName(/^Gruppe mit |, (Aktiv|Schlummernd|Schlafend)$/);
    await expect.poll(() => effectiveOpacity(focused)).toBe(1);
    await expect(focused).toBeInViewport();
  });
});

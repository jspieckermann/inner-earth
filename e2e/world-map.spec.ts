import { expect, Locator, Page, test } from '@playwright/test';
import {
  clusters,
  currentZoom,
  loadingHint,
  mainNav,
  mapCanvas,
  marker,
  openMap,
  openOptions,
  optionsButton,
  optionsPanel,
  showAllSwitch,
  singleMarkers,
  worldMap,
} from './support/map';

const map = worldMap;

const RELIEF_TILES = '**/data/globe/**';
const RELIEF_TILE_PATH = /\/data\/globe\/\d+\/\d+\/\d+\.webp$/;
const attribution = (page: Page) => page.locator('.maplibregl-ctrl-attrib');
const glow = (page: Page) => page.locator('app-globe-glow');
const preview = (page: Page, name: string) => page.getByRole('region', { name, exact: true });

/** Zoomt einmal per Schaltfläche hinein und wartet auf die neue Zoomstufe. */
async function zoomInOnce(page: Page): Promise<void> {
  const before = await currentZoom(page);
  await page.getByRole('button', { name: 'Hineinzoomen', exact: true }).click();
  await expect.poll(() => currentZoom(page)).toBeGreaterThan(before);
}

/** Öffnet die Vorschau-Karte per Tastatur (benachbarte Marker können sich beim Klicken überlappen). */
async function openPreview(page: Page, name: string): Promise<void> {
  await marker(page, name).focus();
  await page.keyboard.press('Enter');
  await expect(preview(page, name)).toBeVisible();
}

/** Die Quellenangabe überschneidet sich mit keinem der Elemente. */
async function expectAttributionClearOf(page: Page, others: Record<string, Locator>): Promise<void> {
  for (const [name, other] of Object.entries(others)) {
    await expect(other).toBeVisible();
    // Wiederholt prüfen: Die Quellenangabe bricht beim Zuschalten von Ebenen neu um.
    await expect
      .poll(
        async () => {
          const a = (await attribution(page).boundingBox())!;
          const b = (await other.boundingBox())!;
          return a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
        },
        { message: `Quellenangabe überdeckt ${name}` },
      )
      .toBe(false);
  }
}

test.describe('Weltkarte', () => {
  test('füllt den Inhaltsbereich, zeigt Vulkane als Marker und bietet keine flache Karte an', { tag: '@layout' }, async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    const canvas = mapCanvas(page);
    await expect(canvas).toBeVisible();
    const box = await page.locator('main').boundingBox();
    const canvasBox = await canvas.boundingBox();
    expect(canvasBox!.width).toBeCloseTo(box!.width, 0);
    expect(canvasBox!.height).toBeCloseTo(box!.height, 0);

    // Startmodus „Bekannteste Vulkane“: einzelne Marker, keine Gruppen.
    await expect(singleMarkers(page).first()).toBeAttached();
    expect(await singleMarkers(page).count()).toBeGreaterThan(1);
    await expect(page.getByRole('button', { name: 'Flache Karte' })).toHaveCount(0);
    await expect(page.getByText('Natural Earth')).toBeVisible();
  });

  test('zoomt per Schaltfläche', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
    const before = Number(await map(page).getAttribute('data-zoom'));
    await page.getByRole('button', { name: 'Hineinzoomen', exact: true }).click();
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeGreaterThan(before);
    const zoomed = Number(await map(page).getAttribute('data-zoom'));
    await page.getByRole('button', { name: 'Herauszoomen', exact: true }).click();
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeLessThan(zoomed);
  });

  test('Globus bleibt beim Herauszoomen und am Pol in erkennbarer Größe', async ({ page }) => {
    // WebGL läuft in Software; im vollen Lauf reichen 30 s nicht immer.
    test.setTimeout(60_000);
    await openMap(page, { allVolcanoes: false });
    const width = async () => (await glow(page).boundingBox())!.width;
    const start = await width();
    const box = (await mapCanvas(page).boundingBox())!;
    const center = { x: box.x + box.width / 2, y: box.y + box.height / 2 };
    await page.mouse.move(center.x, center.y);
    await expect(async () => {
      await page.mouse.wheel(0, 1000);
      expect(await width()).toBeLessThan(start * 0.35);
    }).toPass({ timeout: 15_000 });
    await page.mouse.wheel(0, 2000);
    // Bis über den Pol hinaus gezogen
    await page.mouse.down();
    await page.mouse.move(center.x, center.y + 250, { steps: 8 });
    await page.mouse.up();
    await expect.poll(async () => Math.abs((await width()) / start - 1 / 3)).toBeLessThan(0.02);
  });

  test('ist per Tastatur bedienbar', async ({ page }) => {
    // WebGL läuft in Software; im vollen Lauf reichen 30 s nicht immer.
    test.setTimeout(60_000);
    await openMap(page, { allVolcanoes: false });
    const canvas = mapCanvas(page);
    await canvas.focus();
    await expect(canvas).toBeFocused();
    const before = Number(await map(page).getAttribute('data-zoom'));
    await page.keyboard.press('+');
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeGreaterThan(before);
  });

  test('Willkommenstext mit Hinweis auf die Marker lässt sich für die Sitzung schließen', async ({ page }) => {
    await openMap(page, { allVolcanoes: false });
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

test.describe('Laden der Vulkandaten', () => {
  test('Langsames Netz', async ({ page }) => {
    // Die Antwort wird zurückgehalten, bis der Test sie freigibt. Geladen wird erst mit „Alle Vulkane“.
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route('**/data/volcanoes.json', async (route) => {
      await held;
      await route.continue().catch(() => undefined);
    });
    await openMap(page, { allVolcanoes: false });
    await openOptions(page);
    await showAllSwitch(page).check();
    await expect(loadingHint(page)).toHaveText('Vulkane werden geladen …');

    const before = Number(await map(page).getAttribute('data-zoom'));
    await page.getByRole('button', { name: 'Hineinzoomen', exact: true }).click();
    await expect.poll(async () => Number(await map(page).getAttribute('data-zoom'))).toBeGreaterThan(before);

    release();
    await expect(loadingHint(page)).toHaveCount(0, { timeout: 15_000 });
    await expect(clusters(page).first()).toBeAttached();
  });
  // „Daten nicht erreichbar“ prüft volcano-display-mode.spec.ts (Laden aller Vulkane bei Bedarf).
});

test.describe('Relief lädt nach', () => {
  // Deckt auch „Realistische Erdoberfläche“ ab: Die Kacheln kommen nur vom eigenen Server.
  test('Langsames Netz', async ({ page, baseURL }) => {
    const foreign: string[] = [];
    page.context().on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith('http') && url.origin !== new URL(baseURL!).origin) foreign.push(request.url());
    });
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    let requested = 0;
    await page.route(RELIEF_TILES, async (route) => {
      requested++;
      await held;
      await route.continue().catch(() => undefined);
    });

    // Die Kacheln sind noch zurückgehalten: Die Karte ist trotzdem fertig und bedienbar.
    await openMap(page, { reduceMotion: true, allVolcanoes: false, relief: true });
    await expect.poll(() => requested).toBeGreaterThan(0);
    await zoomInOnce(page);
    await openPreview(page, 'Vesuv');

    const tile = page.waitForResponse((response) => RELIEF_TILE_PATH.test(response.url()));
    release();
    const response = await tile;
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('image/webp');
    await expect(map(page)).toHaveAttribute('data-status', 'ready');
    await expect(preview(page, 'Vesuv')).toBeVisible();
    expect(foreign).toEqual([]);
  });

  test('Relief nicht erreichbar', async ({ page }) => {
    // Teils Verbindungsabbruch, teils 404: MapLibre meldet beides auf verschiedenen Wegen.
    let blocked = 0;
    await page.route(RELIEF_TILES, (route) =>
      blocked++ % 2 === 0 ? route.abort() : route.fulfill({ status: 404, body: '' }),
    );
    await openMap(page, { reduceMotion: true, allVolcanoes: false, relief: true });
    await expect.poll(() => blocked).toBeGreaterThan(1);
    await zoomInOnce(page);
    await openPreview(page, 'Vesuv');
    await expect(map(page)).toHaveAttribute('data-status', 'ready');
    await expect(mapCanvas(page)).toBeVisible();
    await expect(page.getByText('Die Karte kann')).toHaveCount(0);
    // Kein Hinweis auf der Karte: Der Statusabsatz steht immer bereit, bleibt aber leer.
    await expect(map(page).getByRole('status')).toHaveText('');
  });
});

test.describe('Quellenangabe auf der Karte', () => {
  test('Quellenangabe sichtbar; Quellen des Reliefs', { tag: '@layout' }, async ({ page }) => {
    await openMap(page, { reduceMotion: true, allVolcanoes: false, relief: true });
    for (const source of ['Natural Earth', 'NOAA, USGS', 'NASA']) {
      await expect(attribution(page).getByRole('link', { name: source })).toBeVisible();
    }
    const controls = {
      Kartenoptionen: optionsButton(page),
      Hineinzoomen: page.getByRole('button', { name: 'Hineinzoomen', exact: true }),
      Herauszoomen: page.getByRole('button', { name: 'Herauszoomen', exact: true }),
    };
    const welcome = { Willkommenstext: page.getByRole('region', { name: 'Willkommen bei Inside Earth' }) };

    // Mit Ebenen ist die Quellenangabe am längsten.
    await openOptions(page);
    await page.getByRole('switch', { name: 'Tektonische Platten' }).check();
    await page.getByRole('switch', { name: 'Pazifischer Feuerring' }).check();
    await expect(attribution(page)).toContainText('PB2002');
    await optionsButton(page).click();
    await expect(optionsPanel(page)).toBeHidden();
    await expectAttributionClearOf(page, { ...controls, ...welcome });

    await openPreview(page, 'Vesuv');
    await expectAttributionClearOf(page, { ...controls, 'Vorschau-Karte': preview(page, 'Vesuv') });
  });
});

test.describe('Atmosphäre und Sternenhintergrund', () => {
  test('Globus im Überblick; Flache Darstellung', async ({ page }) => {
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    await expect(glow(page)).toBeVisible();
    await expect(glow(page)).toHaveAttribute('aria-hidden', 'true');
    await expect(map(page)).toHaveCSS('background-image', /stars.*\.svg/);

    while ((await currentZoom(page)) < 5.5) await zoomInOnce(page);
    await expect(glow(page)).toHaveCount(0);
  });
});

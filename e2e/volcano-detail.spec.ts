import AxeBuilder from '@axe-core/playwright';
import { expect, Locator, Page, test } from '@playwright/test';
import { DETAIL_PAGE_IDS } from '../src/app/core/volcanoes/detail-pages';
import { TOP_VOLCANOES } from '../src/app/core/volcanoes/famous-volcanoes';
import { mainNav, marker, openMap, openOptions, optionsPanel, showAllSwitch } from './support/map';

const SECTIONS_DE = [
  'Steckbrief',
  'Das Wichtigste in 30 Sekunden',
  'Entstehung',
  'Aufbau',
  'Ausbruchsgeschichte',
  'Berühmter Ausbruch',
  'Vulkan & Mensch',
  'Heute',
  'Besuchen',
  'Wusstest du?',
  'Quellen',
];
const SECTIONS_EN = [
  'Profile',
  'The essentials in 30 seconds',
  'How it formed',
  'Structure',
  'Eruption history',
  'Famous eruption',
  'Volcano & people',
  'Today',
  'Visiting',
  'Did you know?',
  'Sources',
];

const section = (page: Page, name: string) => page.getByRole('region', { name, exact: true });
const sectionHeadings = (page: Page) => page.getByRole('heading', { level: 2 });
const tectonicPlates = (page: Page) =>
  page.locator('app-map-layer-panel').getByRole('switch', { name: 'Tektonische Platten' });

async function openSantorini(page: Page): Promise<void> {
  await page.goto('/volcano/santorini');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Santorin');
}

test.describe('Detailseite aufrufen', () => {
  test('Aus der Vorschau-Karte; Zurück zur Karte', async ({ page }) => {
    await openMap(page, { reduceMotion: true, allVolcanoes: false });

    // Ebene „Tektonische Platten“ zuschalten; Anzeigemodus bleibt „Bekannteste Vulkane“.
    await openOptions(page);
    await tectonicPlates(page).check();
    await page.keyboard.press('Escape');
    await expect(optionsPanel(page)).toBeHidden();

    // Santorin gehört zur Startauswahl und liegt als einzelner Marker auf der Karte.
    await marker(page, 'Santorin').focus();
    await page.keyboard.press('Enter');
    await page.getByRole('region', { name: 'Santorin' }).getByRole('link', { name: /^Mehr erfahren/ }).click();

    await expect(page).toHaveURL(/\/volcano\/santorini$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Santorin');
    await expect(mainNav(page).locator('[aria-current]')).toHaveCount(0);

    await page.getByRole('link', { name: 'Zurück zur Weltkarte' }).first().click();
    await expect(page).toHaveURL(/\/map$/);
    await openOptions(page);
    await expect(tectonicPlates(page)).toBeChecked();
    await expect(showAllSwitch(page)).not.toBeChecked();
  });
});

test.describe('Fester Aufbau', () => {
  test('Abschnitte vollständig; Kopfbild mit Nachweis; Steckbrief Santorin; Titel der Detailseite', async ({ page }) => {
    await openSantorini(page);
    await expect(page).toHaveTitle('Santorin · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText(SECTIONS_DE);
    await expect(page.getByText('Dieser Bereich entsteht gerade.')).toHaveCount(0);
    // Keine eigene Inhaltsübersicht.
    await expect(page.getByRole('navigation', { name: 'Auf dieser Seite' })).toHaveCount(0);

    // Kopfbereich
    await expect(page.getByRole('img', { name: /^Santorin aus der Raumstation fotografiert/ })).toBeVisible();
    await expect(page.getByText(/^Bild: NASA Johnson Space Center/)).toBeVisible();
    await expect(page.getByRole('paragraph').filter({ hasText: /^Griechenland$/ })).toBeVisible();
    await expect(page.getByText(/^Die ringförmig angeordneten Inseln bilden den Rand/)).toBeVisible();

    // Steckbrief
    const profile = section(page, 'Steckbrief');
    for (const text of ['Caldera', '367 m', 'Schlummernd', '1950', '36,40° N, 25,40° O']) {
      await expect(profile.getByText(text, { exact: true })).toBeVisible();
    }
    await expect(profile.getByText(/Afrikanische Platte unter die Ägäische Platte abtaucht/)).toBeVisible();

    // „Das Wichtigste in 30 Sekunden“ 3–5, „Wusstest du?“ 2–3 Einträge.
    const essentials = await section(page, 'Das Wichtigste in 30 Sekunden').getByRole('listitem').count();
    expect(essentials).toBeGreaterThanOrEqual(3);
    expect(essentials).toBeLessThanOrEqual(5);
    const facts = await section(page, 'Wusstest du?').getByRole('listitem').count();
    expect(facts).toBeGreaterThanOrEqual(2);
    expect(facts).toBeLessThanOrEqual(3);
  });
});

test.describe('Entstehung mit Mini-Karte', () => {
  test('Mini-Karte Ägäis', async ({ page }) => {
    await openSantorini(page);
    const map = section(page, 'Entstehung').getByRole('img', {
      name: /Afrikanische Platte taucht südlich von Kreta nach Norden unter die Ägäische Platte ab/,
    });
    await expect(map).toBeVisible();
    for (const label of ['Ägäische Platte', 'Afrikanische Platte', 'Santorin', 'Kreta', '100 km']) {
      await expect(map.getByText(label, { exact: true })).toBeAttached();
    }
    await expect(section(page, 'Entstehung').getByRole('listitem')).toHaveText([
      'Subduktionszone',
      'Vulkanbogen',
      'Vulkan',
      'weitere Plattengrenze',
    ]);
  });
});

test.describe('Beschrifteter Querschnitt', () => {
  test('Querschnitt aus Vorlage; Teil per Tastatur wählen', async ({ page }) => {
    await openSantorini(page);
    const structure = section(page, 'Aufbau');
    const parts = structure.getByRole('group', { name: 'Teil des Querschnitts wählen' });
    // Teile der Caldera-Vorlage, ergänzt um die Kameni-Inseln, in fester Reihenfolge.
    const names = ['Magmakammer', 'Schlot', 'Caldera', 'Calderawand', 'Kameni-Inseln', 'Meer'];
    await expect(parts.getByRole('button')).toHaveCount(names.length);
    for (const [i, name] of names.entries()) await expect(parts.getByRole('button').nth(i)).toHaveAccessibleName(name);
    await expect(structure.getByText('Höhen stark überhöht, nicht maßstabsgetreu')).toBeVisible();
    // Ohne Wahl ist der erste Teil gewählt.
    await expect(parts.getByRole('button', { pressed: true })).toHaveCount(1);

    const chamber = parts.getByRole('button', { name: 'Magmakammer' });
    const caldera = parts.getByRole('button', { name: 'Caldera', exact: true });
    await caldera.focus();
    await page.keyboard.press('Enter');
    await expect(caldera).toHaveAttribute('aria-pressed', 'true');

    await chamber.focus();
    await page.keyboard.press('Space');
    await expect(chamber).toHaveAttribute('aria-pressed', 'true');
    await expect(caldera).toHaveAttribute('aria-pressed', 'false');
    // Hervorhebung im Bild (gestrichelter heller Umriss) und Erklärung.
    await expect(section(page, 'Aufbau').locator('path[data-highlight]')).toHaveAttribute(
      'd',
      (await section(page, 'Aufbau').locator('path[data-part="magma"]').getAttribute('d'))!,
    );
    await expect(section(page, 'Aufbau').getByText(/^In wenigen Kilometern Tiefe sammelt sich/)).toBeVisible();
  });
});

/** Querschnitt und Mini-Karte: Reliefbild (ohne eigenen Namen, `alt=""`) und das SVG mit Namen darüber. */
const GRAPHICS = [
  { heading: 'Aufbau', svgName: /Santorin/, file: 'cross-section' },
  { heading: 'Entstehung', svgName: /Ägäische Platte/, file: 'map' },
] as const;

/** Bild des Abschnitts, ins Sichtfeld gescrollt (es lädt verzögert) und fertig geladen. */
async function loadedImage(page: Page, heading: string): Promise<Locator> {
  const image = section(page, heading).locator('img');
  await image.scrollIntoViewIfNeeded();
  await expect.poll(() => image.evaluate((img: HTMLImageElement) => (img.complete ? img.naturalWidth : 0))).toBeGreaterThan(0);
  return image;
}

/** Die vom Browser aus `srcset` gewählte Bilddatei. */
const currentSrc = (image: Locator) => image.evaluate((img: HTMLImageElement) => img.currentSrc);

test.describe('Realistische Bilder aus den Daten der Seite', () => {
  test(
    'Bild und Umriss passen zusammen: beide Bilder laden deckungsgleich, ohne fremde Server',
    { tag: '@layout' },
    async ({ page, baseURL }) => {
      const foreign: string[] = [];
      page.on('request', (request) => {
        const url = new URL(request.url());
        if (url.protocol.startsWith('http') && url.origin !== new URL(baseURL!).origin) foreign.push(url.href);
      });
      await openSantorini(page);

      for (const { heading, svgName, file } of GRAPHICS) {
        const image = await loadedImage(page, heading);
        await expect(image).toHaveJSProperty('alt', '');
        expect(await currentSrc(image)).toMatch(new RegExp(`/images/volcanoes/santorini/${file}-\\d+\\.webp$`));
        const overlay = section(page, heading).getByRole('img', { name: svgName });
        const [picture, svg] = [(await image.boundingBox())!, (await overlay.boundingBox())!];
        for (const key of ['x', 'y', 'width', 'height'] as const) {
          expect(Math.abs(picture[key] - svg[key]), `${file}: ${key}`).toBeLessThan(1);
        }
      }
      expect(foreign).toEqual([]);
    },
  );

  // Die Dateiwahl hängt von Breite und Pixeldichte ab; beides ist hier fest vorgegeben, ein Lauf genügt.
  for (const { screen, viewport, deviceScaleFactor, widths } of [
    { screen: 'Smartphone', viewport: { width: 375, height: 812 }, deviceScaleFactor: 1, widths: [800, 640] },
    { screen: 'großer Bildschirm', viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, widths: [1600, 1280] },
  ]) {
    test.describe(screen, () => {
      test.use({ viewport, deviceScaleFactor });

      test(`Neuer Vulkan: beide Bilder in der Größe für ${screen}`, async ({ page }) => {
        await openSantorini(page);
        for (const [i, { heading, file }] of GRAPHICS.entries()) {
          const image = await loadedImage(page, heading);
          expect(await currentSrc(image)).toContain(`/santorini/${file}-${widths[i]}.webp`);
        }
      });
    });
  }
});

test.describe('Wissens-Brücken, Heute und Quellen', () => {
  test('Brücke Caldera; Stand und Überwachungsstelle; Quellen zugeklappt; Quellen Santorin', async ({
    page,
  }) => {
    await openSantorini(page);

    // Wissens-Brücken: mindestens zwei, die zur Caldera verlinkt auf den Abschnitt in „Vulkantypen“.
    const bridges = page.getByText(/^Mehr verstehen: /);
    await expect.poll(() => bridges.count()).toBeGreaterThanOrEqual(2);
    const topic = page.getByRole('link', { name: 'Thema: Vulkantypen' });
    await expect(topic).toHaveAttribute('href', '/knowledge/volcano-types#caldera');

    const today = section(page, 'Heute');
    await expect(today.getByText('Stand: 17. Dezember 2026')).toBeVisible();
    await expect(today.getByText(/Aktuelle Warnungen findest du bei der Überwachungsstelle und den Behörden/)).toBeVisible();
    const monitoring = today.getByRole('link', { name: /ISMOSAV/ });
    await expect(monitoring).toHaveAttribute('href', /^https:\/\//);
    await expect(monitoring).toHaveAttribute('target', '_blank');

    // Quellen: zu Beginn zugeklappt, Überschrift, Anzahl und Datum sichtbar.
    const sources = section(page, 'Quellen');
    const toggle = sources.locator('summary');
    await expect(toggle).toContainText('9 Einträge · Zuletzt geprüft: 17. Dezember 2026');
    await expect(sources.getByText(/Global Volcanism Program/)).toBeHidden();
    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(sources.getByText(/Global Volcanism Program/)).toBeVisible();
    await expect(sources.getByRole('link', { name: /^Kopfbild: Santorin/ })).toHaveAttribute('target', '_blank');
    await expect(sources.getByText(/^Lizenz: /).first()).toBeVisible();
    // Plattengrenzen der Mini-Karte: Lizenz verlinkt.
    await expect(sources.getByRole('link', { name: /ODC-BY 1\.0/ })).toHaveAttribute(
      'href',
      'https://opendatacommons.org/licenses/by/1-0/',
    );
    await expect(sources.getByText('Natural Earth', { exact: false }).first()).toBeVisible();
    await expect(sources.getByText('Eigene Illustration, Inside Earth')).toBeVisible();

    // Per Zeiger wieder zuklappen.
    await toggle.click();
    await expect(sources.getByText(/Global Volcanism Program/)).toBeHidden();
  });
});

test.describe('Wissens-Brücken in einen Abschnitt', () => {
  test('Brücke in einen Abschnitt; Aus der Mitte einer Seite in einen Abschnitt', async ({ page }) => {
    await page.goto('/volcano/yellowstone');
    const bridge = page.getByRole('link', { name: 'Thema: Plattentektonik' }).first();
    // Der Hauptinhalt scrollt in sich, nicht das Fenster.
    await bridge.evaluate((link) => link.scrollIntoView({ block: 'start' }));
    expect(await page.getByRole('main').evaluate((main) => main.scrollTop)).toBeGreaterThan(200);

    await bridge.click();
    await expect(page).toHaveURL(/\/knowledge\/how-volcanoes-form#hotspots$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Wie entsteht ein Vulkan?');
    const title = page.getByRole('heading', { level: 2, name: 'Über einem Hotspot' });
    await expect(title).toBeFocused();
    await expect(title).toBeInViewport();
  });

  for (const { scenario, volcano, topic, path, chapter, section: target } of [
    {
      scenario: 'Brücke Caldera',
      volcano: 'santorini',
      topic: 'Vulkantypen',
      path: '/knowledge/volcano-types#caldera',
      chapter: 'Vulkantypen',
      section: 'Caldera und Supervulkan: der eingestürzte Riese',
    },
    {
      scenario: 'Brücke zur Ausbruchsstärke',
      volcano: 'taupo',
      topic: 'Ausbruchsstärke',
      path: '/knowledge/how-volcanoes-erupt#eruption-size',
      chapter: 'Wie ein Vulkan ausbricht',
      section: 'Wie stark ist ein Ausbruch?',
    },
  ]) {
    test(scenario, async ({ page }) => {
      await page.goto(`/volcano/${volcano}`);
      await page.getByRole('link', { name: `Thema: ${topic}` }).click();
      await expect(page).toHaveURL((url) => url.pathname + url.hash === path);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(chapter);
      const title = page.getByRole('heading', { level: 2, name: target });
      await expect(title).toBeFocused();
      await expect(title).toBeInViewport();
    });
  }

  test('Thema ohne Kapitel', async ({ page }) => {
    await page.goto('/volcano/agung');
    const topic = page.getByText('Thema: Vulkanüberwachung (Artikel folgt)');
    await expect(topic).toBeVisible();
    await expect(topic.getByRole('link')).toHaveCount(0);
    await expect(page.getByRole('link', { name: /Vulkanüberwachung/ })).toHaveCount(0);
  });
});

test.describe('Ausbruchsgeschichte', () => {
  test('Zeitleiste Santorin (deutsch)', async ({ page }) => {
    await openSantorini(page);
    const entries = section(page, 'Ausbruchsgeschichte').getByRole('listitem');
    await expect(entries.first()).toContainText('um 1600 v. Chr.');
    await expect(entries.last()).toContainText('1950');
  });
});

test.describe('Zweisprachiger Inhalt', () => {
  test('Sprachwechsel auf der Detailseite; Zeitleiste Santorin; Titel der Detailseite', async ({ page }) => {
    await openSantorini(page);
    await expect(page).toHaveTitle('Santorin · Inside Earth');

    // Sprache in den Einstellungen umstellen und ohne Neuladen zurück zur Detailseite.
    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await page.goBack();

    await expect(page).toHaveURL(/\/volcano\/santorini$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Santorini');
    await expect(page).toHaveTitle('Santorini · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText(SECTIONS_EN);
    await expect(page.getByRole('link', { name: 'Back to world map' }).first()).toBeVisible();

    const entries = section(page, 'Eruption history').getByRole('listitem');
    await expect(entries.first()).toContainText('c. 1600 BCE');
    await expect(entries.last()).toContainText('1950');
    await expect(section(page, 'Profile').getByText('36.40° N, 25.40° E', { exact: true })).toBeVisible();
    await expect(section(page, 'Sources').locator('summary')).toContainText('9 entries · Last checked: December 17, 2026');
  });
});

/**
 * Stichprobe für die vollständige Prüfung (mit axe) auf Tablet und Smartphone.
 * Jede genutzte Querschnitt-Vorlage und jedes Material kommt mindestens einmal vor:
 * - santorini: Vorlage caldera; Meer im Kessel, Meeresspiegel (deckt auch Wasser als See ab)
 * - eyjafjallajokull: Vorlage stratovolcano; Eis, längster Name
 * - reykjanes: Vorlage volcanic-field; gestrichelte Grenze ohne Pfeile, viele Teile
 * - kilauea: Vorlage shield; Meer nur auf einer Seite, Hotspot mit Spur auf der Mini-Karte
 * - novarupta: Vorlage lava-dome
 * Pflege: Nutzt eine neue Seite eine Vorlage oder ein Material, das hier noch fehlt,
 * kommt sie beim E2E-Schritt ihres Pakets in die Stichprobe.
 */
const LAYOUT_SAMPLES = ['santorini', 'eyjafjallajokull', 'reykjanes', 'kilauea', 'novarupta'];

/** Sammelt Konsolenfehler und nicht abgefangene Fehler der Seite. */
function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });
  page.on('pageerror', (err) => errors.push(err.message));
  return errors;
}

/** Direktaufruf: Hauptüberschrift und fertiger Inhalt. */
async function openDetailPage(page: Page, id: string): Promise<void> {
  await page.goto(`/volcano/${id}`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.getByText('Dieser Bereich entsteht gerade.')).toHaveCount(0);
  await expect(page.getByRole('heading', { level: 2, name: 'Quellen' })).toBeAttached();
  await expect(page.getByRole('img').first()).toBeVisible();
}

async function expectNoAxeViolations(page: Page): Promise<void> {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(', ')}`)).toEqual([]);
}

async function expectNoHorizontalScroll(page: Page, id: string): Promise<void> {
  const overflow = await page.evaluate(() => {
    const main = document.querySelector('main')!;
    const doc = document.documentElement;
    return { doc: doc.scrollWidth - doc.clientWidth, main: main.scrollWidth - main.clientWidth };
  });
  expect(overflow, `/volcano/${id} scrollt waagrecht`).toEqual({ doc: 0, main: 0 });
}

test.describe('Browserprüfung jeder Detailseite', () => {
  // Datengetrieben über die Liste fertiger Seiten: Jede neue Seite ist ohne neuen Testcode abgedeckt.
  // Inhaltliche Details prüft die Qualitätsprüfung der Werkstatt (Unit-Tests).
  // Ein Test je Seite: Seiten laufen parallel, und ein Fehler verdeckt die übrigen Seiten nicht.
  for (const id of DETAIL_PAGE_IDS) {
    test(`Desktop /volcano/${id}: Direktaufruf, Überschrift, keine Konsolenfehler, axe, kein waagrechtes Scrollen`, async ({
      page,
    }) => {
      const errors = collectErrors(page);
      await openDetailPage(page, id);
      await expectNoAxeViolations(page);
      await expectNoHorizontalScroll(page, id);
      expect(errors).toEqual([]);
    });

    // Seiten der Stichprobe prüft der vollständige Lauf unten auch auf dem Smartphone.
    if (LAYOUT_SAMPLES.includes(id)) continue;
    test(
      `Waagrechtes Scrollen auf dem Smartphone: /volcano/${id} ohne axe`,
      { tag: '@layout' },
      async ({ page }, testInfo) => {
        test.skip(testInfo.project.name !== 'mobile', 'Leichte Prüfung nur auf dem Smartphone');
        const errors = collectErrors(page);
        await openDetailPage(page, id);
        await expectNoHorizontalScroll(page, id);
        expect(errors).toEqual([]);
      },
    );
  }

  for (const id of LAYOUT_SAMPLES) {
    test(
      `Stichprobe auf Tablet und Smartphone: /volcano/${id} mit axe, kein waagrechtes Scrollen`,
      { tag: '@layout' },
      async ({ page }, testInfo) => {
        test.skip(testInfo.project.name === 'desktop', 'Desktop prüft jede Seite oben vollständig');
        const errors = collectErrors(page);
        await openDetailPage(page, id);
        await expectNoAxeViolations(page);
        await expectNoHorizontalScroll(page, id);
        expect(errors).toEqual([]);
      },
    );
  }

  test('Seite aus der Stichprobe entfernt: jede Kennung ist eine fertige Detailseite', () => {
    const unknown = LAYOUT_SAMPLES.filter((id) => !DETAIL_PAGE_IDS.has(id));
    expect(unknown, `Stichprobe nennt keine fertige Detailseite: ${unknown.join(', ')}`).toEqual([]);
  });
});

/** Auswahlschaltflächen der Teile des Querschnitts im Abschnitt „Aufbau“. */
const crossSectionParts = (page: Page) =>
  section(page, 'Aufbau').getByRole('group', { name: 'Teil des Querschnitts wählen' }).getByRole('button');

test.describe('Detailseiten Süditalien', () => {
  // Nur das neue Verhalten gegenüber Santorin: eigene Teile aus `extraParts` und der Meeresspiegel im Querschnitt.
  const PAGES = [
    { id: 'vesuvius', title: 'Vesuv', parts: ['Magmakammer', 'Schlot', 'Monte Somma'], seaLevel: false },
    { id: 'campi-flegrei', title: 'Campi Flegrei', parts: ['Solfatara'], seaLevel: true },
    { id: 'stromboli', title: 'Stromboli', parts: ['Tyrrhenisches Meer', 'Sciara del Fuoco'], seaLevel: true },
  ];

  test('Vesuv mit Monte Somma; Campi Flegrei als Caldera; Stromboli als Inselvulkan', async ({ page }) => {
    for (const { id, title, parts, seaLevel } of PAGES) {
      await page.goto(`/volcano/${id}`);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
      await expect(sectionHeadings(page)).toHaveText(SECTIONS_DE);
      for (const name of parts) await expect(crossSectionParts(page).filter({ hasText: name })).toHaveCount(1);
      // Meeresspiegel: gestrichelte Linie im Querschnitt.
      await expect(section(page, 'Aufbau').locator('svg line')).toHaveCount(seaLevel ? 1 : 0);
    }
  });

  test('Ätna; Englisch', async ({ page }) => {
    await page.goto('/volcano/etna');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Ätna');

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await page.goBack();
    await expect(page).toHaveURL(/\/volcano\/etna$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Etna');
    await expect(sectionHeadings(page)).toHaveText(SECTIONS_EN);
  });
});

test.describe('Detailseiten Nordatlantik und Mitteleuropa', () => {
  // Nur das neue Verhalten: Rücken mit Pfeilen auf der Mini-Karte, Gletscher aus Eis, See ohne Meeresspiegel.
  const legend = (page: Page) => section(page, 'Entstehung').getByRole('listitem');
  const aufbau = (page: Page) => section(page, 'Aufbau');

  test('Hekla auf dem Rücken', async ({ page }) => {
    await page.goto('/volcano/hekla');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Hekla');
    // Pfeilpaare am Rücken und Erklärung in der Legende.
    await expect(section(page, 'Entstehung').locator('path[data-spreading]')).toHaveAttribute('d', /\S/);
    await expect(legend(page).filter({ hasText: 'Rücken: Platten driften auseinander' })).toHaveCount(1);
  });

  test('Teil im Bild wählen: Eyjafjallajökull unter dem Gletscher', async ({ page }) => {
    await page.goto('/volcano/eyjafjallajokull');
    const glacier = crossSectionParts(page).filter({ hasText: 'Gletscher' });
    await expect(glacier).toHaveAttribute('aria-pressed', 'false');

    // Klick ins Bild auf die Eiskappe (Punkt 480/101 im viewBox 960 × 440), neben den Nummern.
    const picture = aufbau(page).getByRole('img');
    await picture.scrollIntoViewIfNeeded();
    const { width, height } = (await picture.boundingBox())!;
    await picture.click({ position: { x: (480 / 960) * width, y: (101 / 440) * height } });

    await expect(glacier).toHaveAttribute('aria-pressed', 'true');
    await expect(aufbau(page).getByText(/^Eine Eiskappe/)).toBeVisible();
    // Der Umriss folgt genau der Fläche des Eises.
    await expect(aufbau(page).locator('path[data-highlight]')).toHaveAttribute(
      'd',
      (await aufbau(page).locator('path[data-part="glacier"]').getAttribute('d'))!,
    );

    // Echter Klick auf eine Nummer: Sie liegt über den Flächen und muss selbst wählen.
    const magma = crossSectionParts(page).filter({ hasText: 'Magma in der Kruste' });
    await aufbau(page).locator('g[data-number="magma"]').click();
    await expect(magma).toHaveAttribute('aria-pressed', 'true');
  });

  test('Laacher See mit See', async ({ page }) => {
    await page.goto('/volcano/laacher-see');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Laacher See');
    await expect(crossSectionParts(page).filter({ hasText: 'Laacher See' })).toHaveCount(1);
    await expect(crossSectionParts(page).filter({ hasText: 'Caldera' }).first()).toBeVisible();
    await expect(aufbau(page).getByText('Meeresspiegel', { exact: true })).toHaveCount(0);
    await expect(aufbau(page).locator('svg line')).toHaveCount(0);
  });

  test('Teide in der Caldera; Englisch', async ({ page }) => {
    await page.goto('/volcano/teide');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Teide');
    await expect(aufbau(page).getByText('Meeresspiegel', { exact: true })).toBeAttached();
    await expect(crossSectionParts(page).filter({ hasText: 'Caldera Las Cañadas' })).toHaveCount(1);
    // Ohne weitere Grenzen im Ausschnitt kein Legendeneintrag „weitere Plattengrenze“, keine Pfeile.
    await expect(legend(page).first()).toBeVisible();
    await expect(legend(page).filter({ hasText: 'weitere Plattengrenze' })).toHaveCount(0);
    await expect(section(page, 'Entstehung').locator('path[data-spreading]')).toHaveCount(0);

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await page.goBack();
    await expect(page).toHaveURL(/\/volcano\/teide$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Teide');
    await expect(sectionHeadings(page)).toHaveText(SECTIONS_EN);
  });

  test('Grímsvötn unter dem Vatnajökull', async ({ page }) => {
    await page.goto('/volcano/grimsvotn');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Grímsvötn');
    await expect(page.getByText(/^Aktivster Vulkan Islands/)).toBeVisible();
    await expect(crossSectionParts(page).filter({ hasText: 'Calderarand' })).toHaveCount(1);
    await expect(crossSectionParts(page).filter({ hasText: 'Eis des Vatnajökull' })).toHaveCount(1);
    await expect(crossSectionParts(page).filter({ hasText: 'See unter dem Eis' })).toHaveCount(1);
  });

  test('Reykjanes bei Grindavík', async ({ page }) => {
    await page.goto('/volcano/reykjanes');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Reykjanes');
    // Nur die gestrichelte Plattengrenze, schlicht „Plattengrenze“ genannt, keine Pfeile senkrecht zur Grenze.
    await expect(legend(page).filter({ hasText: 'Plattengrenze', hasNotText: 'weitere' })).toHaveCount(1);
    await expect(section(page, 'Entstehung').locator('path[data-spreading]')).toHaveCount(0);
    const history = section(page, 'Ausbruchsgeschichte');
    await expect(history).toContainText('Grindavík');
    await expect(history).toContainText('2023');
  });

  test('La Palma 2021', async ({ page }) => {
    await page.goto('/volcano/la-palma');
    await expect(aufbau(page).getByText('Meeresspiegel', { exact: true })).toBeAttached();
    await expect(crossSectionParts(page).filter({ hasText: 'Atlantik' })).toHaveCount(1);
    await expect(crossSectionParts(page).filter({ hasText: 'Kegel Tajogaite (2021)' })).toHaveCount(1);
    await expect(section(page, 'Ausbruchsgeschichte')).toContainText('2021');
  });
});

test.describe('Detailseiten Nordamerika und Hawaii', () => {
  // Nur das neue Verhalten: Hotspot (zwei Ringe, der äußere gestrichelt) mit gepunkteter Spur auf der Mini-Karte.
  const miniMap = (page: Page) => section(page, 'Entstehung').getByRole('img', { name: /Hotspot/ });

  async function expectHotspot(page: Page, mainVolcano: string): Promise<void> {
    const map = miniMap(page);
    await expect(map).toBeVisible();
    await expect(map.locator(`[data-volcano="${mainVolcano}"]`)).toBeAttached();
    const rings = map.locator('[data-hotspot] circle');
    await expect(rings).toHaveCount(2);
    await expect(rings.first()).toHaveAttribute('stroke-dasharray', /\S/);
    await expect(map.locator('path[data-hotspot-track]')).toHaveAttribute('d', /\S/);
    await expect(section(page, 'Entstehung').getByRole('listitem').filter({ hasText: 'Hotspot und seine Spur' })).toHaveCount(1);
  }

  test('Hawaii über dem Hotspot (Kīlauea); Englisch', async ({ page }) => {
    await page.goto('/volcano/kilauea');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kīlauea');
    await expectHotspot(page, 'kilauea');

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await page.goBack();
    await expect(page).toHaveURL(/\/volcano\/kilauea$/);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Kīlauea');
    await expect(page).toHaveTitle('Kīlauea · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText(SECTIONS_EN);
  });

  test('Yellowstone über dem Hotspot', async ({ page }) => {
    await page.goto('/volcano/yellowstone');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Yellowstone');
    // Hauptvulkan an seiner Lage aus der Startauswahl, darunter der Hotspot mit Spur.
    await expectHotspot(page, 'yellowstone');
    // Caldera an Land: kein Meeresspiegel im Querschnitt.
    await expect(section(page, 'Aufbau').locator('svg line')).toHaveCount(0);
  });
});

test.describe('Detailseiten Südostasien', () => {
  // Nur das neue Verhalten: mehrere Subduktionszonen auf einer Mini-Karte, eigene Beschriftung der Wasseroberfläche,
  // englischer Name „Krakatoa“. Alles Übrige deckt der datengetriebene Test oben ab.
  const aufbau = (page: Page) => section(page, 'Aufbau');

  test('Luzon zwischen zwei Gräben', async ({ page }) => {
    await page.goto('/volcano/pinatubo');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Pinatubo');
    const map = section(page, 'Entstehung').getByRole('img', { name: /Manilagraben.*Philippinengraben/ });
    await expect(map).toBeVisible();
    // Taal und Mayon als Nachbarn.
    for (const id of ['pinatubo', 'taal', 'mayon']) await expect(map.locator(`[data-volcano="${id}"]`)).toBeAttached();

    // Linien beider Gräben in einem Pfad (zwei Teilpfade), Zacken in einem Pfad: westlich des Pinatubo und östlich des Mayon.
    const teeth = map.locator('path[data-teeth]');
    const line = map.locator('path:has(+ path[data-teeth])');
    const startsX = (d: string | null) => [...(d ?? '').matchAll(/M\s*(-?[\d.]+)/g)].map((m) => Number(m[1]));
    expect(startsX(await line.getAttribute('d'))).toHaveLength(2);
    const teethX = startsX(await teeth.getAttribute('d'));
    const [pinatuboX] = startsX(await map.locator('[data-volcano="pinatubo"]').getAttribute('d'));
    const [mayonX] = startsX(await map.locator('[data-volcano="mayon"]').getAttribute('d'));
    expect(Math.min(...teethX)).toBeLessThan(pinatuboX);
    expect(Math.max(...teethX)).toBeGreaterThan(mayonX);

    // Die Legende nennt die Subduktionszone einmal.
    await expect(section(page, 'Entstehung').getByRole('listitem').filter({ hasText: 'Subduktionszone' })).toHaveCount(1);
  });

  test('Taal mit See; Englisch (Krakatoa)', async ({ page }) => {
    await page.goto('/volcano/taal');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Taal');
    await expect(aufbau(page).getByText('Seespiegel', { exact: true })).toBeAttached();
    await expect(aufbau(page).getByText('Meeresspiegel', { exact: true })).toHaveCount(0);
    await expect(crossSectionParts(page).filter({ hasText: 'Taalsee' })).toHaveCount(1);

    await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
    await page.getByLabel('English').check();
    await page.goBack();
    await expect(page).toHaveURL(/\/volcano\/taal$/);
    await expect(section(page, 'Structure').getByText('Lake level', { exact: true })).toBeAttached();
    await expect(section(page, 'Structure').getByText('Sea level', { exact: true })).toHaveCount(0);

    // Die Sprache bleibt gespeichert: Krakatau heißt auf Englisch „Krakatoa“.
    await page.goto('/volcano/krakatau');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Krakatoa');
    await expect(page).toHaveTitle('Krakatoa · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText(SECTIONS_EN);
  });
});

test.describe('Detailseiten der letzten neun bekannten Vulkane', () => {
  // Aufbau, axe und Scrollen jeder Seite prüft der datengetriebene Test oben.
  const NEW_IDS = [
    'pelee',
    'soufriere-hills',
    'elbrus',
    'ararat',
    'damavand',
    'taupo',
    'ruapehu',
    'hunga-tonga-hunga-ha-apai',
    'erebus',
  ];

  test('Alle bekannten Vulkane haben eine Seite', async ({ page }) => {
    // Stichprobe in der Karte: die neun neuen Seiten. Dass alle 50 eine Seite haben, prüft famous-volcanoes.spec.ts.
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    for (const id of NEW_IDS) {
      const name = TOP_VOLCANOES.find((v) => v.id === id)!.name.de;
      await marker(page, name).focus();
      await page.keyboard.press('Enter');
      const link = page.getByRole('region', { name, exact: true }).getByRole('link', { name: /^Mehr erfahren/ });
      await expect(link).toHaveAttribute('href', `/volcano/${id}`);
    }
  });

  test('Erebus ohne Plattengrenze', async ({ page }) => {
    await page.goto('/volcano/erebus');
    const formation = section(page, 'Entstehung');
    await expect(formation.getByRole('figure')).toContainText('die nächste ist mehr als 1.300 km entfernt');
    await expect(formation.getByRole('listitem').filter({ hasText: 'Vulkan' }).first()).toBeVisible();
    await expect(formation.getByRole('listitem').filter({ hasText: 'Plattengrenze' })).toHaveCount(0);
    const lake = crossSectionParts(page).filter({ hasText: 'Lavasee' });
    await lake.click();
    await expect(lake).toHaveAttribute('aria-pressed', 'true');
    await expect(section(page, 'Aufbau').getByText(/^Hier liegt Schmelze offen im Krater/)).toBeVisible();

    // Gemeinsame Quellen der neuen Seiten (common-sources.ts): Lizenz der Plattengrenzen verlinkt.
    const sources = section(page, 'Quellen');
    await sources.locator('summary').click();
    await expect(sources.getByRole('link', { name: /ODC-BY 1\.0/ })).toHaveAttribute(
      'href',
      'https://opendatacommons.org/licenses/by/1-0/',
    );
  });

  test('Ararat 1840', async ({ page }) => {
    await page.goto('/volcano/ararat');
    await expect(
      section(page, 'Berühmter Ausbruch').getByText(/^War es auch ein Vulkanausbruch\? Das ist umstritten\./),
    ).toBeVisible();
  });
});

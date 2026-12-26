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
    await expect(page.getByText(/Volcanoes of the World.*Version 5\.4\.1, Datenstand 16\. Dezember 2026/)).toBeVisible();
    const doi = page.getByRole('link', { name: /doi\.org/ });
    await expect(doi).toHaveAttribute('href', 'https://doi.org/10.5479/si.GVP.VOTW5-2026.5.4');
    await expect(doi).toHaveAttribute('target', '_blank');
    const terms = page
      .getByRole('listitem')
      .filter({ has: gvp })
      .getByRole('link', { name: 'Nutzungsbedingungen (öffnet in neuem Tab)' });
    await expect(terms).toHaveAttribute('href', 'https://volcano.si.edu/gvp_termsofuse.cfm');
    await expect(terms).toHaveAttribute('target', '_blank');
  });

  test('bietet keinen Animationsschalter, folgt aber der Systemeinstellung „Bewegung reduzieren“', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/settings');
    await expect(page.getByRole('checkbox')).toHaveCount(0);
    await expect(page.locator('html')).toHaveClass(/reduce-motion/);
  });
});

test.describe('Abschnitt „Quellen“', () => {
  test('Nachweis des Reliefs', async ({ page }) => {
    await page.goto('/settings');
    const sources = page.getByRole('region', { name: 'Quellen' });
    const links: [string, string][] = [
      ['ETOPO1, GMTED2010 (Terrain Tiles)', 'https://registry.opendata.aws/terrain-tiles/'],
      ['ETOPO1 (Amante & Eakins, 2009)', 'https://doi.org/10.7289/V5C8276M'],
      ['GMTED2010 (USGS)', 'https://www.usgs.gov/coastal-changes-and-impacts/gmted2010'],
      ['Lizenzhinweise', 'https://github.com/tilezen/joerd/blob/master/docs/attribution.md'],
      ['NASA Blue Marble (2002)', 'https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg'],
    ];
    for (const [name, url] of links) {
      const link = sources.getByRole('link', { name: `${name} (öffnet in neuem Tab)`, exact: true });
      await expect(link).toHaveAttribute('href', url);
      await expect(link).toHaveAttribute('target', '_blank');
    }
    await expect(sources.getByText(/Höhen- und Tiefendaten des Reliefs.*NOAA.*U\.S\. Geological Survey.*Public Domain/)).toBeVisible();
    await expect(sources.getByText(/Satellitenfarben des Reliefs: NASA.*Public Domain/)).toBeVisible();
  });
});

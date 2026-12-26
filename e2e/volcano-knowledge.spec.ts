import { expect, Page, test } from '@playwright/test';
import { mainNav } from './support/map';

const TITLES = [
  'Die Erde von innen',
  'Wie entsteht ein Vulkan?',
  'Vulkantypen',
  'Wie ein Vulkan ausbricht',
  'Was ein Vulkan ausstößt',
  'Gefahren & Schutz',
  'Vulkane und wir',
  'Glossar',
];
const CHAPTER = '/knowledge/inside-the-earth';

const heading = (page: Page) => page.getByRole('heading', { level: 1 });
const sectionHeadings = (page: Page) => page.getByRole('heading', { level: 2 });
const section = (page: Page, name: string) => page.getByRole('region', { name, exact: true });
const entries = (page: Page) => page.getByRole('main').getByRole('listitem');

/** Direktaufruf von Kapitel 1; wartet auf den nachgeladenen Inhalt. */
async function openChapter(page: Page): Promise<void> {
  await page.goto(CHAPTER);
  await expect(page.getByRole('heading', { level: 2, name: 'Quellen' })).toBeAttached();
}

test.describe('Kapitelübersicht', () => {
  test('Übersicht öffnen; Fertiges Kapitel öffnen; Noch nicht fertiges Kapitel; Zurück zur Übersicht; Titel eines Kapitels', async ({
    page,
  }) => {
    await page.goto('/settings');
    await mainNav(page).getByRole('link', { name: 'Vulkanwissen' }).click();
    await expect(page).toHaveURL(/\/knowledge$/);
    await expect(heading(page)).toHaveText('Vulkanwissen');
    await expect(sectionHeadings(page)).toHaveText(TITLES);
    await expect(entries(page)).toHaveCount(TITLES.length);
    for (const [i, entry] of (await entries(page).all()).entries()) {
      await expect(entry.getByText(String(i + 1), { exact: true })).toBeVisible();
      await expect(entry.locator('app-chapter-thumb')).toBeVisible();
    }

    await expect(entries(page).first()).toContainText('Lesezeit: etwa 4 Minuten');
    const unfinished = entries(page).filter({ hasText: 'Vulkantypen' });
    await expect(unfinished.getByText('folgt', { exact: true })).toBeVisible();
    await expect(unfinished.getByRole('link')).toHaveCount(0);
    await expect(page.getByRole('main').getByRole('link')).toHaveText(['Die Erde von innen']);

    await page.getByRole('link', { name: 'Die Erde von innen' }).click();
    await expect(page).toHaveURL(/\/knowledge\/inside-the-earth$/);
    await expect(heading(page)).toHaveText('Die Erde von innen');
    await expect(page).toHaveTitle('Die Erde von innen · Inside Earth');

    await page.getByRole('link', { name: 'Alle Kapitel' }).click();
    await expect(page).toHaveURL(/\/knowledge$/);
    await expect(heading(page)).toHaveText('Vulkanwissen');
    await expect(page).toHaveTitle('Vulkanwissen · Inside Earth');
  });
});

test.describe('Fester Aufbau eines Kapitels', () => {
  test('Aufbau von Kapitel 1; Direktaufruf eines Kapitels', async ({ page }) => {
    await openChapter(page);
    await expect(page).toHaveTitle('Die Erde von innen · Inside Earth');
    await expect(mainNav(page).locator('[aria-current="page"]')).toHaveText('Vulkanwissen');
    await expect(heading(page)).toHaveText('Die Erde von innen');
    await expect(sectionHeadings(page)).toHaveText([
      'Das Wichtigste',
      'Der Schalenbau der Erde',
      'Woher kommt die Hitze?',
      'Was ist Magma, was ist Lava?',
      'Beispiele auf der Karte',
      'Quellen',
    ]);
    await expect(page.getByRole('link', { name: 'Alle Kapitel' })).toBeVisible();
    await expect(page.getByRole('main').locator('figure').first().getByRole('img', { name: /\S/ })).toBeVisible();
    await expect(page.getByText(/^Bild: /)).toBeVisible();
    await expect(page.getByText('Lesezeit: etwa 4 Minuten')).toBeVisible();
    const points = await section(page, 'Das Wichtigste').getByRole('listitem').count();
    expect(points).toBeGreaterThanOrEqual(3);
    expect(points).toBeLessThanOrEqual(5);
  });
});

test.describe('Einfach zuerst, dann genauer', () => {
  test('Vertiefung aufklappen', async ({ page }) => {
    await openChapter(page);
    const heat = section(page, 'Woher kommt die Hitze?');
    const toggle = heat.locator('summary');
    const detail = heat.getByText(/^Wie viel Wärme aus welcher Quelle stammt/);
    await expect(toggle).toContainText('Für Neugierige: genauer (Woher kommt die Hitze?)');
    await expect(detail).toBeHidden();

    await toggle.focus();
    await page.keyboard.press('Enter');
    await expect(detail).toBeVisible();
    await page.keyboard.press('Space');
    await expect(detail).toBeHidden();
  });
});

test.describe('Schalenbau der Erde', () => {
  test('Vorauswahl; Hinweis auf den Maßstab; Schale wählen per Bild und Tastatur', async ({ page }) => {
    await openChapter(page);
    const layers = section(page, 'Der Schalenbau der Erde');
    const picker = layers.getByRole('group', { name: 'Schale der Erde wählen' });
    const button = (name: string) => picker.getByRole('button', { name, exact: true });
    const image = layers.getByRole('img', { name: /^Schnittbild der Erde/ });
    const highlightMatches = async (id: string) =>
      expect(image.locator('path[data-highlight]')).toHaveAttribute(
        'd',
        (await image.locator(`path[data-layer="${id}"]`).getAttribute('d'))!,
      );

    await expect(picker.getByRole('button')).toHaveText([/Kruste/, /Mantel/, /Äußerer Kern/, /Innerer Kern/]);
    await expect(button('Kruste')).toHaveAttribute('aria-pressed', 'true');
    await expect(layers.getByText(/^Auf ihr leben wir/)).toBeVisible();
    await expect(layers.getByText(/^Die Kruste ist hier viel dicker gezeichnet/)).toBeVisible();

    // Zeiger: Punkt im Ring des äußeren Kerns, in Koordinaten der viewBox (600 × 440).
    await image.scrollIntoViewIfNeeded();
    const box = (await image.boundingBox())!;
    const scale = box.width / 600;
    await image.click({ position: { x: 300 * scale, y: 270 * scale } });
    await expect(button('Äußerer Kern')).toHaveAttribute('aria-pressed', 'true');
    await expect(button('Kruste')).toHaveAttribute('aria-pressed', 'false');
    await highlightMatches('outer-core');
    await expect(layers.getByText('flüssig', { exact: true })).toBeVisible();
    await expect(layers.getByText('in etwa 2.900 bis 5.150 km Tiefe')).toBeVisible();
    await expect(layers.getByText('etwa 4.000 bis 5.000 °C')).toBeVisible();

    await button('Mantel').focus();
    await page.keyboard.press('Enter');
    await expect(button('Mantel')).toHaveAttribute('aria-pressed', 'true');
    await highlightMatches('mantle');
    await expect(layers.getByText('überwiegend fest', { exact: true })).toBeVisible();
  });
});

test.describe('Beispielvulkane', () => {
  test('Vom Kapitel zum Vulkan', async ({ page }) => {
    await openChapter(page);
    const examples = section(page, 'Beispiele auf der Karte');
    expect(await examples.getByRole('link').count()).toBeGreaterThanOrEqual(2);
    await examples.getByRole('link', { name: 'Kīlauea' }).click();
    await expect(page).toHaveURL(/\/volcano\/kilauea$/);
    await expect(heading(page)).toHaveText('Kīlauea');
    await expect(page.getByRole('heading', { level: 2, name: 'Steckbrief' })).toBeVisible();
    await expect(page.getByText('Dieser Bereich entsteht gerade.')).toHaveCount(0);
  });
});

test.describe('Quellen eines Kapitels', () => {
  test('Quellen aufklappen', async ({ page }) => {
    await openChapter(page);
    const sources = section(page, 'Quellen');
    const toggle = sources.locator('summary');
    const literature = sources.getByRole('link', { name: /^The Interior of the Earth/ });
    await expect(toggle).toContainText('Zuletzt geprüft: 26. Dezember 2026');
    await expect(literature).toBeHidden();

    await toggle.click();
    await expect(literature).toBeVisible();
    await expect(literature).toHaveAttribute('target', '_blank');
    await expect(literature).toHaveAccessibleName(/\(öffnet in neuem Tab\)$/);
    await expect(sources.getByRole('link', { name: /^This Dynamic Earth/ })).toBeVisible();
    await expect(sources.getByRole('listitem').filter({ hasText: /Kopfbild/ })).toContainText('Lizenz: ');
  });
});

test.describe('Kapitel zweisprachig und in einfacher Sprache', () => {
  test('Kapitel auf Englisch', async ({ page }) => {
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'Volcano knowledge' }).click();
    await expect(heading(page)).toHaveText('Volcano knowledge');
    await expect(entries(page).filter({ hasText: 'Types of volcanoes' })).toContainText('coming soon');

    await page.getByRole('link', { name: 'Inside the Earth' }).click();
    await expect(heading(page)).toHaveText('Inside the Earth');
    await expect(page).toHaveTitle('Inside the Earth · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText([
      'Key points',
      'The layers of the Earth',
      'Where does the heat come from?',
      'What is magma, what is lava?',
      'Examples on the map',
      'Sources',
    ]);
    await expect(page.getByRole('img', { name: /^Cutaway of the Earth/ })).toBeVisible();
    await expect(page.getByRole('img', { name: /^Section through a volcano/ })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Choose a layer of the Earth' })).toBeVisible();
    await expect(section(page, 'Sources').locator('summary')).toContainText('Last checked: December 26, 2026');
  });
});

test.describe('Vulkanwissen barrierefrei und responsiv', () => {
  // Die axe-Prüfung von Übersicht und Kapitel läuft in a11y.spec.ts.
  test('Kapitel auf dem Smartphone: kein waagrechtes Scrollen', { tag: '@layout' }, async ({ page }) => {
    const overflow = () =>
      page.evaluate(() => {
        const main = document.querySelector('main')!;
        const doc = document.documentElement;
        return { doc: doc.scrollWidth - doc.clientWidth, main: main.scrollWidth - main.clientWidth };
      });
    await page.goto('/knowledge');
    await expect(entries(page)).toHaveCount(TITLES.length);
    expect(await overflow()).toEqual({ doc: 0, main: 0 });

    await openChapter(page);
    // Auch mit aufgeklappten Vertiefungen und Quellen.
    for (const toggle of await page.locator('summary').all()) await toggle.click();
    await expect(section(page, 'Quellen').getByRole('listitem').first()).toBeVisible();
    expect(await overflow()).toEqual({ doc: 0, main: 0 });
  });
});

test.describe('Unbekanntes oder nicht ladbares Kapitel', () => {
  test('Unbekanntes Kapitel', async ({ page }) => {
    for (const url of ['/knowledge/gibt-es-nicht', '/knowledge/volcano-types']) {
      await page.goto(url);
      await expect(heading(page)).toHaveText('Seite nicht gefunden');
    }
  });

  test('Inhalt nicht ladbar', async ({ page }) => {
    // Der Dateiname des nachgeladenen Inhalts ist nicht vorhersagbar; er wird an einem Satz daraus erkannt.
    let blocked = 0;
    await page.route(/\.js(\?.*)?$/, async (route) => {
      const response = await route.fetch();
      if (!(await response.text()).includes('built a little like a peach')) return route.fulfill({ response });
      blocked++;
      return route.abort();
    });
    await page.goto(CHAPTER);
    await expect(page.getByRole('alert')).toHaveText('Das Kapitel kann im Moment nicht geladen werden.');
    expect(blocked).toBeGreaterThan(0);
    await page.getByRole('link', { name: 'Alle Kapitel' }).click();
    await expect(page).toHaveURL(/\/knowledge$/);
  });
});

test.describe('Seitenwechsel beginnt oben', () => {
  test('Aus der Mitte einer Seite in ein Kapitel (Brücke mit fertigem Kapitel)', async ({ page }) => {
    await page.goto('/volcano/chimborazo');
    const bridge = page.getByRole('link', { name: 'Thema: Aufbau der Erde' });
    // Der Hauptinhalt scrollt in sich, nicht das Fenster.
    const scrollTop = () => page.getByRole('main').evaluate((main) => main.scrollTop);
    await bridge.evaluate((link) => link.scrollIntoView({ block: 'start' }));
    expect(await scrollTop()).toBeGreaterThan(200);

    await bridge.click();
    await expect(page).toHaveURL(/\/knowledge\/inside-the-earth$/);
    await expect(page.getByRole('heading', { level: 2, name: 'Quellen' })).toBeAttached();
    await expect(heading(page)).toHaveText('Die Erde von innen');
    await expect(heading(page)).toBeInViewport();
    expect(await scrollTop()).toBe(0);
  });
});

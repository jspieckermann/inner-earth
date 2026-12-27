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
const CHAPTER_2 = '/knowledge/how-volcanoes-form';
const CHAPTER_3 = '/knowledge/volcano-types';
const CHAPTER_4 = '/knowledge/how-volcanoes-erupt';

/** Abschnitte von Kapitel 2 in ihrer Reihenfolge; jeder hat eine Grafik. */
const SECTIONS_2 = [
  'Das Puzzle der Erdoberfläche',
  'Wo Platten auseinanderdriften',
  'Wo eine Platte abtaucht',
  'Über einem Hotspot',
];

/** Abschnitte der Kapitel 3 und 4 in ihrer Reihenfolge; jeder hat eine Grafik. */
const SECTIONS_3 = [
  'Schildvulkan: flach und breit',
  'Schichtvulkan: hoch und steil',
  'Schlackenkegel und Lavadom: klein, aber eigen',
  'Caldera und Supervulkan: der eingestürzte Riese',
  'Spaltenvulkan: Vulkan ohne Berg',
  'Unterwasservulkan: verborgen im Meer',
];
const SECTIONS_4 = ['Warum es fließt oder knallt', 'Ausbruchsarten', 'Wie stark ist ein Ausbruch?'];

const GLOSSARY = '/knowledge/glossary';
const LATER_CHAPTERS = [
  {
    number: 5,
    url: '/knowledge/what-volcanoes-eject',
    title: 'Was ein Vulkan ausstößt',
    english: 'What a volcano ejects',
    sections: ['Lava, Asche und Brocken', 'Gase: die unsichtbare Fracht', 'Glutlawinen: heiß und rasend schnell', 'Lahare: Ströme aus Schlamm'],
    sectionsEn: ['Lava, ash and lumps', 'Gases: the invisible cargo', 'Pyroclastic flows: hot and very fast', 'Lahars: rivers of mud'],
  },
  {
    number: 6,
    url: '/knowledge/hazards',
    title: 'Gefahren & Schutz',
    english: 'Hazards & protection',
    sections: ['Welche Gefahr reicht wie weit?', 'Wie Vulkane überwacht werden', 'Kann man Ausbrüche vorhersagen?', 'Was im Ernstfall hilft'],
    sectionsEn: ['Which hazard reaches how far?', 'How volcanoes are monitored', 'Can eruptions be predicted?', 'What helps in an emergency'],
  },
  {
    number: 7,
    url: '/knowledge/volcanoes-and-us',
    title: 'Vulkane und wir',
    english: 'Volcanoes and us',
    sections: ['Fruchtbare Böden', 'Energie aus der Tiefe', 'Vulkane und das Klima', 'Götter und Geschichten', 'Vulkane auf anderen Welten'],
    sectionsEn: ['Fertile soils', 'Energy from the depths', 'Volcanoes and the climate', 'Gods and stories', 'Volcanoes on other worlds'],
  },
];

const heading = (page: Page) => page.getByRole('heading', { level: 1 });
const sectionHeadings = (page: Page) => page.getByRole('heading', { level: 2 });
const section = (page: Page, name: string) => page.getByRole('region', { name, exact: true });
const entries = (page: Page) => page.getByRole('main').getByRole('listitem');

/** Direktaufruf eines Kapitels (ohne Angabe Kapitel 1); wartet auf den nachgeladenen Inhalt. */
async function openChapter(page: Page, url = CHAPTER): Promise<void> {
  await page.goto(url);
  await expect(page.getByRole('heading', { level: 2, name: 'Quellen' })).toBeAttached();
}

test.describe('Kapitelübersicht', () => {
  test('Übersicht öffnen; Fertiges Kapitel öffnen; Alle Einträge verlinkt; Zurück zur Übersicht; Titel eines Kapitels; Kapitel 2 in der Übersicht; Kapitel 3 und 4 in der Übersicht', async ({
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
    // Alle acht Einträge sind verlinkt, keiner wartet; Kapitel nennen die Lesezeit, das Glossar seine Begriffe.
    await expect(page.getByRole('main').getByRole('link')).toHaveText(TITLES);
    await expect(page.getByRole('main').getByText('folgt', { exact: true })).toHaveCount(0);
    for (const i of [1, 2, 3, 4, 5, 6]) await expect(entries(page).nth(i)).toContainText('Lesezeit: etwa 5 Minuten');
    await expect(entries(page).last()).toContainText(/\d+ Begriffe/);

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

test.describe('Kapitel „Vulkantypen“', () => {
  test('Aufbau von Kapitel 3', async ({ page }) => {
    await openChapter(page, CHAPTER_3);
    await expect(heading(page)).toHaveText('Vulkantypen');
    await expect(page).toHaveTitle('Vulkantypen · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText(['Das Wichtigste', ...SECTIONS_3, 'Beispiele auf der Karte', 'Quellen']);
  });

  test('Kapitel 3 auf Englisch', async ({ page }) => {
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'Volcano knowledge' }).click();
    await page.getByRole('link', { name: 'Types of volcanoes' }).click();
    await expect(heading(page)).toHaveText('Types of volcanoes');
    await expect(sectionHeadings(page)).toHaveText([
      'Key points',
      'Shield volcano: flat and wide',
      'Stratovolcano: tall and steep',
      'Cinder cone and lava dome: small but distinctive',
      'Caldera and supervolcano: the collapsed giant',
      'Fissure volcano: a volcano without a mountain',
      'Submarine volcano: hidden in the sea',
      'Examples on the map',
      'Sources',
    ]);
    // Sechs Schnitte, alle englisch benannt.
    await expect(page.getByRole('img', { name: /^Section through / })).toHaveCount(SECTIONS_3.length);
    await expect(section(page, 'Cinder cone and lava dome: small but distinctive').getByText('Lava dome', { exact: true })).toBeVisible();
    await expect(section(page, 'Sources').locator('summary')).toContainText('Last checked: December 27, 2026');
  });
});

test.describe('Form und Entstehung der Vulkantypen', () => {
  test('Schild- und Schichtvulkan unterscheiden; Schlackenkegel und Lavadom unterscheiden; Entstehung einer Caldera', async ({
    page,
  }) => {
    await openChapter(page, CHAPTER_3);
    // Ohne Vertiefung: Text und Beschriftungen im Schnitt; jeder Schnitt nennt den Maßstab.
    const expected: [number, (string | RegExp)[]][] = [
      [0, [/Seine Lava ist sehr heiß und dünnflüssig/, 'Dünnflüssige Lava']],
      [1, [/Lava von Schichtvulkanen ist meist zäher/, /Lage um Lage aus Lava und Asche/, 'Ascheschichten']],
      [2, ['Schlackenkegel', 'Lavadom']],
      [3, [/leert sich ein Teil der Magmakammer/, 'Eingestürzte Decke']],
      [4, ['Spalte']],
      [5, ['Kissenlava']],
    ];
    for (const [index, texts] of expected) {
      const type = section(page, SECTIONS_3[index]);
      for (const text of texts) await expect(type.getByText(text, { exact: true })).toBeVisible();
      await expect(type.getByRole('img', { name: /^Schnitt durch / })).toBeVisible();
      await expect(type.getByText(/^Nicht maßstäblich/)).toBeVisible();
    }
  });
});

test.describe('Grenzen der Einteilung in Vulkantypen', () => {
  test('Mischformen; Irrtum Supervulkan', async ({ page }) => {
    await openChapter(page, CHAPTER_3);
    await expect(section(page, 'Das Wichtigste').getByText(/Mischformen und passen nicht genau zu einem Typ/)).toBeVisible();
    const caldera = section(page, SECTIONS_3[3]);
    await expect(caldera.getByText(/„Supervulkan“ ist kein eigener Bautyp.*mehr als 1\.000 Kubikkilometer.*sehr selten/)).toBeVisible();
  });
});

test.describe('Kapitel „Wie ein Vulkan ausbricht“', () => {
  test('Aufbau von Kapitel 4', async ({ page }) => {
    await openChapter(page, CHAPTER_4);
    await expect(heading(page)).toHaveText('Wie ein Vulkan ausbricht');
    await expect(page).toHaveTitle('Wie ein Vulkan ausbricht · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText(['Das Wichtigste', ...SECTIONS_4, 'Beispiele auf der Karte', 'Quellen']);
  });

  test('Kapitel 4 auf Englisch', async ({ page }) => {
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'Volcano knowledge' }).click();
    await page.getByRole('link', { name: 'How a volcano erupts' }).click();
    await expect(heading(page)).toHaveText('How a volcano erupts');
    await expect(sectionHeadings(page)).toHaveText([
      'Key points',
      'Why it flows or explodes',
      'Types of eruptions',
      'How big is an eruption?',
      'Examples on the map',
      'Sources',
    ]);
    for (const name of [/^Two volcanoes compared/, /^Four types of eruption/, /^Five spheres/]) {
      await expect(page.getByRole('img', { name })).toBeVisible();
    }
    await expect(section(page, 'Types of eruptions').getByRole('listitem')).toHaveText([/^Hawaiian/, /^Strombolian/, /^Vulcanian/, /^Plinian/]);
    await expect(section(page, 'How big is an eruption?').getByRole('listitem').first()).toContainText('at least 0.1 km³');
    await expect(section(page, 'Sources').locator('summary')).toContainText('Last checked: December 27, 2026');
  });
});

test.describe('Gas und Zähigkeit des Magmas', () => {
  test('Fließen oder explodieren', async ({ page }) => {
    await openChapter(page, CHAPTER_4);
    const gas = section(page, SECTIONS_4[0]);
    await expect(gas.getByText(/in dem Gas gelöst ist.*bilden sich Blasen/)).toBeVisible();
    await expect(gas.getByText(/In dünnflüssigem Magma.*Das Gas entweicht/)).toBeVisible();
    await expect(gas.getByText(/In zähem Magma stecken die Blasen fest.*zerreißt das Gas das Magma/)).toBeVisible();
    await expect(gas.getByRole('img', { name: /^Zwei Vulkane im Vergleich/ })).toBeVisible();
    for (const label of ['Gas entweicht', 'Dünnflüssiges Magma', 'Zähes Magma', 'Asche']) {
      // Nur im Bild suchen: „Asche“ ist im Fließtext auch ein antippbarer Begriff.
      await expect(gas.getByRole('img').getByText(label, { exact: true })).toBeVisible();
    }
  });
});

test.describe('Ausbruchsarten', () => {
  test('Ausbruchsarten vergleichen; Dampfausbruch nachlesen', async ({ page }) => {
    await openChapter(page, CHAPTER_4);
    const types = section(page, SECTIONS_4[1]);
    await expect(types.getByRole('img', { name: /^Vier Ausbruchsarten nebeneinander, von ruhig bis heftig/ })).toBeVisible();
    const names = ['Hawaiianisch', 'Strombolianisch', 'Vulkanianisch', 'Plinianisch'];
    await expect(types.getByRole('listitem')).toHaveText(names.map((name) => new RegExp(`^\\s*${name}: `)));
    // Zu jeder eine Erklärung als eigener Absatz.
    for (const name of names) await expect(types.getByRole('paragraph').filter({ hasText: new RegExp(`^\\s*${name}: `) })).toBeVisible();
    await expect(types.getByText(/derselbe Vulkan kann mal so und mal so ausbrechen/)).toBeVisible();

    const steam = types.getByText(/^Bei einem Dampfausbruch.*verdampft schlagartig/);
    await expect(steam).toBeHidden();
    await types.locator('summary').click();
    await expect(steam).toBeVisible();
    await expect(types.getByText(/^In einem Lavasee/)).toBeVisible();
  });
});

test.describe('Vulkanexplosivitätsindex', () => {
  test('Größenvergleich; Irrtum Stärke gleich Gefahr', async ({ page }) => {
    await openChapter(page, CHAPTER_4);
    const size = section(page, SECTIONS_4[2]);
    await expect(size.getByRole('img', { name: /^Fünf Kugeln für die Stufen 4 bis 8/ })).toBeVisible();
    await expect(size.getByRole('listitem')).toHaveText([4, 5, 6, 7, 8].map((step) => new RegExp(`^\\s*VEI ${step}: .*z\\. B\\. `)));
    await expect(size.getByText(/zeigt maßstäblich, wie viel Material/)).toBeVisible();
    await expect(size.getByText(/Er reicht von 0 bis 8/)).toBeVisible();
    await expect(size.getByText(/Ab Stufe 3 bedeutet jede Stufe etwa zehnmal so viel Material/)).toBeVisible();
    await expect(size.getByText(/nicht, wie gefährlich ein Ausbruch ist.*nur mit VEI 3.*23\.000 Menschen/)).toBeVisible();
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

test.describe('Kapitel „Wie entsteht ein Vulkan?“', () => {
  test('Aufbau von Kapitel 2', async ({ page }) => {
    await openChapter(page, CHAPTER_2);
    await expect(heading(page)).toHaveText('Wie entsteht ein Vulkan?');
    await expect(page).toHaveTitle('Wie entsteht ein Vulkan? · Inside Earth');
    await expect(sectionHeadings(page)).toHaveText(['Das Wichtigste', ...SECTIONS_2, 'Beispiele auf der Karte', 'Quellen']);
  });

  test('Kapitel 2 auf Englisch', async ({ page }) => {
    await page.goto('/settings');
    await page.getByLabel('English').check();
    await mainNav(page, 'Main navigation').getByRole('link', { name: 'Volcano knowledge' }).click();
    await page.getByRole('link', { name: 'How does a volcano form?' }).click();
    await expect(heading(page)).toHaveText('How does a volcano form?');
    await expect(sectionHeadings(page)).toHaveText([
      'Key points',
      'The puzzle of the Earth’s surface',
      'Where plates drift apart',
      'Where one plate sinks',
      'Above a hotspot',
      'Examples on the map',
      'Sources',
    ]);
    for (const name of [/^World map of the tectonic plates/, /^Section through the ocean floor/, /^Section through a coast/, /island chain like Hawaii/]) {
      await expect(page.getByRole('img', { name })).toBeVisible();
    }
    const map = section(page, 'The puzzle of the Earth’s surface');
    await expect(map.getByRole('listitem').filter({ hasText: /^\s*Plate boundary\s*$/ })).toBeVisible();
    await expect(map.getByRole('listitem').filter({ hasText: /^\s*Pacific Plate\s*$/ })).toBeVisible();
    await expect(section(page, 'Above a hotspot').getByText('Youngest volcano', { exact: true })).toBeVisible();
    await expect(section(page, 'Sources').locator('summary')).toContainText('Last checked: December 27, 2026');
  });
});

test.describe('Tektonische Platten', () => {
  test('Muster erkennen; Irrtum schwimmende Platten', async ({ page }) => {
    await openChapter(page, CHAPTER_2);
    const plates = section(page, 'Das Puzzle der Erdoberfläche');
    await expect(plates.getByRole('img', { name: /^Weltkarte der tektonischen Platten/ })).toBeVisible();
    for (const entry of ['Plattengrenze', 'Vulkan', 'Pazifische Platte', 'Eurasische Platte']) {
      await expect(plates.getByRole('listitem').filter({ hasText: new RegExp(`^\\s*${entry}\\s*$`) })).toBeVisible();
    }
    await expect(plates.getByText(/die meisten liegen an den Grenzen der Platten/i)).toBeVisible();
    // Sichtbar, ohne die Vertiefung aufzuklappen.
    await expect(plates.getByText(/Unter ihnen liegt der Erdmantel, und der ist überwiegend fest/)).toBeVisible();
  });
});

test.describe('Drei Orte, an denen Vulkane entstehen', () => {
  test('Auseinanderdriftende Platten; Abtauchende Platte; Hotspot', async ({ page }) => {
    await openChapter(page, CHAPTER_2);
    // Texte ohne Vertiefung und Beschriftungen in den Bildern; jede Grafik nennt den Maßstab.
    const expected: [string, (string | RegExp)[]][] = [
      ['Wo Platten auseinanderdriften', [/^Island wird jedes Jahr/, /Dieses Magma dringt in die Spalten/, 'Magma']],
      ['Wo eine Platte abtaucht', [/vor allem im Mantel über der Platte/, /den Pazifischen Feuerring/, 'Tiefseegraben']],
      ['Über einem Hotspot', ['Die Platte wandert', 'Jüngster Vulkan', 'Ältester Vulkan']],
    ];
    for (const [name, texts] of expected) {
      for (const text of texts) {
        await expect(section(page, name).getByText(text, { exact: true }).first()).toBeVisible();
      }
      await expect(section(page, name).getByText(/^Nicht maßstäblich/)).toBeVisible();
    }
  });
});

test.describe('Weitere Entstehungsorte', () => {
  test('Grabenbruch nachlesen', async ({ page }) => {
    await openChapter(page, CHAPTER_2);
    const rift = section(page, 'Wo Platten auseinanderdriften');
    const detail = rift.getByText(/entsteht ein Grabenbruch\. In Ostafrika/);
    await expect(detail).toBeHidden();
    await rift.locator('summary').click();
    await expect(detail).toBeVisible();
  });
});

for (const { number, url, title, english, sections, sectionsEn } of LATER_CHAPTERS) {
  test.describe(`Kapitel „${title}“`, () => {
    test(`Aufbau von Kapitel ${number}; Kapitel ${number} auf Englisch`, async ({ page }) => {
      await openChapter(page, url);
      await expect(heading(page)).toHaveText(title);
      await expect(sectionHeadings(page)).toHaveText(['Das Wichtigste', ...sections, 'Beispiele auf der Karte', 'Quellen']);

      await mainNav(page).getByRole('link', { name: 'Einstellungen' }).click();
      await page.getByLabel('English').check();
      await page.goBack();
      await expect(heading(page)).toHaveText(english);
      await expect(sectionHeadings(page)).toHaveText(['Key points', ...sectionsEn, 'Examples on the map', 'Sources']);
    });
  });
}

test.describe('Kapitel an einem Abschnitt öffnen', () => {
  const scrollTop = (page: Page) => page.getByRole('main').evaluate((main) => main.scrollTop);

  test('Direkt zum Abschnitt', async ({ page }) => {
    await page.goto(`${CHAPTER_2}#hotspots`);
    const title = page.getByRole('heading', { level: 2, name: 'Über einem Hotspot' });
    await expect(title).toBeFocused();
    await expect(title).toBeInViewport();
    // Am oberen Rand des sichtbaren Inhalts, auch nachdem die Bilder geladen sind.
    const offset = async () => (await title.boundingBox())!.y - (await page.getByRole('main').boundingBox())!.y;
    await expect.poll(offset).toBeGreaterThanOrEqual(0);
    await expect.poll(offset).toBeLessThan(40);
  });

  test('Unbekannter Abschnitt', async ({ page }) => {
    await openChapter(page, `${CHAPTER_2}#gibt-es-nicht`);
    await expect(heading(page)).toBeInViewport();
    expect(await scrollTop(page)).toBe(0);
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

    for (const chapter of [CHAPTER, CHAPTER_2, CHAPTER_3, CHAPTER_4, ...LATER_CHAPTERS.map(({ url }) => url), GLOSSARY]) {
      await openChapter(page, chapter);
      // Auch mit aufgeklappten Vertiefungen und Quellen.
      for (const toggle of await page.locator('summary').all()) await toggle.click();
      await expect(section(page, 'Quellen').getByRole('listitem').first()).toBeVisible();
      expect(await overflow()).toEqual({ doc: 0, main: 0 });
    }
  });

  for (const { number, url, sections } of [
    { number: 2, url: CHAPTER_2, sections: SECTIONS_2 },
    { number: 3, url: CHAPTER_3, sections: SECTIONS_3 },
    { number: 4, url: CHAPTER_4, sections: SECTIONS_4 },
    ...LATER_CHAPTERS,
  ]) {
    test(`Kapitel ${number}: Grafiken laden, Beschriftung deckt sich mit dem Bild`, { tag: '@layout' }, async ({ page }) => {
      await openChapter(page, url);
      for (const name of sections) {
        const image = section(page, name).locator('img');
        // Die Bilder laden verzögert, erst im Sichtfeld.
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((img: HTMLImageElement) => (img.complete ? img.naturalWidth : 0))).toBeGreaterThan(0);
        const overlay = section(page, name).getByRole('img', { name: /\S/ });
        const [picture, svg] = [(await image.boundingBox())!, (await overlay.boundingBox())!];
        for (const key of ['x', 'y', 'width', 'height'] as const) {
          expect(Math.abs(picture[key] - svg[key]), `${name}: ${key}`).toBeLessThan(1);
        }
      }
      // Die Namen der Ausbruchsarten stehen unter dem Bild und sind auch auf dem Smartphone lesbar.
      if (url === CHAPTER_4) {
        const names = section(page, 'Ausbruchsarten').getByRole('listitem');
        await expect(names).toHaveCount(4);
        for (const name of await names.all()) await expect(name).toBeVisible();
      }
    });
  }
});

test.describe('Unbekanntes oder nicht ladbares Kapitel', () => {
  test('Unbekanntes Kapitel', async ({ page }) => {
    for (const url of ['/knowledge/gibt-es-nicht']) {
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

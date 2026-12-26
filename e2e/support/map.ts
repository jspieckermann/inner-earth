import { expect, Locator, Page } from '@playwright/test';

export const worldMap = (page: Page) => page.locator('app-world-map');

export const mainNav = (page: Page, name = 'Hauptnavigation') => page.getByRole('navigation', { name });

export const mapCanvas = (page: Page, name = 'Interaktive Weltkarte') => page.getByRole('region', { name });

/** Marker über seinen zugänglichen Namen („Vesuv, Italien, …“). */
export const marker = (page: Page, name: string) =>
  worldMap(page).getByRole('button', { name: new RegExp(`^${name},`) });

/** Alle einzeln angezeigten Marker (der zugängliche Name endet mit dem Status). */
export const singleMarkers = (page: Page) =>
  worldMap(page).getByRole('button', { name: /(Aktiv|Schlummernd|Schlafend|Active|Dozing|Sleeping)$/ });

/** Alle Gruppen („Gruppe mit 12 Vulkanen, …“ bzw. „Group of 12 volcanoes, …“). */
export const clusters = (page: Page) => worldMap(page).getByRole('button', { name: /^(Gruppe mit|Group of) / });

/** Ein Element der Vulkan-Ebene (Marker oder Gruppe samt Vorschau) über seinen Schlüssel. */
export const mapItem = (page: Page, key: string) => worldMap(page).locator(`[data-key="${key}"]`);

/** Hinweis, solange die Vulkandaten laden. */
export const loadingHint = (page: Page) =>
  page.getByRole('status').filter({ hasText: /Vulkane werden geladen|Loading volcanoes/ });

/** Runder Button „Kartenoptionen“ (auch „…, Anpassungen aktiv“ bzw. „Map options“). */
export const optionsButton = (page: Page) =>
  page.locator('app-map-options').getByRole('button', { name: /^(Kartenoptionen|Map options)/ });

/** Panel der Kartenoptionen mit den Abschnitten „Ansicht“, „Ebenen“ und „Legende“. */
export const optionsPanel = (page: Page) => page.locator('#map-options-panel');

/** Schalter „Alle Vulkane“ (der zugängliche Name nennt zusätzlich die Anzahl). */
export const showAllSwitch = (page: Page) =>
  optionsPanel(page).getByRole('switch', { name: /^(Alle Vulkane|All volcanoes)/ });

/** Öffnet das Panel der Kartenoptionen (falls es nicht schon offen ist). */
export async function openOptions(page: Page): Promise<void> {
  if ((await optionsButton(page).getAttribute('aria-expanded')) !== 'true') await optionsButton(page).click();
  await expect(optionsPanel(page)).toBeVisible();
}

/** Schaltet „Alle Vulkane“ ein, wartet auf die Gruppen und schließt das Panel wieder (Escape). */
export async function showAllVolcanoes(page: Page): Promise<void> {
  await openOptions(page);
  await showAllSwitch(page).check();
  await expect(loadingHint(page)).toHaveCount(0, { timeout: 15_000 });
  await expect(clusters(page).first()).toBeAttached();
  await page.keyboard.press('Escape');
  await expect(optionsPanel(page)).toBeHidden();
}

/**
 * Lässt die Reliefkacheln unbeantwortet: Die Karte zeigt einfarbige Flächen. Jede geladene, aber auch jede abgelehnte
 * Kachel würde die Karte neu zeichnen, und das bremst die Tests in Software-Grafik deutlich.
 */
export async function holdRelief(page: Page): Promise<void> {
  await page.route('**/data/globe/**', () => undefined);
}

/**
 * Öffnet die Weltkarte und wartet, bis sie fertig geladen ist. Mit `allVolcanoes` schaltet sie über die Kartenoptionen
 * „Alle Vulkane“ ein und wartet auf die Gruppen; sonst bleibt sie im Startmodus „Bekannteste Vulkane“.
 * Mit `reduceMotion` richtet sich die Karte ohne Animation aus.
 *
 * Die Reliefkacheln bleiben aus, siehe `holdRelief`. Tests, die das Relief brauchen oder selbst abfangen, setzen `relief`.
 */
export async function openMap(page: Page, { reduceMotion = false, allVolcanoes = true, relief = false } = {}): Promise<void> {
  if (!relief) await holdRelief(page);
  if (reduceMotion) await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/map');
  // WebGL läuft in Software; bei paralleler Last braucht der erste Aufbau mitunter deutlich länger als 5 s.
  await expect(worldMap(page)).toHaveAttribute('data-status', 'ready', { timeout: 30_000 });
  if (allVolcanoes) await showAllVolcanoes(page);
}

export async function currentZoom(page: Page): Promise<number> {
  return Number(await worldMap(page).getAttribute('data-zoom'));
}

/** Summe aller Gruppen-Anzahlen und einzelnen Marker, also die Zahl der Vulkane auf der Karte. */
export async function volcanoesOnMap(page: Page): Promise<number> {
  const counts = await clusters(page).evaluateAll((els) => els.map((e) => Number(e.getAttribute('data-count'))));
  return counts.reduce((a, b) => a + b, 0) + (await singleMarkers(page).count());
}

/** Zoomt per Mausrad über dem Marker hinein, bis die Zoomstufe erreicht ist (der Marker bleibt unter dem Zeiger). */
export async function zoomInAt(page: Page, target: Locator, minZoom: number): Promise<void> {
  await expect(async () => {
    const box = (await target.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await page.mouse.wheel(0, -400);
    expect(await currentZoom(page)).toBeGreaterThan(minZoom);
  }).toPass({ timeout: 15_000 });
}

/** Sichtbarkeit des Markers wie MapLibre sie setzt: Produkt der Deckkraft des Buttons und seiner Vorfahren. */
export function effectiveOpacity(target: Locator): Promise<number> {
  return target.evaluate((el) => {
    let opacity = 1;
    for (let node: Element | null = el; node; node = node.parentElement) {
      opacity *= Number(getComputedStyle(node).opacity);
    }
    return opacity;
  });
}

/**
 * Sucht die Gruppe, deren Vorschau (Tooltip beim Fokus) den Text enthält, z. B. „bekanntester: Vesuv“. Geprüft werden
 * nur sichtbare Gruppen, zuerst die nahe der Bildmitte. Mit `without` die erste Gruppe, deren Vorschau den Text nicht
 * enthält. Gibt den Schlüssel der Gruppe zurück; sie hat danach den Fokus und zeigt ihre Vorschau.
 */
export async function findCluster(
  page: Page,
  text: string,
  { without = false } = {},
): Promise<string> {
  const keys = await worldMap(page)
    .locator('[data-key^="c:"]')
    .evaluateAll((hosts) => {
      const cx = innerWidth / 2;
      const cy = innerHeight / 2;
      const visible = (el: Element) => {
        for (let n: Element | null = el; n; n = n.parentElement) if (getComputedStyle(n).opacity === '0') return false;
        return true;
      };
      return hosts
        .filter(visible)
        .map((h) => {
          const r = h.getBoundingClientRect();
          return { key: h.getAttribute('data-key')!, d: Math.hypot(r.x + r.width / 2 - cx, r.y + r.height / 2 - cy) };
        })
        .sort((a, b) => a.d - b.d)
        .map((x) => x.key);
    });
  for (const key of keys) {
    const item = mapItem(page, key);
    // Richtet sich die Karte beim Fokus aus, kann sich die Gruppenbildung ändern; verschwundene Gruppen überspringen.
    if ((await item.count()) === 0) continue;
    await item.getByRole('button').focus();
    await expect(item.getByText(/^[\d.,]+ (Vulkane|volcanoes)$/)).toBeVisible();
    if ((await item.getByText(text).count()) > 0 !== without) return key;
  }
  throw new Error(`Keine Gruppe mit „${text}“ gefunden`);
}

/**
 * Zoomt auf einen Vulkan der Startauswahl: löst per Tastatur jeweils die Gruppe auf, die ihn als bekanntesten nennt,
 * bis sein Marker einzeln auf der Karte liegt. Funktioniert für Vulkane, die in ihren Gruppen die bekanntesten sind
 * (z. B. Vesuv).
 */
export async function zoomToVolcano(page: Page, name: string, famous = `bekanntester: ${name}`): Promise<void> {
  const target = marker(page, name);
  for (let step = 0; step < 10 && (await target.count()) === 0; step++) {
    const key = await findCluster(page, famous);
    await page.keyboard.press('Enter');
    await expect(mapItem(page, key)).toHaveCount(0);
  }
  await expect(target).toBeAttached();
  await expect.poll(() => effectiveOpacity(target)).toBe(1);
}

/**
 * Zieht die Karte waagerecht über die Bildmitte (Anteile der Kartenbreite) und wartet, bis sie zur Ruhe kommt
 * (MapLibre lässt die Bewegung nachlaufen).
 */
export async function dragMap(page: Page, fromShare: number, toShare: number): Promise<void> {
  const box = (await mapCanvas(page).boundingBox())!;
  const y = box.y + box.height / 2;
  await page.mouse.move(box.x + box.width * fromShare, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * toShare, y, { steps: 12 });
  await page.mouse.up();
  const position = () =>
    worldMap(page)
      .locator('[data-key]')
      .first()
      .evaluate((el) => el.style.transform);
  let last = '';
  await expect
    .poll(async () => {
      const now = await position();
      const settled = now === last;
      last = now;
      return settled;
    })
    .toBe(true);
}

/** Sucht eine freie Stelle der Karte (kein Marker, keine Bedienelemente) im angegebenen Bereich des Viewports. */
export async function emptyMapPoint(page: Page, xShare: number, yShare: number): Promise<{ x: number; y: number }> {
  const viewport = page.viewportSize()!;
  const point = { x: Math.round(viewport.width * xShare), y: Math.round(viewport.height * yShare) };
  const isCanvas = await page.evaluate(
    ({ x, y }) => document.elementFromPoint(x, y)?.classList.contains('maplibregl-canvas') ?? false,
    point,
  );
  expect(isCanvas, `freie Kartenstelle bei ${point.x}/${point.y}`).toBe(true);
  return point;
}

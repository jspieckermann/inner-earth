import { expect, Locator, Page, test } from '@playwright/test';
import { marker, openMap } from './support/map';

/** Sichtbare Größe des Marker-Symbols und stärkster Rand (Hervorhebung der Vulkane mit fertiger Detailseite). */
function symbolEmphasis(target: Locator) {
  return target.evaluate((button) => {
    const svg = button.querySelector('svg')!;
    const strokes = [...svg.querySelectorAll('*')].map((el) => parseFloat(getComputedStyle(el).strokeWidth) || 0);
    return { size: svg.getBoundingClientRect().width, stroke: Math.max(...strokes) };
  });
}

async function previewLink(page: Page, name: string): Promise<Locator> {
  await marker(page, name).focus();
  await page.keyboard.press('Enter');
  const card = page.getByRole('region', { name });
  await expect(card).toBeVisible();
  return card.getByRole('link', { name: /^Mehr erfahren/ });
}

// Mit nur einer fertigen Seite (Santorin) lässt sich „Neue Seite wird sichtbar“ am Ergebnis prüfen: Hervorhebung,
// „Mehr erfahren“ und Detailseite folgen gemeinsam der Liste; der Vesuv (Startauswahl) steht nicht darauf.
test.describe('Fertige Detailseite', () => {
  test('Neue Seite wird sichtbar; Startauswahl ohne fertige Seite', async ({ page }) => {
    // Bekannteste Vulkane: Santorin und Vesuv liegen als einzelne Marker auf der Karte.
    await openMap(page, { reduceMotion: true, allVolcanoes: false });
    const santorini = await symbolEmphasis(marker(page, 'Santorin'));
    const vesuvius = await symbolEmphasis(marker(page, 'Vesuv'));
    expect(santorini.size).toBeGreaterThan(vesuvius.size);
    expect(santorini.stroke).toBeGreaterThan(vesuvius.stroke);

    await expect(await previewLink(page, 'Vesuv')).toHaveCount(0);
    await expect(await previewLink(page, 'Santorin')).toHaveAttribute('href', /\/volcano\/santorini$/);

    await page.goto('/volcano/santorini');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Santorin');
    await expect(page.getByText('Dieser Bereich entsteht gerade.')).toHaveCount(0);

    await page.goto('/volcano/vesuvius');
    await expect(page.getByText('Dieser Bereich entsteht gerade.')).toBeVisible();
  });
});

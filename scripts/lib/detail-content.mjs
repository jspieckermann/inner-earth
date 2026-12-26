// Lädt die Inhalte der fertigen Detailseiten (TypeScript) für die Skripte und ihre Tests, ohne Netz und Browser.
import { build } from 'esbuild';

const CONTENT = './src/app/features/volcano-detail/content';
const ENTRY = `export { DETAIL_CONTENT } from '${CONTENT}/index';
export { MATERIAL_ORDER } from '${CONTENT}/volcano-detail-content';`;

let bundle;

/** Bündelt die Inhalte einmal je Prozess; jeder Inhalt bleibt über `DETAIL_CONTENT` einzeln ladbar. */
function contentModule() {
  bundle ??= build({
    stdin: { contents: ENTRY, resolveDir: process.cwd(), loader: 'ts' },
    bundle: true,
    format: 'esm',
    platform: 'neutral',
    write: false,
    logLevel: 'error',
    tsconfigRaw: '{}',
  }).then(({ outputFiles }) => import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].contents).toString('base64')}`));
  return bundle;
}

/** Zeichenreihenfolge der Materialien, dieselbe wie in der Komponente. */
export async function materialOrder() {
  return (await contentModule()).MATERIAL_ORDER;
}

/** Inhalte der genannten Vulkane (Standard: alle fertigen Seiten). Wirft bei unbekannter Kennung. */
export async function loadDetailContents(ids) {
  const { DETAIL_CONTENT } = await contentModule();
  const unknown = (ids ?? []).filter((id) => !DETAIL_CONTENT[id]);
  if (unknown.length > 0) throw new Error(`Keine fertige Detailseite: ${unknown.join(', ')}`);
  return Promise.all((ids?.length ? ids : Object.keys(DETAIL_CONTENT)).map((id) => DETAIL_CONTENT[id]()));
}

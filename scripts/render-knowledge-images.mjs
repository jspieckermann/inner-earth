// Rendert die Hintergrundbilder der Kapitelgrafiken (Szenen in scripts/lib/knowledge-scenes.mjs) mit WebGL im
// Playwright-Browser und schreibt sie als WebP. Beschriftungen und Klickflächen liegen als SVG in den Komponenten.
//
// Aufruf: node scripts/render-knowledge-images.mjs --earth <Datei> [--out <Ordner>] [Szene …]
//   --earth  Erdoberfläche als Plattkarte 2:1, höchstens 4096 px breit (NASA Blue Marble, gemeinfrei:
//            https://commons.wikimedia.org/wiki/File:Land_shallow_topo_2048.jpg)
//   --out    Zielordner (Standard: public/images/knowledge/inside-the-earth)
import { mkdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { fragment, SCENES, VERTEX } from './lib/knowledge-scenes.mjs';

/** Läuft im Browser: zeichnet die Szene in Kacheln, damit ein Software-Renderer nicht in die Zeitgrenze läuft. */
async function draw({ vertex, fragment, size, width, uniforms, earth }) {
  const canvas = document.createElement('canvas');
  const scale = width / size[0];
  canvas.width = width;
  canvas.height = Math.round(size[1] * scale);
  const gl = canvas.getContext('webgl', { preserveDrawingBuffer: true });
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, vertex],
    [gl.FRAGMENT_SHADER, fragment],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS))
      throw new Error(gl.getShaderInfoLog(shader));
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(program, 0, 'a');
  gl.vertexAttribPointer(gl.getAttribLocation(program, 'a'), 2, gl.FLOAT, false, 0, 0);
  if (earth) {
    const image = new Image();
    image.src = earth;
    await image.decode();
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  }
  for (const [name, value] of Object.entries({ ...uniforms, size, scale: [scale] })) {
    gl[`uniform${value.length}fv`](gl.getUniformLocation(program, name), value);
  }
  gl.enable(gl.SCISSOR_TEST);
  const tile = 200;
  for (let y = 0; y < canvas.height; y += tile) {
    for (let x = 0; x < canvas.width; x += tile) {
      gl.scissor(x, y, tile, tile);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      gl.finish();
    }
  }
  return canvas.toDataURL('image/png');
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    earth: { type: 'string' },
    out: { type: 'string', default: 'public/images/knowledge/inside-the-earth' },
  },
});
const needsEarth = (name) => name.startsWith('earth-');
const names = positionals.length ? positionals : Object.keys(SCENES);
const unknown = names.filter((name) => !SCENES[name]);
if (unknown.length)
  throw new Error(
    `Unbekannte Szene: ${unknown.join(', ')}. Vorhanden: ${Object.keys(SCENES).join(', ')}`,
  );
if (names.some(needsEarth) && !values.earth)
  throw new Error('Für die Erde fehlt --earth <Datei>.');

await mkdir(values.out, { recursive: true });
const browser = await chromium.launch();
try {
  for (const name of names) {
    const { scene, responsive, ...options } = SCENES[name];
    const earth =
      needsEarth(name)
        ? `data:image/jpeg;base64,${(await readFile(values.earth)).toString('base64')}`
        : undefined;
    const page = await browser.newPage();
    const url = await page.evaluate(draw, {
      ...options,
      vertex: VERTEX,
      fragment: fragment(scene),
      earth,
    });
    await page.close();
    const png = Buffer.from(url.split(',')[1], 'base64');
    for (const target of responsive ? [800, 1600] : [options.width]) {
      const file = join(values.out, `${name}${responsive ? `-${target}` : ''}.webp`);
      const { width, height, size } = await sharp(png)
        .resize(target)
        .webp({ quality: 82 })
        .toFile(file);
      console.log(`${file}: ${width} × ${height}, ${Math.round(size / 1024)} kB`);
    }
  }
} finally {
  await browser.close();
}

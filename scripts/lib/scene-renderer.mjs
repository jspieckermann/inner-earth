/**
 * Läuft im Playwright-Browser: zeichnet eine Szene mit WebGL und liefert sie als PNG-Daten-URL. Gezeichnet wird in
 * Kacheln, damit ein Software-Renderer nicht in die Zeitgrenze läuft. Darf nichts aus diesem Modul verwenden.
 *
 * @param options.textures Bilder (`image`, Daten-URL, waagrecht wiederholt) oder Datenfelder (`data` mit `width`,
 *   `height`; `Uint8Array` oder `Float32Array`, vier Werte je Punkt), je unter dem Uniform `name`
 */
export async function drawScene({ vertex, fragment, size, width, uniforms, textures = [] }) {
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
  const position = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  for (const [unit, texture] of textures.entries()) {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    if (texture.image) {
      const image = new Image();
      image.src = texture.image;
      await image.decode();
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    } else {
      const float = texture.data instanceof Float32Array;
      if (float && !(gl.getExtension('OES_texture_float') && gl.getExtension('OES_texture_float_linear')))
        throw new Error('Der Browser kann keine Gleitkomma-Texturen glätten.');
      const type = float ? gl.FLOAT : gl.UNSIGNED_BYTE;
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, texture.width, texture.height, 0, gl.RGBA, type, texture.data);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.uniform1i(gl.getUniformLocation(program, texture.name), unit);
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

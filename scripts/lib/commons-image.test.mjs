import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { checkLicense, cropBox, imageMeta, imageModule, parseFocus, plainText } from './commons-image.mjs';

describe('checkLicense', () => {
  it('accepts public domain, CC0, CC BY and CC BY-SA', () => {
    assert.deepEqual(checkLicense('Public domain'), { de: 'gemeinfrei', en: 'public domain' });
    assert.deepEqual(checkLicense('PD-USGov-NASA'), { de: 'gemeinfrei', en: 'public domain' });
    assert.deepEqual(checkLicense('CC0'), { de: 'CC0 1.0', en: 'CC0 1.0' });
    assert.deepEqual(checkLicense('CC BY 2.0'), { de: 'CC BY 2.0', en: 'CC BY 2.0' });
    assert.deepEqual(checkLicense('CC BY-SA 4.0'), { de: 'CC BY-SA 4.0', en: 'CC BY-SA 4.0' });
    assert.deepEqual(checkLicense('CC BY-SA 3.0 de'), { de: 'CC BY-SA 3.0', en: 'CC BY-SA 3.0' });
  });

  it('rejects every other or unknown licence', () => {
    for (const name of ['CC BY-NC 2.0', 'CC BY-ND 4.0', 'CC BY-NC-SA 3.0', 'GFDL', 'All rights reserved', '', undefined]) {
      assert.throws(() => checkLicense(name), /Lizenz nicht zugelassen/, String(name));
    }
  });
});

describe('plainText', () => {
  it('removes HTML and decodes entities', () => {
    assert.equal(
      plainText('<a href="//commons.wikimedia.org/wiki/User:X">Jane &amp; John</a>\n<span>O&#39;Neil&nbsp;</span>'),
      "Jane & John O'Neil",
    );
    assert.equal(plainText(undefined), '');
  });
});

describe('parseFocus and cropBox', () => {
  it('cuts the largest 3:2 area around the focus, inside the image', () => {
    assert.deepEqual(parseFocus(undefined), [0.5, 0.5]);
    assert.deepEqual(cropBox(4000, 2000, [0.5, 0.5]), { left: 500, top: 0, width: 3000, height: 2000 });
    assert.deepEqual(cropBox(3000, 3000, [0.5, 0.1]), { left: 0, top: 0, width: 3000, height: 2000 });
    assert.deepEqual(cropBox(4000, 2000, [1, 0.5]), { left: 1000, top: 0, width: 3000, height: 2000 });
    assert.throws(() => parseFocus('2,0'), /--focus/);
  });
});

describe('imageMeta', () => {
  const info = {
    width: 4000,
    height: 3000,
    url: 'https://upload.wikimedia.org/x.jpg',
    descriptionurl: 'https://commons.wikimedia.org/wiki/File:X.jpg',
    extmetadata: {
      Artist: { value: '<a href="#">Jane Doe</a>' },
      LicenseShortName: { value: 'CC BY-SA 4.0' },
      ObjectName: { value: 'Mount X at dawn' },
    },
  };

  it('prepares author, licence and title', () => {
    const meta = imageMeta(info, 'File:X.jpg');
    assert.equal(meta.artist, 'Jane Doe');
    assert.deepEqual(meta.license, { de: 'CC BY-SA 4.0', en: 'CC BY-SA 4.0' });
    assert.equal(meta.title, 'Mount X at dawn');
    assert.equal(meta.pageUrl, info.descriptionurl);
  });

  it('rejects non-free licences, missing authors and small images', () => {
    const with_ = (patch) => ({ ...info, extmetadata: { ...info.extmetadata, ...patch } });
    assert.throws(() => imageMeta(with_({ LicenseShortName: { value: 'CC BY-NC 2.0' } }), 'File:X.jpg'), /CC BY-NC 2.0/);
    assert.throws(() => imageMeta(with_({ Artist: { value: '' } }), 'File:X.jpg'), /Urheber fehlt/);
    assert.throws(() => imageMeta({ ...info, width: 1200 }, 'File:X.jpg'), /Bild zu klein/);
    const pd = imageMeta(with_({ Artist: undefined, LicenseShortName: { value: 'Public domain' }, ObjectName: undefined }), 'File:Mount_X.jpg');
    assert.equal(pd.artist, 'unbekannt');
    assert.equal(pd.title, 'Mount_X');
  });
});

describe('imageModule', () => {
  it('writes image data and a ready source entry', () => {
    const meta = imageMeta(
      {
        width: 2000,
        height: 1500,
        url: 'u',
        descriptionurl: 'https://commons.wikimedia.org/wiki/File:X.jpg',
        extmetadata: { Artist: { value: "O'Neil" }, LicenseShortName: { value: 'CC BY 4.0' }, ObjectName: { value: 'X' } },
      },
      'File:X.jpg',
    );
    const module = imageModule('la-palma', meta, { width: 1600, height: 1067 });
    assert.match(module, /export const LA_PALMA_IMAGE: Omit<DetailImage, 'alt'> = \{/);
    assert.match(module, /basePath: 'images\/volcanoes\/la-palma\/header'/);
    assert.match(module, /credit: \{ de: 'O\\'Neil, CC BY 4.0', en: 'O\\'Neil, CC BY 4.0' \}/);
    assert.match(module, /license: \{ de: 'CC BY 4.0', en: 'CC BY 4.0' \},\n {2}role: 'image',/);
  });
});

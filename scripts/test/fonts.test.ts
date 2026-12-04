import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';

const ROOT = path.resolve(__dirname, '../..');
const css = fs.readFileSync(path.join(ROOT, 'app/fonts.css'), 'utf8');

type Face = { family: string; weight: string; style: string; range: string; src: string };

const faces: Face[] = [...css.matchAll(/@font-face\s*{([^}]*)}/g)].flatMap(([, body]) => {
  const url = body.match(/url\(([^)]+)\)/);
  if (!url) return []; // the size-adjusted fallback faces use local()
  const get = (prop: string) => body.match(new RegExp(`(?:^|;)\\s*${prop}:([^;]*)`))?.[1].trim() ?? '';
  return [
    {
      family: get('font-family').replace(/["']/g, ''),
      weight: get('font-weight'),
      style: get('font-style'),
      range: get('unicode-range'),
      src: url[1].replace(/["']/g, ''),
    },
  ];
});

test('every self-hosted font file that fonts.css names exists in public/fonts', () => {
  assert.ok(faces.length >= 30);
  for (const f of faces) {
    assert.match(f.src, /^\/fonts\/[a-z0-9-]+\.woff2$/, f.src);
    assert.ok(fs.existsSync(path.join(ROOT, 'public', f.src)), `${f.src} is missing`);
  }
});

test('each unicode-range of a family, weight and style has its own file', () => {
  // The Google Fonts split gives each range its own file. Two ranges on one file
  // means a file was copied over another, so some characters fall back to a system font.
  const seen = new Map<string, string>();
  for (const f of faces) {
    const key = `${f.family}|${f.weight}|${f.style}|${f.src}`;
    const other = seen.get(key);
    assert.ok(!other || other === f.range, `${f.src} serves two ranges for ${f.family} ${f.weight} ${f.style}`);
    seen.set(key, f.range);
  }
});

test('every preloaded font is declared in fonts.css', () => {
  const layout = fs.readFileSync(path.join(ROOT, 'app/layout.tsx'), 'utf8');
  const preloaded = [...layout.matchAll(/'([a-z0-9-]+\.woff2)'/g)].map((m) => `/fonts/${m[1]}`);
  assert.ok(preloaded.length > 0);
  const declared = new Set(faces.map((f) => f.src));
  for (const p of preloaded) assert.ok(declared.has(p), `${p} is preloaded but not declared`);
});

test('font files match SHA256SUMS: they are served with a one-year immutable cache, so never edit one in place', () => {
  const dir = path.join(ROOT, 'public/fonts');
  const listed = new Map(
    fs
      .readFileSync(path.join(dir, 'SHA256SUMS'), 'utf8')
      .trim()
      .split('\n')
      .map((line) => {
        const [sum, file] = line.split(/\s+/);
        return [file, sum] as const;
      }),
  );
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.woff2'));
  assert.deepEqual([...listed.keys()].sort(), files.sort(), 'SHA256SUMS and the woff2 files differ');
  for (const file of files) {
    const bytes = fs.readFileSync(path.join(dir, file));
    assert.equal(bytes.subarray(0, 4).toString('latin1'), 'wOF2', `${file} is not a woff2 file`);
    const sum = createHash('sha256').update(bytes).digest('hex');
    assert.equal(
      sum,
      listed.get(file),
      `${file} changed. Visitors may hold the old copy for a year: add the new font under a new file name instead.`,
    );
  }
});

test('the licence text ships with the fonts', () => {
  const ofl = fs.readFileSync(path.join(ROOT, 'public/fonts/OFL.txt'), 'utf8');
  assert.match(ofl, /SIL OPEN FONT LICENSE Version 1\.1/);
  assert.match(ofl, /Newsreader Project Authors/);
  assert.match(ofl, /IBM Corp\./);
});

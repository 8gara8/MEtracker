import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { MAX_SPARK_BARS, bucketRanges, thinMax, thinMinMax } from '../../lib/spark';
import {
  PAGE_BUDGET_BYTES,
  isPlainPagePath,
  pageProblems,
  plainPages,
  routerLinksToPlainPages,
  slimExport,
  stripScripts,
} from '../slim-export';

const PAGE = (body = '<article><p>Brief</p></article>', extra = '') =>
  `<!DOCTYPE html><html><head>` +
  `<link rel="preload" href="/fonts/a.woff2" as="font" type="font/woff2" crossorigin="anonymous"/>` +
  `<link rel="stylesheet" href="/_next/static/css/a.css" data-precedence="next"/>` +
  `<link rel="preload" href="/_next/static/chunks/a.js" as="script" fetchPriority="low"/>` +
  `<link rel="modulepreload" href="/_next/static/chunks/b.js"/>` +
  `<script src="/_next/static/chunks/a.js" async=""></script>` +
  `</head><body>${body}${extra}` +
  `<script>self.__next_f.push([1,"<article>copy</article>"])</script></body></html>`;

function exportTree(files: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'slim-'));
  for (const [name, content] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), content);
  }
  return dir;
}

const TREE = {
  'index.html': PAGE(),
  'index.txt': 'rsc',
  'about.html': PAGE(),
  'about.txt': 'rsc',
  'brief/2026-12-04-day-280.html': PAGE(),
  'brief/2026-12-04-day-280.txt': 'rsc',
  'brief/2026-12-04-day-280/opengraph-image': 'png',
};

test('stripScripts removes scripts and script preloads, and keeps fonts, stylesheet and content', () => {
  const out = stripScripts(PAGE());
  assert.doesNotMatch(out, /<script/i);
  assert.doesNotMatch(out, /as="script"/);
  assert.doesNotMatch(out, /modulepreload/);
  assert.match(out, /as="font"/);
  assert.match(out, /rel="stylesheet"/);
  assert.match(out, /<article><p>Brief<\/p><\/article>/);
  assert.ok(out.length < PAGE().length / 2);
});

test('pageProblems accepts a good page and names what is wrong with a bad one', () => {
  assert.deepEqual(pageProblems(stripScripts(PAGE())), []);
  assert.deepEqual(pageProblems(PAGE()), ['still has a <script>']);
  assert.match(pageProblems(stripScripts(PAGE('<main></main>')))[0], /no <article>/);
  assert.match(pageProblems('<html><article></article></html>')[0], /no stylesheet/);
  assert.match(pageProblems(stripScripts(PAGE()).slice(0, -10)).join(), /does not end with <\/html>/);
});

test('slimExport slims the home page and brief pages, and leaves other pages alone', () => {
  const dir = exportTree(TREE);
  const report = slimExport(dir);
  assert.equal(report.pages, 2);
  assert.deepEqual(report.problems, []);
  assert.deepEqual(report.overBudget, []);
  for (const f of ['index.html', 'brief/2026-12-04-day-280.html']) {
    assert.doesNotMatch(fs.readFileSync(path.join(dir, f), 'utf8'), /<script/i);
  }
  assert.ok(!fs.existsSync(path.join(dir, 'index.txt')));
  assert.ok(!fs.existsSync(path.join(dir, 'brief/2026-12-04-day-280.txt')));
  assert.match(fs.readFileSync(path.join(dir, 'about.html'), 'utf8'), /<script/);
  assert.ok(fs.existsSync(path.join(dir, 'about.txt')));
  assert.ok(fs.existsSync(path.join(dir, 'brief/2026-12-04-day-280/opengraph-image')));
  assert.ok(report.bytesAfter < report.bytesBefore);
});

test('slimExport can run twice', () => {
  const dir = exportTree(TREE);
  slimExport(dir);
  const again = slimExport(dir);
  assert.deepEqual(again.problems, []);
  assert.equal(again.bytesAfter, again.bytesBefore);
});

test('slimExport reports a missing brief, a missing share image and a page over budget', () => {
  const noArticle = exportTree({ ...TREE, 'index.html': PAGE('<main></main>') });
  assert.match(slimExport(noArticle).problems.join(), /index\.html has no <article>/);

  const noImage = exportTree({ ...TREE });
  fs.rmSync(path.join(noImage, 'brief/2026-12-04-day-280/opengraph-image'));
  assert.match(slimExport(noImage).problems.join(), /has no share image/);

  const big = exportTree({ ...TREE, 'brief/2026-12-04-day-280.html': PAGE('<article>' + 'x'.repeat(PAGE_BUDGET_BYTES) + '</article>') });
  const report = slimExport(big);
  assert.deepEqual(report.problems, []);
  assert.match(report.overBudget[0], /2026-12-04-day-280\.html is 2\d\d KB, over the 200 KB budget/);
  assert.equal(report.largest.page, 'brief/2026-12-04-day-280.html');
});

test('slimExport refuses a folder that is not an export', () => {
  assert.throws(() => slimExport(exportTree({ 'x.txt': '' })), /run "next build" first/);
});

test('plainPages lists the home page and every brief', () => {
  assert.deepEqual(plainPages(exportTree(TREE)), ['index', 'brief/2026-12-04-day-280']);
  assert.deepEqual(plainPages(exportTree({ 'index.html': PAGE() })), ['index']);
});

test('trend charts thin long histories to a fixed size and keep spikes', () => {
  assert.deepEqual(bucketRanges(5, 10), [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5]]);
  assert.deepEqual(bucketRanges(10, 4), [[0, 2], [2, 5], [5, 7], [7, 10]]);

  const short = [1, 2, 3];
  assert.equal(thinMax(short), short);
  assert.equal(thinMax(Array.from({ length: MAX_SPARK_BARS }, () => 1)).length, MAX_SPARK_BARS);
  assert.deepEqual(thinMinMax(short, 100), [{ i: 0, v: 1 }, { i: 1, v: 2 }, { i: 2, v: 3 }]);

  const long = Array.from({ length: 1000 }, (_, i) => (i === 500 ? 99 : i === 777 ? -5 : 1));
  const bars = thinMax(long);
  assert.equal(bars.length, MAX_SPARK_BARS);
  assert.ok(bars.includes(99));
  // The newest bar is the latest day itself, never the highest of a merged pair.
  assert.equal(thinMax([...Array.from({ length: MAX_SPARK_BARS }, () => 10), 50, 20]).at(-1), 20);
  assert.equal(thinMax([...Array.from({ length: 998 }, () => 10), 50, 20]).at(-1), 20);
  assert.equal(thinMax([5, 6, 7, 8], 1).length, 1);
  const line = thinMinMax(long, 100);
  assert.ok(line.length <= 202);
  assert.ok(line.some((p) => p.i === 500 && p.v === 99));
  assert.ok(line.some((p) => p.i === 777 && p.v === -5));
  assert.equal(line[0].i, 0);
  assert.equal(line.at(-1)?.i, 999);
  assert.ok(line.every((p, k) => k === 0 || p.i > line[k - 1].i));
});

test('isPlainPagePath is exactly the home page and /brief/ paths', () => {
  for (const p of ['/', '/?x=1', '/#top', '/brief/', '/brief/2026-12-04-day-280', '/brief/2026-12-04-day-280#s2']) {
    assert.equal(isPlainPagePath(p), true, p);
  }
  for (const p of ['/archive', '/clocks', '/casualties', '/timeline', '/about', '/archive/', '/briefing', '/brief', '/api/brief/x', '']) {
    assert.equal(isPlainPagePath(p), false, p);
  }
});

test('routerLinksToPlainPages flags router and Link navigation to a plain page, and allows the other routes', () => {
  // These are the routes that still ship their navigation data.
  assert.deepEqual(routerLinksToPlainPages("router.push('/archive');"), []);
  assert.deepEqual(routerLinksToPlainPages("router.replace('/clocks');"), []);
  assert.deepEqual(routerLinksToPlainPages('router.prefetch("/casualties");'), []);
  assert.deepEqual(routerLinksToPlainPages('<Link href="/archive" className="x">Archive</Link>'), []);
  assert.deepEqual(routerLinksToPlainPages("<Link href={'/clocks'}>Clocks</Link>"), []);
  assert.deepEqual(routerLinksToPlainPages("router.push('/briefing');"), []);
  assert.deepEqual(routerLinksToPlainPages('router.push(href);'), []);
  // These would ask for a .txt file that slim-export deleted.
  assert.deepEqual(routerLinksToPlainPages("router.push('/');"), ['router call to "/"']);
  assert.deepEqual(routerLinksToPlainPages('router.replace("/");'), ['router call to "/"']);
  assert.deepEqual(routerLinksToPlainPages('router.push(`/brief/${slug}`);'), ['router call to "/brief/"']);
  assert.deepEqual(routerLinksToPlainPages("router.prefetch('/brief/2026-12-04-day-280');"), [
    'router call to "/brief/2026-12-04-day-280"',
  ]);
  assert.deepEqual(routerLinksToPlainPages('useRouter().push("/")'), ['router call to "/"']);
  assert.deepEqual(routerLinksToPlainPages('<Link href="/">Today</Link>'), ['<Link href="/">']);
  assert.deepEqual(routerLinksToPlainPages('<Link href={`/brief/${b.slug}`} className="x">'), ['<Link href="/brief/">']);
  // Both kinds in one file, with an allowed one between them.
  assert.deepEqual(
    routerLinksToPlainPages("router.push('/archive'); router.push('/'); <Link href='/brief/x'>"),
    ['<Link href="/brief/x">', 'router call to "/"'],
  );
});

test('a computed route that starts with "/" is not the home page, but "/" and /brief/ targets are still flagged', () => {
  // `tab` typed as 'archive' | 'clocks' can only reach routes that keep their navigation data.
  assert.deepEqual(routerLinksToPlainPages('const tab: "archive" | "clocks" = x; router.push(`/${tab}`);'), []);
  assert.deepEqual(routerLinksToPlainPages('router.replace(`/${tab}`);'), []);
  assert.deepEqual(routerLinksToPlainPages('router.prefetch(`/${tab}/details`);'), []);
  assert.deepEqual(routerLinksToPlainPages('<Link href={`/${tab}`}>Open</Link>'), []);
  // A closed "/" is the home page, however it is quoted.
  assert.deepEqual(routerLinksToPlainPages("router.push('/');"), ['router call to "/"']);
  assert.deepEqual(routerLinksToPlainPages('router.push("/");'), ['router call to "/"']);
  assert.deepEqual(routerLinksToPlainPages('router.push(`/`);'), ['router call to "/"']);
  assert.deepEqual(routerLinksToPlainPages('<Link href={`/`}>Today</Link>'), ['<Link href="/">']);
  // A query or hash after the "/" is written out, so the path is the home page.
  assert.deepEqual(routerLinksToPlainPages('router.push(`/?tab=${tab}`);'), ['router call to "/?tab="']);
  assert.deepEqual(routerLinksToPlainPages("router.push('/#top');"), ['router call to "/#top"']);
  // /brief/ plus a computed part is always a brief page.
  assert.deepEqual(routerLinksToPlainPages('router.push(`/brief/${slug}`);'), ['router call to "/brief/"']);
  assert.deepEqual(routerLinksToPlainPages('router.push(`/brief/${slug}#s2`);'), ['router call to "/brief/"']);
  assert.deepEqual(routerLinksToPlainPages('<Link href={`/brief/${b.slug}`}>x</Link>'), ['<Link href="/brief/">']);
  // The other routes stay allowed, written out or computed.
  assert.deepEqual(routerLinksToPlainPages("router.push('/archive'); router.replace(`/clocks`);"), []);
});

test('nothing in the site navigates to a plain page through the client router', () => {
  // Reads the source of app/ and components/, so it catches a literal target; a computed
  // href (as in MastheadNav, which renders its "Today" tab as a plain <a>) is not seen.
  const root = path.resolve(__dirname, '../..');
  const offenders: string[] = [];
  const walk = (d: string) => {
    for (const e of fs.readdirSync(path.join(root, d), { withFileTypes: true })) {
      const rel = path.join(d, e.name);
      if (e.isDirectory()) walk(rel);
      else if (/\.tsx?$/.test(e.name)) {
        for (const hit of routerLinksToPlainPages(fs.readFileSync(path.join(root, rel), 'utf8'))) {
          offenders.push(`${rel}: ${hit}`);
        }
      }
    }
  };
  walk('app');
  walk('components');
  assert.deepEqual(offenders, [], 'use a plain <a href> or window.location.assign for plain pages');
});

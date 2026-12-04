/**
 * Post-build step: turns the brief pages of the static export into plain HTML.
 *
 * `next build` writes every page three times: the HTML, the same content again
 * inside <script> tags (so React can hydrate it), and a `<page>.txt` file that
 * the browser fetches when it moves between pages without reloading. Brief
 * pages and the home page (the latest brief) have nothing interactive, so
 * this removes the scripts and the `.txt` files, which is about three quarters
 * of what each page weighs. Without them a link is an ordinary page load. The
 * stylesheet, fonts and share images stay.
 *
 * Other pages (Archive, Escalation, Casualties, Clocks, About) keep their
 * scripts, and so does `_next/`: they are few and do not grow with the archive.
 * Links to the plain pages are normal `<a>` links (see MastheadNav and the
 * archive page), so no page asks for data that has been removed.
 *
 * The step fails the build if a plain page looks wrong, so a broken page is
 * never deployed. A page over PAGE_BUDGET_BYTES fails it in CI and warns
 * elsewhere, so it cannot grow back unnoticed without blocking a morning brief.
 *
 *   tsx scripts/slim-export.ts [--out out]
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

/** Largest a plain page may be once slimmed. Day 280 is about 125 KB and the largest so far about 145 KB; a page stops growing with the archive after a year of briefs. */
export const PAGE_BUDGET_BYTES = 200_000;

/** Removes every <script> element and every link that preloads a script. Fonts and the stylesheet stay. */
export function stripScripts(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
    .replace(/<link\b[^>]*>/gi, (tag) =>
      /\bas="script"/i.test(tag) || /\brel="modulepreload"/i.test(tag) ? '' : tag,
    );
}

/** What is wrong with a slimmed brief page, if anything. */
export function pageProblems(html: string): string[] {
  const problems: string[] = [];
  if (/<script\b/i.test(html)) problems.push('still has a <script>');
  if (!/<article[\s>]/.test(html)) problems.push('has no <article>, the brief itself');
  if (!/<link\b[^>]*\brel="stylesheet"/i.test(html)) problems.push('has no stylesheet link');
  if (!/<\/html>\s*$/.test(html)) problems.push('does not end with </html>');
  return problems;
}

export type SlimReport = {
  pages: number;
  bytesBefore: number;
  bytesAfter: number;
  largest: { page: string; bytes: number };
  /** Structural problems: the build must fail. */
  problems: string[];
  /** Pages over PAGE_BUDGET_BYTES. */
  overBudget: string[];
};

/** The pages that become plain HTML, as paths without extension, relative to the export folder. */
export function plainPages(outDir: string): string[] {
  const dir = path.join(outDir, 'brief');
  const briefs = fs.existsSync(dir)
    ? fs
        .readdirSync(dir)
        .filter((f) => f.endsWith('.html'))
        .sort()
        .map((f) => `brief/${f.slice(0, -'.html'.length)}`)
    : [];
  return ['index', ...briefs];
}

/**
 * True for a URL path that is a plain page: the home page ("/") and brief pages
 * ("/brief/..."). Other routes (/archive, /clocks, ...) keep their scripts and
 * page data, so the client router can open them.
 */
export function isPlainPagePath(urlPath: string): boolean {
  const p = urlPath.split(/[?#]/)[0];
  return p === '/' || p.startsWith('/brief/');
}

/**
 * Whether a navigation target written in source is a plain page. `text` is what
 * the literal holds before it ends. A `complete` literal ends at its closing
 * quote, so `text` is the whole path. An incomplete one is a template literal
 * cut at its first ${...}, so `text` is only a prefix and the rest is computed:
 * "/brief/" followed by anything is still a brief page, and a prefix with a
 * "?" or "#" has its path fully written, but a bare "/" prefix (as in
 * `/${tab}`) could become any route, so it is not the home page.
 */
function targetIsPlainPage(text: string, complete: boolean): boolean {
  if (complete || /[?#]/.test(text)) return isPlainPagePath(text);
  return text.startsWith('/brief/');
}

/**
 * Client-router navigations in a source file that target a plain page: a
 * next/link <Link href> or router.push/replace/prefetch whose target is a string
 * or template literal, judged by targetIsPlainPage. Plain pages have no
 * page-data (.txt) file, so the router would request one that does not exist.
 * A target that is only computed (as in MastheadNav), or a template that starts
 * with a computed part after a bare "/" (`/${tab}`), is not seen. Returns one
 * line per hit.
 */
export function routerLinksToPlainPages(source: string): string[] {
  const hits: string[] = [];
  // An opening quote, the text up to the next quote or ${, and what ended it.
  const literal = '[`\'"]([^`\'"$]*)([`\'"]?)';
  for (const m of source.matchAll(new RegExp(`<Link\\b[^>]*?\\bhref=\\{?\\s*${literal}`, 'g'))) {
    if (targetIsPlainPage(m[1], m[2] !== '')) hits.push(`<Link href="${m[1]}">`);
  }
  for (const m of source.matchAll(
    new RegExp(`\\b(?:router|useRouter\\(\\))\\s*\\.\\s*(?:push|replace|prefetch)\\(\\s*${literal}`, 'g'),
  )) {
    if (targetIsPlainPage(m[1], m[2] !== '')) hits.push(`router call to "${m[1]}"`);
  }
  return hits;
}

function sizeOfTree(dir: string): number {
  let total = 0;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    total += e.isDirectory() ? sizeOfTree(p) : fs.statSync(p).size;
  }
  return total;
}

export function slimExport(outDir: string): SlimReport {
  if (!fs.existsSync(path.join(outDir, 'index.html'))) {
    throw new Error(`No export in ${outDir}: run "next build" first.`);
  }
  const before = sizeOfTree(outDir);
  const report: SlimReport = {
    pages: 0,
    bytesBefore: before,
    bytesAfter: 0,
    largest: { page: '', bytes: 0 },
    problems: [],
    overBudget: [],
  };
  for (const page of plainPages(outDir)) {
    const file = path.join(outDir, `${page}.html`);
    const html = stripScripts(fs.readFileSync(file, 'utf8'));
    for (const p of pageProblems(html)) report.problems.push(`${page}.html ${p}`);
    if (page !== 'index' && !fs.existsSync(path.join(outDir, page, 'opengraph-image'))) {
      report.problems.push(`${page} has no share image (${page}/opengraph-image)`);
    }
    const bytes = Buffer.byteLength(html);
    if (bytes > PAGE_BUDGET_BYTES) {
      report.overBudget.push(`${page}.html is ${(bytes / 1000).toFixed(0)} KB, over the ${PAGE_BUDGET_BYTES / 1000} KB budget`);
    }
    if (bytes > report.largest.bytes) report.largest = { page: `${page}.html`, bytes };
    fs.writeFileSync(file, html);
    fs.rmSync(path.join(outDir, `${page}.txt`), { force: true });
    report.pages += 1;
  }
  report.bytesAfter = sizeOfTree(outDir);
  return report;
}

const mb = (n: number) => `${(n / 1e6).toFixed(1)} MB`;

function main(argv: string[]): number {
  const i = argv.indexOf('--out');
  const outDir = path.resolve(ROOT, i >= 0 ? argv[i + 1] : 'out');
  let report: SlimReport;
  try {
    report = slimExport(outDir);
  } catch (e) {
    console.error(`slim-export: ${(e as Error).message}`);
    return 1;
  }
  console.log(
    `slim-export: ${report.pages} plain pages, ${mb(report.bytesBefore)} -> ${mb(report.bytesAfter)}; ` +
      `largest ${report.largest.page} ${(report.largest.bytes / 1000).toFixed(0)} KB (budget ${PAGE_BUDGET_BYTES / 1000} KB)`,
  );
  for (const p of report.problems) console.error(`slim-export: ${p}`);
  const strict = Boolean(process.env.GITHUB_ACTIONS);
  for (const p of report.overBudget) console[strict ? 'error' : 'warn'](`slim-export: ${p}`);
  return report.problems.length > 0 || (strict && report.overBudget.length > 0) ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exit(main(process.argv.slice(2)));
}

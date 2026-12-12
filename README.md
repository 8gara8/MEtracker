# ME War Intel Brief

A public daily intelligence brief on the 2026 US-Israeli war on Iran (Operation
Epic Fury), researched and written by Claude every morning and published at
**https://metracker.vercel.app**. Produced by 3D ([@8gara8](https://x.com/8gara8)).

## How a brief gets published

1. **Producer.** A Claude desktop scheduled task on JL's Mac runs `scripts/daily.sh` every morning
   (Asia/Taipei) in the local checkout `~/Projects/MEtracker`, following `routine/TASK.md`. The
   script (`scripts/daily.ts`) owns the lock, git sync, validation, the single commit and push, the
   live check and the failure path. It starts a headless, restricted Claude research agent
   (`routine/RUN_PROMPT.md`) that can only search, read and write three drafts in `drafts/DATE/`:
   the brief, its `.data.ts` sidecar and the rolling context. The script stages them, registers the
   brief in `lib/brief-data.ts`, validates (link check, source rubric, word limits, `tsc`, and that
   every cited URL was seen in this run) and sends errors back to the agent for up to two repairs.
   It writes `logs/DATE.summary.md`, which the task posts as JL's morning update. Failed drafts go
   to `~/Documents/MEwar/needs-review/`.
2. **Checks on GitHub.** `.github/workflows/ci.yml` typechecks, runs the tests, validates every
   brief from day 68 on, and builds the site on every PR and push.
   `.github/workflows/archive.yml` then saves Wayback Machine snapshots of the new
   brief's sources into `content/archive.json`.
3. **Site.** Vercel builds the Next.js 15 site on every push to `main`.

The agent uses the isolated Claude CLI and keychain token set up for EuropeTracker
(`~/.europetracker/cli`, keychain item `europetracker-claude-oauth`) with its own config directory
`~/.metracker/claude`. House rules for agents on the Mac are in `~/Documents/MEwar/AGENTS.md`.

## Repo layout

```
content/briefs/       One MDX brief + .data.ts sidecar per day.
content/context.md    Rolling analytical context, rewritten every morning.
content/archive.json  Source URL → saved Wayback snapshot (written by the archive workflow).
lib/                  Brief loader, types, source helpers, build-time aggregation.
components/, app/     The site (App Router).
scripts/              validate-brief, archive-sources, normalize-sources, wc-check, build-data.
routine/              Frontmatter JSON schema, prompts and few-shot examples.
.claude/skills/       The skill the morning task follows.
```

`SPEC.md`, `ME_DESIGN_v1.8.md` and the `.docx` design files are the original
design history (cloud routines, PR flow); the skill is the current contract.

## Commands

```bash
npm ci                    # install (use the Mac's native arm64 Node)
npm run dev               # site at http://localhost:3000
npm run validate-brief content/briefs/<slug>.mdx   # one brief, with link checks
npm run validate:ci       # every brief from day 68, offline
npm run typecheck
npm run build             # build:data, next build, then slim-export (see below)
npm test                  # pipeline unit tests
npm run daily -- --dry-run   # full morning run without commit or push
```

## Keeping the deployment small

Vercel Hobby gives the whole team 10 GB of Deployment Storage and keeps the
last three production builds, so what `out/` weighs is paid three times, and
the other trackers draw on the same 10 GB. Three things keep this site small:

- **Trend charts are bounded** (`lib/spark.ts`). A brief page draws each
  sparkline from every earlier brief, so unbounded charts made each page, and
  the whole build, grow with the archive. Bar charts are one SVG path and show
  at most a year of bars (older days share a bar showing their highest value);
  clock lines keep at most about 200 points (each stretch's low and high).
- **Brief pages and the home page are plain HTML** (`scripts/slim-export.ts`,
  run by `npm run build`). `next build` stores each page three times: the HTML,
  the same content in `<script>` tags for hydration, and a `.txt` file for
  client-side navigation. Those pages have nothing interactive, so the step
  removes the scripts and the `.txt` files. Links to them are plain `<a>`, not
  `next/link` (see `MastheadNav` and `app/archive/page.tsx`); keep it that way.
  The step fails the build if a plain page has no brief in it, no stylesheet or
  no `opengraph-image`, and in CI if a page is over 200 KB.
  The bar at the top of every page that links the four trackers
  (`components/layout/TrackerRow.tsx`, addresses in `lib/trackers.ts`) is plain
  server-rendered `<a>` tags for the same reason.
- **Fonts are self-hosted** (`app/fonts.css`, `public/fonts/`), the same Google
  Fonts files as before, so a build needs no network and the fonts are cached
  for a year.

At 280 briefs the export is about 45 MB (it was 225 MB). Each new brief adds
its exported HTML page (about 126 KB at Day 280) and its share image (about
45 KB): roughly 170 KB together. The charts inside a page are bounded (a year of
bars, about 200 points per clock line), so a page stops growing with the
archive; after that its size varies only with the brief's own text (the largest
so far is 145 KB, and CI fails a page over 200 KB).

## Source rules

Each source in a brief's frontmatter has the publisher's own `url`, the real
`accessed_at`, and a `category` from the twelve-category rubric (DESIGN §3.1).
From day 250 the validator requires at least six categories with none above half
of the sources, and it checks the publisher links (bot-blocking 401/403/429 count
as live). The site links the publisher page and adds an `[archived]` link when
`content/archive.json` has a snapshot.

## License

MIT.

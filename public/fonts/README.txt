Self-hosted web fonts for the ME War Intel Brief.

Newsreader (Production Type) and IBM Plex Sans / IBM Plex Mono (IBM Corp.),
all licensed under the SIL Open Font License 1.1 (https://openfontlicense.org).

These woff2 files are the Google Fonts subsets the site used to download at
build time, copied unchanged, so the pages look the same. app/fonts.css
declares them, with the same unicode-range split. Files are named by family,
weight (var = variable font) and subset, and are never edited in place: to
change a font, add a new file name and point app/fonts.css at it.

import assert from 'node:assert/strict';
import { test } from 'node:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { TrackerRow } from '../../components/layout/TrackerRow';
import { THIS_TRACKER, TRACKERS } from '../../lib/trackers';

test('the trackers bar links ME, Europe, Cyber and Unveiling in the order the other sites use', () => {
  assert.deepEqual(
    TRACKERS.map((t) => t.label),
    ['ME', 'Europe', 'Cyber', 'Unveiling'],
  );
  assert.deepEqual(
    TRACKERS.map((t) => t.href),
    [
      '/',
      'https://europetracker.vercel.app',
      'https://cybertracker-alpha.vercel.app',
      'https://unveilingtracker.vercel.app',
    ],
  );
});

test('this site is the only marked tab, and every link is a plain <a> that stays in the tab', () => {
  const html = renderToStaticMarkup(React.createElement(TrackerRow));
  assert.match(html, /<nav aria-label="Trackers"/);
  const links = [...html.matchAll(/<a ([^>]*)>([^<]*)<\/a>/g)];
  assert.equal(links.length, 4);
  const marked = links.filter((m) => m[1].includes('aria-current="true"')).map((m) => m[2]);
  assert.deepEqual(marked, ['ME']);
  assert.equal(THIS_TRACKER, 'me');
  assert.ok(links.every((m) => !m[1].includes('target=')));
  assert.ok(!/<script/i.test(html));
});

import React from 'react';
import { THIS_TRACKER, TRACKERS } from '@/lib/trackers';

// The bar at the very top of the masthead that links the four trackers (ME,
// Europe, Cyber, Unveiling) to each other, as the other three sites' mastheads
// do. This site's own tab is filled and marked aria-current="true"; the others
// are plain links to the sibling's address.
//
// A server component with plain <a> tags and no script: brief pages are
// slimmed to bare HTML (scripts/slim-export.ts), so nothing here may need
// client code, and the home link is a plain <a> for the same reason.
export function TrackerRow() {
  return (
    <nav
      aria-label="Trackers"
      className="mb-[10px] flex items-center overflow-x-auto border-b border-paper-rule-soft font-sans text-[11px] font-semibold uppercase tracking-stamp [scrollbar-width:none] min-[901px]:overflow-visible min-[901px]:text-[12px] [&::-webkit-scrollbar]:hidden"
    >
      {TRACKERS.map((t) => {
        const here = t.id === THIS_TRACKER;
        return (
          <a
            key={t.id}
            href={t.href}
            aria-current={here ? 'true' : undefined}
            className="whitespace-nowrap border-r border-paper-rule-soft px-3 py-[10px] min-[901px]:px-4"
            style={{
              background: here ? '#14161A' : 'transparent',
              color: here ? '#F3EEE3' : '#14161A',
            }}
          >
            {t.label}
          </a>
        );
      })}
    </nav>
  );
}

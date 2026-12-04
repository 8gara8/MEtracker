import React from 'react';
import { MAX_SPARK_BARS, thinMax } from '@/lib/spark';

const r1 = (n: number) => +n.toFixed(1);

/** Up to this many bars, each bar gets its own opacity (a few bytes each); beyond it one gradient does the fade. */
const FLAT_FADE_MAX_BARS = 16;

/**
 * A row of bars, one per day, drawn as a path: a brief page used to carry one
 * <rect> per day per chart. Each bar is a vertical stroke 7 units wide. Past
 * MAX_SPARK_BARS days, neighbouring days share a bar showing the highest of
 * them, and the gap between bars keeps the same width on screen.
 *
 * Bars fade in from 35% to 95% opacity, left to right. A short row sets each
 * bar's opacity exactly as before; a long row uses one gradient across the
 * bar centres, where a bar's opacity differs from the old flat one by under 2%.
 */
export function Sparkbar({ values, color }: { values: number[]; color: string }) {
  if (values.length === 0) return null;
  const bars = thinMax(values, MAX_SPARK_BARS);
  const n = bars.length;
  const max = Math.max(...bars, 1);
  const W = Math.max(n * 10, 10);
  // With one bar a day, 3 of every 10 units were gap; merged days keep that gap's width on screen.
  const gap = (3 * n) / values.length;
  const bw = 10 - gap;
  const centre = (i: number) => i * 10 + gap / 3 + bw / 2;
  const bar = (v: number, i: number) => `M${r1(centre(i))} 24V${r1(24 - Math.max(1, (v / max) * 22))}`;
  const svg = {
    viewBox: `0 0 ${W} 24`,
    width: '100%',
    height: '24',
    preserveAspectRatio: 'none',
    className: 'mt-2 block',
  } as const;

  if (n <= FLAT_FADE_MAX_BARS) {
    const denom = Math.max(1, n - 1);
    return (
      <svg {...svg}>
        {bars.map((v, i) => (
          <path
            key={i}
            d={bar(v, i)}
            fill="none"
            stroke={color}
            strokeWidth={r1(bw)}
            strokeOpacity={+(0.35 + 0.6 * (i / denom)).toFixed(3)}
          />
        ))}
      </svg>
    );
  }

  const id = `sb-${color.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <svg {...svg}>
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={r1(centre(0))} x2={r1(centre(n - 1))} y1={0} y2={0}>
          <stop offset="0" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <path d={bars.map(bar).join('')} fill="none" stroke={`url(#${id})`} strokeWidth={r1(bw)} />
    </svg>
  );
}

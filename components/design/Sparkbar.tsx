import React from 'react';
import { MAX_SPARK_BARS, thinMax } from '@/lib/spark';

const r1 = (n: number) => +n.toFixed(1);

/**
 * A row of bars, one per day, drawn as a single path: a brief page used to
 * carry one <rect> per day per chart. Each bar is a vertical stroke 7 units
 * wide. Past MAX_SPARK_BARS days, neighbouring days share a bar showing the
 * highest of them, and the gap between bars keeps the same width on screen.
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
  const d = bars
    .map((v, i) => `M${r1(i * 10 + gap / 3 + bw / 2)} 24V${r1(24 - Math.max(1, (v / max) * 22))}`)
    .join('');
  // Bars used to fade in from 35% to 95% opacity, left to right.
  const id = `sb-${color.replace(/[^a-z0-9]/gi, '')}`;
  return (
    <svg
      viewBox={`0 0 ${W} 24`}
      width="100%"
      height="24"
      preserveAspectRatio="none"
      className="mt-2 block"
    >
      <defs>
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1={0} x2={Math.max(W - 10, 1)} y1={0} y2={0}>
          <stop offset="0" stopColor={color} stopOpacity={0.35} />
          <stop offset="1" stopColor={color} stopOpacity={0.95} />
        </linearGradient>
      </defs>
      <path d={d} fill="none" stroke={`url(#${id})`} strokeWidth={r1(bw)} />
    </svg>
  );
}

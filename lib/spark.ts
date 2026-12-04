/**
 * Trend charts on every brief page draw the whole history up to that day, so
 * the history is thinned to a fixed number of points. Bar charts draw every
 * day for up to a year, and clock lines up to 100 days; beyond that,
 * neighbouring days share a point that keeps the extremes, so spikes and dips
 * stay visible (a line over 100 days looks a little lighter than one dot per
 * day did, because flat runs are no longer thickened by overlapping dots).
 */

/** Longest run of bars a sparkbar draws: a year, so bar charts look as before until then. */
export const MAX_SPARK_BARS = 365;
/** Most buckets a sparkline thins to; each keeps its lowest and highest day, so at most twice this many points. */
export const MAX_SPARK_BUCKETS = 100;

/** [start, end) day ranges that split `length` days into at most `maxBuckets` runs. */
export function bucketRanges(length: number, maxBuckets: number): Array<[number, number]> {
  const n = Math.min(length, maxBuckets);
  return Array.from({ length: n }, (_, j) => [
    Math.floor((j * length) / n),
    Math.floor(((j + 1) * length) / n),
  ]);
}

/**
 * One value per bucket: the highest of the days it covers, except that the
 * last bar is always the latest day's own value. Short series come back unchanged.
 */
export function thinMax(values: number[], maxBars: number = MAX_SPARK_BARS): number[] {
  if (values.length <= maxBars) return values;
  const last = values[values.length - 1];
  if (maxBars < 2) return [last];
  const earlier = values.slice(0, -1);
  return [
    ...bucketRanges(earlier.length, maxBars - 1).map(([a, b]) => Math.max(...earlier.slice(a, b))),
    last,
  ];
}

export type SparkPoint = { i: number; v: number };

/**
 * Points for a line: the first and last day, and the lowest and highest day of
 * each bucket, in day order. Short series come back with every day.
 */
export function thinMinMax(values: number[], maxBuckets: number = MAX_SPARK_BUCKETS): SparkPoint[] {
  if (values.length <= maxBuckets) return values.map((v, i) => ({ i, v }));
  const keep = new Set<number>([0, values.length - 1]);
  for (const [a, b] of bucketRanges(values.length, maxBuckets)) {
    let lo = a;
    let hi = a;
    for (let k = a + 1; k < b; k++) {
      if (values[k] < values[lo]) lo = k;
      if (values[k] > values[hi]) hi = k;
    }
    keep.add(lo);
    keep.add(hi);
  }
  return [...keep].sort((x, y) => x - y).map((i) => ({ i, v: values[i] }));
}

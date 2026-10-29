/*
 * Pure helpers for the FCC concordance view (src/fcc-concordance.ts). No DOM, no imports, so the
 * unit tests (scripts/fcc-concordance-view.test.ts) run them directly under Node.
 */

/** Cell size per filing from its strong links (same docket + same group), square-root scale. */
export function densitySizes(links: [number[], number[], unknown[]][], min: number, max: number): { sizes: number[]; degree: number[]; maxDegree: number } {
  const degree = links.map(([d, g]) => d.length + g.length);
  const maxDegree = Math.max(1, ...degree);
  const span = Math.max(0, max - min);
  const sizes = degree.map((n) => min + (span * Math.sqrt(n)) / Math.sqrt(maxDegree));
  return { sizes, degree, maxDegree };
}

/** Loops sorted by their later endpoint, so the first revealCount(k) of them are the ones fully shown when k filings are. */
export function loopsByReveal<T extends [number, number, ...unknown[]]>(loops: T[]): T[] {
  return [...loops].sort((x, y) => x[1] - y[1] || x[0] - y[0]);
}

/** How many loops (sorted by loopsByReveal) have both ends among the first k filings. */
export function revealCount(sorted: [number, number, ...unknown[]][], k: number): number {
  let lo = 0, hi = sorted.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (sorted[mid][1] < k) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Index of the first filing of each year, plus n: the stops a reduced-motion "play" steps through. */
export function yearStops(dates: string[]): number[] {
  const stops: number[] = [];
  dates.forEach((d, i) => {
    if (i > 0 && d.slice(0, 4) !== dates[i - 1].slice(0, 4)) stops.push(i);
  });
  stops.push(dates.length);
  return stops;
}

/** Next stop after k (k itself excluded), or n. */
export function nextStop(stops: number[], k: number): number {
  return stops.find((s) => s > k) ?? stops[stops.length - 1];
}

/** Filings revealed after `elapsed` ms of a `duration` ms sweep starting with `from` revealed. */
export function sweepIndex(from: number, n: number, elapsed: number, duration: number): number {
  return Math.max(0, Math.min(n, Math.floor(from + (Math.max(0, elapsed) / duration) * n)));
}

/**
 * Scroll needed to put a cell (viewport top/bottom) inside the clear band between the top of the
 * scroll view and whatever covers its lower part (the sticky readout). 0 when already clear
 * (unless `centre`); otherwise centres the cell in the band.
 */
export function clearViewDelta(cellTop: number, cellBottom: number, viewTop: number, coverTop: number, margin = 12, centre = false): number {
  const top = viewTop + margin, bottom = coverTop - margin;
  if (!centre && cellTop >= top && cellBottom <= bottom) return 0;
  return (cellTop + cellBottom) / 2 - (top + bottom) / 2;
}

export type Associations = {
  docket: number[];
  group: number[];
  shared: { j: number; note: string }[];
  sameDay: number[];
};

/**
 * Every association of filing i, in four lists for the tap view: same docket chain, same group,
 * shared secondary docket / band / topic (loose links minus the bare "same day" part), and every other
 * filing on the same day (from the dates, so it includes same-day filings that are also docket or
 * group links). Docket and group lists are newest first.
 */
export function associations(
  dates: string[],
  links: [number[], number[], [number, number][]][],
  reasons: string[],
  i: number,
): Associations {
  const [dk, gr, lo] = links[i];
  const newest = (a: number, b: number) => dates[b].localeCompare(dates[a]) || b - a;
  const shared: { j: number; note: string }[] = [];
  for (const [j, r] of lo) {
    const note = (reasons[r] ?? "")
      .split(" · ")
      .filter((p) => p !== "same day")
      .join(" · ");
    if (note) shared.push({ j, note });
  }
  const sameDay: number[] = [];
  dates.forEach((d, j) => {
    if (j !== i && d === dates[i]) sameDay.push(j);
  });
  return { docket: [...dk].sort(newest), group: [...gr].sort(newest), shared, sameDay };
}

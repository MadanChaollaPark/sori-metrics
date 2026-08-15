/**
 * Canonical scoring — one implementation used by UI, transparency, and tests.
 * Formulas from soridata.com/transparency.html (fetched 2026-08-16).
 * Help-text off-by-ones on the original streaming/billboard pages are NOT copied.
 */

export const CIRCLE_FIRST = 200;
export const CIRCLE_SECOND = 150;
export const BILLBOARD_FIRST = 400;
export const BILLBOARD_SECOND = 300;

export const TRENDING_WEIGHTS = {
  circleDigital: 0.3,
  awards: 0.25,
  youtubeLikes: 0.2,
  billboard: 0.15,
  sales: 0.1,
} as const;

export const STAR_CAPS = {
  sales: 500_000,
  streaming: 700,
  awards: 5,
  views: 250_000_000,
  yearlyAwards: 7,
} as const;

export const TTS_SALES_UNITS = 100_000;

/** Circle Digital weekly: rank 1–100 → points. Rank outside 1–100 is 0. */
export function circleDigitalPoints(rank: number): number {
  if (!Number.isInteger(rank) || rank < 1 || rank > 100) return 0;
  if (rank === 1) return CIRCLE_FIRST;
  if (rank === 2) return CIRCLE_SECOND;
  // 100 − rank for 3rd…99th (97…1). Floor at 1 so 100th is 1 (“97 to 1”).
  return Math.max(1, 100 - rank);
}

/** Billboard Global 200: rank 1–200 → points. */
export function billboardPoints(rank: number): number {
  if (!Number.isInteger(rank) || rank < 1 || rank > 200) return 0;
  if (rank === 1) return BILLBOARD_FIRST;
  if (rank === 2) return BILLBOARD_SECOND;
  return Math.max(1, 200 - rank);
}

/** Collab song: the collab entity gets 100%; each credited artist gets 50%. */
export function collabShare(points: number, isCollabEntity: boolean): number {
  return isCollabEntity ? points : points * 0.5;
}

export function sumCircleArtistWeek(
  ranks: number[],
  opts?: { collabEntity?: boolean; creditedAsMemberOfCollab?: boolean },
): number {
  const raw = ranks.reduce((s, r) => s + circleDigitalPoints(r), 0);
  if (opts?.creditedAsMemberOfCollab) return collabShare(raw, false);
  return raw;
}

/** Leader of a metric gets full weight; others get (value / max) * weight. */
export function percentileWeight(
  value: number,
  maxInField: number,
  weight: number,
): number {
  if (maxInField <= 0) return 0;
  return (value / maxInField) * weight;
}

export type TrendingInputs = {
  circleDigital: number;
  awards: number;
  youtubeLikes: number;
  billboard: number;
  sales: number;
};

export function trendingScore(
  artist: TrendingInputs,
  fieldMax: TrendingInputs,
): number {
  return (
    percentileWeight(artist.circleDigital, fieldMax.circleDigital, TRENDING_WEIGHTS.circleDigital) +
    percentileWeight(artist.awards, fieldMax.awards, TRENDING_WEIGHTS.awards) +
    percentileWeight(artist.youtubeLikes, fieldMax.youtubeLikes, TRENDING_WEIGHTS.youtubeLikes) +
    percentileWeight(artist.billboard, fieldMax.billboard, TRENDING_WEIGHTS.billboard) +
    percentileWeight(artist.sales, fieldMax.sales, TRENDING_WEIGHTS.sales)
  );
}

export type SuccessEvent =
  | { kind: "award" | "pak" | "circle1"; date: string }
  | { kind: "sales"; date: string; units: number };

export function daysBetween(from: string, to: string): number {
  const a = Date.parse(from);
  const b = Date.parse(to);
  if (Number.isNaN(a) || Number.isNaN(b) || b < a) return -1;
  return Math.round((b - a) / 86_400_000);
}

/** First of: music-show award, PAK, 100k units, Circle weekly #1. */
export function timeToSuccessDays(
  debut: string,
  events: SuccessEvent[],
): number | null {
  const dates = events
    .filter((e) => e.kind !== "sales" || e.units >= TTS_SALES_UNITS)
    .map((e) => e.date)
    .sort();
  if (dates.length === 0) return null;
  const days = daysBetween(debut, dates[0]);
  return days < 0 ? null : days;
}

export type MainstreamInput = {
  circleScore: number;
  sales: number;
  views: number;
  parentLevel?: 1 | 2 | 3;
};

export function baseMainstreamLevel(circleScore: number): 1 | 2 | 3 {
  if (circleScore >= 7000) return 1;
  if (circleScore >= 1000) return 2;
  return 3;
}

export function mainstreamLevel(input: MainstreamInput): 1 | 2 | 3 {
  let level = baseMainstreamLevel(input.circleScore);
  if (level === 2 && input.sales > 150_000) level = 1;
  if (level === 3 && input.sales > 15_000) level = 2;
  if (level === 2 && input.views > 200_000_000) level = 1;
  if (level === 3 && input.views > 100_000_000) level = 2;
  if (input.parentLevel && input.parentLevel < level) level = input.parentLevel;
  return level;
}

export type StarMeters = {
  sales: number;
  streaming: number;
  awards: number;
  views: number;
  yearlyAwards: number;
};

export function starComponent(value: number, cap: number): number {
  if (value <= 0 || cap <= 0) return 0;
  return Math.min(1, value / cap);
}

export function successStars(m: StarMeters): number {
  return (
    starComponent(m.sales, STAR_CAPS.sales) +
    starComponent(m.streaming, STAR_CAPS.streaming) +
    starComponent(m.awards, STAR_CAPS.awards) +
    starComponent(m.views, STAR_CAPS.views) +
    starComponent(m.yearlyAwards, STAR_CAPS.yearlyAwards)
  );
}

export function filledStarGlyphs(stars: number): {
  full: number;
  half: boolean;
  empty: number;
} {
  const clamped = Math.max(0, Math.min(5, stars));
  const full = Math.floor(clamped);
  const frac = clamped - full;
  const half = frac >= 0.25 && frac < 0.75 && full < 5;
  const extraFull = frac >= 0.75 && full < 5 ? 1 : 0;
  const totalFull = full + extraFull;
  const empty = 5 - totalFull - (half ? 1 : 0);
  return { full: totalFull, half, empty };
}

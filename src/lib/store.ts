import {
  ARTISTS,
  AWARDS,
  BILLBOARD_WEEKS,
  CIRCLE_WEEKS,
  MELON,
  MEMBERS,
  NEWS,
  PAKS,
  SALES,
  SHOWS,
  VIDEOS,
  VISITS,
  YEARLY_AWARDS,
} from "./seed";
import {
  billboardPoints,
  circleDigitalPoints,
  mainstreamLevel,
  starComponent,
  successStars,
  timeToSuccessDays,
  trendingScore,
  type StarMeters,
  type SuccessEvent,
  type TrendingInputs,
} from "./scoring";
import type { Artist, Video } from "./types";

export function getArtist(slugOrId: string | number): Artist | undefined {
  if (typeof slugOrId === "number") return ARTISTS.find((a) => a.id === slugOrId);
  return ARTISTS.find((a) => a.slug === slugOrId);
}

export function getVideo(id: number): Video | undefined {
  return VIDEOS.find((v) => v.id === id);
}

export function videosForArtist(artistId: number, includeFamily = false): Video[] {
  const ids = new Set<number>([artistId]);
  if (includeFamily) {
    const a = getArtist(artistId);
    if (a) {
      ARTISTS.filter((x) => x.parentSlug === a.slug || a.relatedSlugs.includes(x.slug)).forEach(
        (x) => ids.add(x.id),
      );
    }
  }
  return VIDEOS.filter((v) => ids.has(v.artistId));
}

export function totalViews(artistId: number, opts?: { mainOnly?: boolean }): number {
  return videosForArtist(artistId)
    .filter((v) => (opts?.mainOnly ? v.type === "main" : true))
    .reduce((s, v) => s + v.views, 0);
}

export function totalLikes(artistId: number): number {
  return videosForArtist(artistId).reduce((s, v) => s + v.likes, 0);
}

export function recentLikes(artistId: number): number {
  return videosForArtist(artistId)
    .filter((v) => v.type === "main")
    .reduce((s, v) => s + v.recentLikesPerDay, 0);
}

export function physicalSales(artistId: number): number {
  return SALES.filter((s) => s.artistId === artistId).reduce((s, r) => s + r.units, 0);
}

export function brandSales(artistId: number): number {
  const a = getArtist(artistId);
  if (!a) return 0;
  const family = ARTISTS.filter((x) => x.id === artistId || x.parentSlug === a.slug);
  return family.reduce((s, x) => s + physicalSales(x.id), 0);
}

export function circleScore(artistId: number): number {
  return CIRCLE_WEEKS.filter((r) => r.artistId === artistId).reduce(
    (s, r) => s + circleDigitalPoints(r.rank),
    0,
  );
}

export function billboardScore(artistId: number): number {
  return BILLBOARD_WEEKS.filter((r) => r.artistId === artistId).reduce(
    (s, r) => s + billboardPoints(r.rank),
    0,
  );
}

export function awardCount(artistId: number): number {
  return AWARDS.filter((a) => a.artistId === artistId).length;
}

export function yearlyAwardCount(artistId: number): number {
  return YEARLY_AWARDS.filter((a) => a.artistId === artistId).length;
}

export function pakCount(artistId: number): number {
  return PAKS.filter((p) => p.artistId === artistId).length;
}

export function artistMeters(artistId: number): StarMeters {
  return {
    sales: physicalSales(artistId),
    streaming: circleScore(artistId),
    awards: awardCount(artistId),
    views: totalViews(artistId),
    yearlyAwards: yearlyAwardCount(artistId),
  };
}

export function artistStars(artistId: number): number {
  return successStars(artistMeters(artistId));
}

export function artistStarBreakdown(artistId: number) {
  const m = artistMeters(artistId);
  return {
    sales: starComponent(m.sales, 500_000),
    streaming: starComponent(m.streaming, 700),
    awards: starComponent(m.awards, 5),
    views: starComponent(m.views, 250_000_000),
    yearlyAwards: starComponent(m.yearlyAwards, 7),
    total: successStars(m),
  };
}

export function artistMainstream(artistId: number) {
  const a = getArtist(artistId);
  const parent = a?.parentSlug ? getArtist(a.parentSlug) : undefined;
  const parentLevel = parent
    ? mainstreamLevel({
        circleScore: circleScore(parent.id),
        sales: physicalSales(parent.id),
        views: totalViews(parent.id),
      })
    : undefined;
  return mainstreamLevel({
    circleScore: circleScore(artistId),
    sales: physicalSales(artistId),
    views: totalViews(artistId),
    parentLevel,
  });
}

export function artistTimeToSuccess(artistId: number): number | null {
  const a = getArtist(artistId);
  if (!a) return null;
  const events: SuccessEvent[] = [
    ...AWARDS.filter((x) => x.artistId === artistId).map((x) => ({
      kind: "award" as const,
      date: x.date,
    })),
    ...PAKS.filter((x) => x.artistId === artistId).map((x) => ({
      kind: "pak" as const,
      date: `${x.year}-12-31`,
    })),
    ...SALES.filter((x) => x.artistId === artistId).map((x) => ({
      kind: "sales" as const,
      date: `${x.month}-28`,
      units: x.units,
    })),
    ...CIRCLE_WEEKS.filter((x) => x.artistId === artistId && x.rank === 1).map((x) => ({
      kind: "circle1" as const,
      date: weekToDate(x.week),
    })),
  ];
  return timeToSuccessDays(a.debut, events);
}

function weekToDate(week: string): string {
  const [y, w] = week.split("-W");
  return `${y}-01-01`;
}

export function latestVideos(n = 8): Video[] {
  return [...VIDEOS]
    .filter((v) => v.live && v.kind === "mv")
    .sort((a, b) => b.published.localeCompare(a.published) || b.id - a.id)
    .slice(0, n);
}

export function mostLikedDay(n = 6): Video[] {
  return [...VIDEOS]
    .filter((v) => v.live && v.kind === "mv")
    .sort((a, b) => b.recentLikesPerDay - a.recentLikesPerDay)
    .slice(0, n);
}

export function latestAwards(n = 8) {
  return [...AWARDS]
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, n)
    .map((aw) => ({
      ...aw,
      artist: getArtist(aw.artistId),
      video: getVideo(aw.videoId),
      show: SHOWS.find((s) => s.id === aw.show),
    }));
}

export function circleArtistRanking(week?: string) {
  const rows = week ? CIRCLE_WEEKS.filter((r) => r.week === week) : CIRCLE_WEEKS;
  const by = new Map<number, number>();
  for (const r of rows) {
    by.set(r.artistId, (by.get(r.artistId) ?? 0) + circleDigitalPoints(r.rank));
  }
  return [...by.entries()]
    .map(([id, score]) => ({ artist: getArtist(id)!, score }))
    .filter((x) => x.artist)
    .sort((a, b) => b.score - a.score);
}

export function latestCircleWeek(): string {
  return CIRCLE_WEEKS.map((r) => r.week).sort().at(-1) ?? "2026-W33";
}

export function melonLatest() {
  const date = MELON.map((m) => m.date).sort().at(-1);
  return MELON.filter((m) => m.date === date)
    .sort((a, b) => a.rank - b.rank)
    .map((m) => ({ ...m, artist: getArtist(m.artistId), video: m.videoId ? getVideo(m.videoId) : undefined }));
}

export function salesByMonth(month?: string) {
  const m = month ?? SALES.map((s) => s.month).sort().at(-1);
  return SALES.filter((s) => s.month === m)
    .sort((a, b) => b.units - a.units)
    .map((s) => ({ ...s, artist: getArtist(s.artistId) }));
}

export function artistSalesRanking() {
  const by = new Map<number, number>();
  for (const s of SALES) by.set(s.artistId, (by.get(s.artistId) ?? 0) + s.units);
  return [...by.entries()]
    .map(([id, units]) => ({ artist: getArtist(id)!, units }))
    .sort((a, b) => b.units - a.units);
}

export function mostVisited() {
  const max = Math.max(...VISITS.map((v) => v.score), 1);
  return VISITS.map((v) => ({
    artist: getArtist(v.artistId)!,
    score: v.score,
    pct: Math.round((v.score / max) * 100),
  })).sort((a, b) => b.score - a.score);
}

export function newsFeed() {
  return [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
}

export type ArtistListQuery = {
  q?: string;
  kind?: "group" | "solo" | "all";
  gender?: "female" | "male" | "coed" | "all";
  hideCollabs?: boolean;
  hideOneMv?: boolean;
  includeSubunits?: boolean;
  sort?: "stars" | "views" | "sales" | "streaming" | "awards" | "debut" | "name";
  page?: number;
  pageSize?: number;
};

export function listArtists(query: ArtistListQuery = {}) {
  const pageSize = query.pageSize ?? 20;
  const page = query.page ?? 1;
  let rows = ARTISTS.filter((a) => {
    if (query.hideCollabs && a.kind === "collab") return false;
    if (!query.includeSubunits && a.parentSlug) return false;
    if (query.kind && query.kind !== "all" && a.kind !== query.kind) return false;
    if (query.gender && query.gender !== "all" && a.gender !== query.gender) return false;
    if (query.hideOneMv && videosForArtist(a.id).length <= 1) return false;
    if (query.q) {
      const n = query.q.toLowerCase();
      const hit =
        a.name.toLowerCase().includes(n) ||
        a.nameKo.includes(query.q) ||
        a.aliases.some((x) => x.toLowerCase().includes(n));
      if (!hit) return false;
    }
    return true;
  });
  const sort = query.sort ?? "stars";
  rows = [...rows].sort((a, b) => {
    if (sort === "name") return a.name.localeCompare(b.name);
    if (sort === "debut") return a.debut.localeCompare(b.debut);
    if (sort === "views") return totalViews(b.id) - totalViews(a.id);
    if (sort === "sales") return physicalSales(b.id) - physicalSales(a.id);
    if (sort === "streaming") return circleScore(b.id) - circleScore(a.id);
    if (sort === "awards") return awardCount(b.id) - awardCount(a.id);
    return artistStars(b.id) - artistStars(a.id);
  });
  const total = rows.length;
  const slice = rows.slice((page - 1) * pageSize, page * pageSize);
  return {
    total,
    page,
    pageSize,
    artists: slice.map((a) => artistCard(a)),
  };
}

export function artistCard(a: Artist) {
  return {
    ...a,
    views: totalViews(a.id),
    likes: totalLikes(a.id),
    sales: physicalSales(a.id),
    streaming: circleScore(a.id),
    awards: awardCount(a.id),
    yearly: yearlyAwardCount(a.id),
    stars: artistStars(a.id),
    breakdown: artistStarBreakdown(a.id),
    mainstream: artistMainstream(a.id),
    tts: artistTimeToSuccess(a.id),
    paks: pakCount(a.id),
    mvCount: videosForArtist(a.id).length,
  };
}

export function artistDetail(slug: string) {
  const a = getArtist(slug);
  if (!a) return null;
  const card = artistCard(a);
  const videos = videosForArtist(a.id);
  const members = MEMBERS.filter((m) => m.groupSlug === a.slug).map((m) => ({
    ...m,
    artist: getArtist(m.artistId),
  }));
  const awardRows = AWARDS.filter((x) => x.artistId === a.id);
  const saleRows = SALES.filter((x) => x.artistId === a.id);
  return {
    ...card,
    videos,
    members,
    awardRows,
    saleRows,
    related: a.relatedSlugs.map(getArtist).filter(Boolean),
  };
}

export type MvQuery = {
  q?: string;
  type?: Array<"main" | "duplicate" | "alternate">;
  live?: boolean;
  sort?: "latest" | "likes-day" | "views" | "likes";
  tag?: string;
  limit?: number;
};

export function listVideos(query: MvQuery = {}) {
  const types = query.type?.length ? query.type : ["main", "alternate"];
  let rows = VIDEOS.filter((v) => {
    if (v.kind !== "mv") return false;
    if (!types.includes(v.type)) return false;
    if (query.live === true && !v.live) return false;
    if (query.live === false && v.live) return false;
    if (query.tag && !v.tags.includes(query.tag)) return false;
    if (query.q) {
      const n = query.q.toLowerCase();
      const artist = getArtist(v.artistId);
      if (!v.title.toLowerCase().includes(n) && !artist?.name.toLowerCase().includes(n)) return false;
    }
    return true;
  });
  const sort = query.sort ?? "latest";
  rows = [...rows].sort((a, b) => {
    if (sort === "likes-day") return b.recentLikesPerDay - a.recentLikesPerDay;
    if (sort === "views") return b.views - a.views;
    if (sort === "likes") return b.likes - a.likes;
    return b.published.localeCompare(a.published);
  });
  const limit = query.limit ?? 100;
  return rows.slice(0, limit).map((v) => ({ ...v, artist: getArtist(v.artistId) }));
}

export function videoDetail(id: number) {
  const v = getVideo(id);
  if (!v) return null;
  const children = VIDEOS.filter((x) => x.parentId === v.id);
  return {
    ...v,
    artist: getArtist(v.artistId),
    children,
    awards: AWARDS.filter((a) => a.videoId === v.id),
    chartWeeks: CIRCLE_WEEKS.filter((c) => c.videoId === v.id),
    streamingScore: CIRCLE_WEEKS.filter((c) => c.videoId === v.id).reduce(
      (s, r) => s + circleDigitalPoints(r.rank),
      0,
    ),
    hasPak: PAKS.some((p) => p.videoId === v.id),
  };
}

export function searchAll(q: string, kinds: { mv?: boolean; audio?: boolean; artist?: boolean } = {}) {
  const needle = q.trim().toLowerCase();
  if (!needle) return { artists: [], videos: [] };
  const wantA = kinds.artist !== false;
  const wantMv = kinds.mv !== false;
  const wantAv = kinds.audio === true;
  const artists = wantA
    ? ARTISTS.filter(
        (a) =>
          a.name.toLowerCase().includes(needle) ||
          a.nameKo.includes(q) ||
          a.aliases.some((x) => x.toLowerCase().includes(needle)),
      )
    : [];
  const videos = VIDEOS.filter((v) => {
    if (v.kind === "mv" && !wantMv) return false;
    if (v.kind === "audio" && !wantAv) return false;
    const artist = getArtist(v.artistId);
    return (
      v.title.toLowerCase().includes(needle) ||
      v.youtubeId.toLowerCase() === needle ||
      String(v.id) === needle ||
      (artist?.name.toLowerCase().includes(needle) ?? false)
    );
  }).map((v) => ({ ...v, artist: getArtist(v.artistId) }));
  return { artists, videos };
}

export function trendingBoard() {
  const artists = ARTISTS.filter((a) => !a.parentSlug);
  const inputs = artists.map((a) => ({
    artist: a,
    values: {
      circleDigital: circleScore(a.id),
      awards: AWARDS.filter((x) => x.artistId === a.id && x.date >= "2026-08-10").length,
      youtubeLikes: recentLikes(a.id),
      billboard: billboardScore(a.id),
      sales: SALES.filter((s) => s.month === "2026-07" && s.artistId === a.id).reduce(
        (n, r) => n + r.units,
        0,
      ),
    } satisfies TrendingInputs,
  }));
  const fieldMax: TrendingInputs = {
    circleDigital: Math.max(...inputs.map((i) => i.values.circleDigital), 0),
    awards: Math.max(...inputs.map((i) => i.values.awards), 0),
    youtubeLikes: Math.max(...inputs.map((i) => i.values.youtubeLikes), 0),
    billboard: Math.max(...inputs.map((i) => i.values.billboard), 0),
    sales: Math.max(...inputs.map((i) => i.values.sales), 0),
  };
  return inputs
    .map((i) => ({
      artist: i.artist,
      values: i.values,
      fieldMax,
      score: trendingScore(i.values, fieldMax),
    }))
    .sort((a, b) => b.score - a.score);
}

export function databaseCounts() {
  return {
    artists: ARTISTS.length,
    videos: VIDEOS.filter((v) => v.kind === "mv").length,
    audio: VIDEOS.filter((v) => v.kind === "audio").length,
    awards: AWARDS.length,
    circleWeeks: new Set(CIRCLE_WEEKS.map((c) => c.week)).size,
    salesMonths: new Set(SALES.map((s) => s.month)).size,
  };
}

export function publicDump() {
  return { artists: ARTISTS, videos: VIDEOS, awards: AWARDS, yearlyAwards: YEARLY_AWARDS, circle: CIRCLE_WEEKS, billboard: BILLBOARD_WEEKS, sales: SALES, paks: PAKS };
}

export function awardsGrid(year = 2026) {
  const weeks = [...new Set(AWARDS.filter((a) => a.year === year).map((a) => a.week))].sort(
    (a, b) => b - a,
  );
  return weeks.map((week) => ({
    week,
    cells: SHOWS.map((show) => {
      const hit = AWARDS.find((a) => a.year === year && a.week === week && a.show === show.id);
      return {
        show,
        award: hit
          ? { ...hit, artist: getArtist(hit.artistId), video: getVideo(hit.videoId) }
          : null,
      };
    }),
  }));
}

export function awardArtistRank() {
  const by = new Map<number, number>();
  for (const a of AWARDS) by.set(a.artistId, (by.get(a.artistId) ?? 0) + 1);
  return [...by.entries()]
    .map(([id, n]) => ({ artist: getArtist(id)!, n }))
    .sort((a, b) => b.n - a.n);
}

export function yearlyRank() {
  const by = new Map<number, number>();
  for (const a of YEARLY_AWARDS) by.set(a.artistId, (by.get(a.artistId) ?? 0) + 1);
  return [...by.entries()]
    .map(([id, n]) => ({ artist: getArtist(id)!, n }))
    .sort((a, b) => b.n - a.n);
}

export function pakBoard() {
  const by = new Map<number, typeof PAKS>();
  for (const p of PAKS) {
    const list = by.get(p.artistId) ?? [];
    list.push(p);
    by.set(p.artistId, list);
  }
  return [...by.entries()]
    .map(([id, list]) => ({
      artist: getArtist(id)!,
      n: list.length,
      songs: list.map((p) => ({ ...p, video: getVideo(p.videoId) })),
    }))
    .sort((a, b) => b.n - a.n);
}

export function billboardRank() {
  const by = new Map<number, number>();
  for (const r of BILLBOARD_WEEKS) {
    by.set(r.artistId, (by.get(r.artistId) ?? 0) + billboardPoints(r.rank));
  }
  return [...by.entries()]
    .map(([id, score]) => ({ artist: getArtist(id)!, score }))
    .sort((a, b) => b.score - a.score);
}

export function statistics() {
  const byViews = [...ARTISTS]
    .map((a) => ({ artist: a, views: totalViews(a.id) }))
    .sort((a, b) => b.views - a.views);
  return {
    topViews: byViews.slice(0, 10),
    topStreaming: circleArtistRanking().slice(0, 10),
    topAwards: awardArtistRank().slice(0, 10),
    topSales: artistSalesRanking().slice(0, 10),
    debutsByYear: Object.entries(
      ARTISTS.reduce<Record<string, number>>((acc, a) => {
        const y = a.debut.slice(0, 4);
        acc[y] = (acc[y] ?? 0) + 1;
        return acc;
      }, {}),
    ).sort(([a], [b]) => a.localeCompare(b)),
  };
}

export function timeline() {
  const items = [
    ...VIDEOS.map((v) => ({
      date: v.release,
      kind: "release" as const,
      title: v.title,
      href: `/mvs/${v.id}`,
      artist: getArtist(v.artistId)?.name,
    })),
    ...AWARDS.map((a) => ({
      date: a.date,
      kind: "award" as const,
      title: `${SHOWS.find((s) => s.id === a.show)?.name} — ${getVideo(a.videoId)?.title}`,
      href: "/awards",
      artist: getArtist(a.artistId)?.name,
    })),
  ].sort((a, b) => b.date.localeCompare(a.date));
  return items;
}

export function compareArtists(slug1: string, slug2: string) {
  const a = getArtist(slug1);
  const b = getArtist(slug2);
  if (!a || !b) return null;
  return { left: artistCard(a), right: artistCard(b) };
}

export { SHOWS, ARTISTS, VIDEOS };

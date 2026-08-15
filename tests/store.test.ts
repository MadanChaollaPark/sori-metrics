import { describe, expect, it } from "vitest";
import { circleDigitalPoints } from "../src/lib/scoring";
import {
  artistDetail,
  artistTimeToSuccess,
  circleScore,
  databaseCounts,
  listArtists,
  listVideos,
  searchAll,
  trendingBoard,
  videoDetail,
} from "../src/lib/store";

describe("shipped store — artist entity", () => {
  it("exposes the captured Stray Kids fields", () => {
    const a = artistDetail("stray-kids");
    expect(a).toBeTruthy();
    expect(a!.id).toBe(288);
    expect(a!.name).toBe("Stray Kids");
    expect(a!.nameKo).toBe("스트레이 키즈");
    expect(a!.debut).toBe("2018-03-26");
    expect(a!.fanclub).toBe("STAY");
    expect(a!.company).toContain("JYP");
    expect(a!.videos.some((v) => v.id === 87719)).toBe(true);
    expect(a!.members.some((m) => m.artist?.name === "Bang Chan")).toBe(true);
    expect(artistTimeToSuccess(288)).toBe(374);
    expect(a!.tts).toBe(374);
    expect(a!.breakdown.total).toBe(a!.stars);
    expect(a!.mainstream).toBeGreaterThanOrEqual(1);
  });
});

describe("shipped store — MV entity", () => {
  it("returns This & That with children and score from circleDigitalPoints", () => {
    const v = videoDetail(87719);
    expect(v).toBeTruthy();
    expect(v!.title).toBe("This & That");
    expect(v!.type).toBe("main");
    expect(v!.artist?.slug).toBe("stray-kids");
    expect(v!.children.some((c) => c.id === 87823)).toBe(true);
    expect(v!.streamingScore).toBe(circleDigitalPoints(8));
  });
});

describe("shipped store — lists", () => {
  it("renders MV rows without a second JS click", () => {
    const rows = listVideos({ sort: "latest" });
    expect(rows.length).toBeGreaterThan(0);
    expect(rows[0].artist).toBeTruthy();
  });

  it("filters and paginates artists", () => {
    const female = listArtists({ gender: "female", pageSize: 50 });
    expect(female.artists.every((a) => a.gender === "female")).toBe(true);
    const page = listArtists({ page: 1, pageSize: 5 });
    expect(page.artists.length).toBeLessThanOrEqual(5);
    expect(page.total).toBeGreaterThan(page.artists.length);
  });
});

describe("shipped store — search and trending", () => {
  it("finds artists and YouTube ids", () => {
    expect(searchAll("stray").artists.some((a) => a.slug === "stray-kids")).toBe(true);
    expect(searchAll("BZ4UzthYTss").videos.some((v) => v.id === 87719)).toBe(true);
  });

  it("builds a trending board from the real scoring function", () => {
    const board = trendingBoard();
    expect(board.length).toBeGreaterThan(3);
    const scores = board.map((b) => b.score);
    expect(scores).toEqual([...scores].sort((a, b) => b - a));
    expect(board[0].fieldMax).toBeTruthy();
  });

  it("reports catalog counts", () => {
    const c = databaseCounts();
    expect(c.artists).toBeGreaterThan(10);
    expect(c.videos).toBeGreaterThan(10);
    expect(c.awards).toBeGreaterThan(0);
  });

  it("sums Circle score via the shipped points function", () => {
    expect(circleScore(7331)).toBeGreaterThan(circleDigitalPoints(1));
  });
});

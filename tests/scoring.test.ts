import { describe, expect, it } from "vitest";
import {
  billboardPoints,
  circleDigitalPoints,
  collabShare,
  filledStarGlyphs,
  mainstreamLevel,
  starComponent,
  successStars,
  sumCircleArtistWeek,
  timeToSuccessDays,
  trendingScore,
  TRENDING_WEIGHTS,
} from "../src/lib/scoring";

describe("circleDigitalPoints (transparency #ccd)", () => {
  it("maps 1 / 2 / 3 / 100 and rejects out of range", () => {
    expect(circleDigitalPoints(1)).toBe(200);
    expect(circleDigitalPoints(2)).toBe(150);
    expect(circleDigitalPoints(3)).toBe(97);
    expect(circleDigitalPoints(100)).toBe(1);
    expect(circleDigitalPoints(0)).toBe(0);
    expect(circleDigitalPoints(101)).toBe(0);
    expect(circleDigitalPoints(3.5)).toBe(0);
  });
});

describe("billboardPoints", () => {
  it("maps 1 / 2 / 3 / 200", () => {
    expect(billboardPoints(1)).toBe(400);
    expect(billboardPoints(2)).toBe(300);
    expect(billboardPoints(3)).toBe(197);
    expect(billboardPoints(200)).toBe(1);
    expect(billboardPoints(201)).toBe(0);
  });
});

describe("collabs", () => {
  it("gives the entity 100% and members 50%", () => {
    expect(collabShare(200, true)).toBe(200);
    expect(collabShare(200, false)).toBe(100);
    expect(sumCircleArtistWeek([1, 3], { creditedAsMemberOfCollab: true })).toBe((200 + 97) / 2);
  });
});

describe("trendingScore", () => {
  it("gives 1.0 to the leader of every field", () => {
    const max = { circleDigital: 10, awards: 4, youtubeLikes: 100, billboard: 20, sales: 50 };
    expect(trendingScore(max, max)).toBeCloseTo(1);
    expect(TRENDING_WEIGHTS.circleDigital).toBe(0.3);
    expect(TRENDING_WEIGHTS.awards).toBe(0.25);
    expect(TRENDING_WEIGHTS.youtubeLikes).toBe(0.2);
    expect(TRENDING_WEIGHTS.billboard).toBe(0.15);
    expect(TRENDING_WEIGHTS.sales).toBe(0.1);
  });

  it("scales a half-leader on digital only to 15%", () => {
    const max = { circleDigital: 10, awards: 4, youtubeLikes: 100, billboard: 20, sales: 50 };
    const half = { circleDigital: 5, awards: 0, youtubeLikes: 0, billboard: 0, sales: 0 };
    expect(trendingScore(half, max)).toBeCloseTo(0.15);
  });
});

describe("timeToSuccessDays", () => {
  it("uses the first qualifying event (Stray Kids: debut to first award = 374)", () => {
    expect(
      timeToSuccessDays("2018-03-26", [
        { kind: "sales", date: "2018-03-28", units: 55_911 },
        { kind: "award", date: "2019-04-04" },
      ]),
    ).toBe(374);
  });
});

describe("mainstreamLevel", () => {
  it("applies score bands then sales/views/parent upgrades", () => {
    expect(mainstreamLevel({ circleScore: 8000, sales: 0, views: 0 })).toBe(1);
    expect(mainstreamLevel({ circleScore: 1000, sales: 0, views: 0 })).toBe(2);
    expect(mainstreamLevel({ circleScore: 10, sales: 0, views: 0 })).toBe(3);
    expect(mainstreamLevel({ circleScore: 1000, sales: 200_000, views: 0 })).toBe(1);
    expect(mainstreamLevel({ circleScore: 10, sales: 20_000, views: 0 })).toBe(2);
    expect(mainstreamLevel({ circleScore: 10, sales: 0, views: 250_000_000 })).toBe(2);
    expect(mainstreamLevel({ circleScore: 1000, sales: 0, views: 250_000_000 })).toBe(1);
    expect(mainstreamLevel({ circleScore: 10, sales: 0, views: 0, parentLevel: 1 })).toBe(1);
  });
});

describe("successStars", () => {
  it("adds five 0–1 meters (transparency example: 250k sales + 350 stream = 1 star)", () => {
    expect(
      successStars({
        sales: 250_000,
        streaming: 350,
        awards: 0,
        views: 0,
        yearlyAwards: 0,
      }),
    ).toBeCloseTo(1);
    expect(starComponent(500_000, 500_000)).toBe(1);
    expect(filledStarGlyphs(4).full).toBe(4);
  });
});

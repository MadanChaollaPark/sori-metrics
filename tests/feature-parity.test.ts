import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { FEATURES, LOCALES, RETIRED_NOT_REMADE } from "../src/lib/features";

const root = path.resolve(__dirname, "..");

describe("feature catalog vs shipped pages", () => {
  it("lists the original public surface", () => {
    const ids = FEATURES.map((f) => f.id);
    for (const need of [
      "home",
      "artists",
      "artist",
      "mvs",
      "mv",
      "awards",
      "yearly-awards",
      "streaming",
      "sales",
      "billboard",
      "paks",
      "trending",
      "statistics",
      "news",
      "account",
      "contact",
      "changelog",
      "transparency",
      "download",
      "database",
      "non-organic",
    ]) {
      expect(ids).toContain(need);
    }
    expect(LOCALES).toEqual(["en", "pt", "ko", "jp"]);
    expect(RETIRED_NOT_REMADE.some((x) => x.includes("non-organic"))).toBe(true);
  });

  it("has a page.tsx on disk for every remake route", () => {
    const missing = FEATURES.filter((f) => !existsSync(path.join(root, f.pageFile)));
    expect(missing).toEqual([]);
  });

  it("does not re-implement Circle/Billboard scores inside page files", () => {
    const offenders: string[] = [];
    for (const f of FEATURES) {
      const src = readFileSync(path.join(root, f.pageFile), "utf8");
      if (src.includes("rank === 1 ? 200") || src.includes("100 - position")) {
        offenders.push(f.pageFile);
      }
    }
    expect(offenders).toEqual([]);
  });

  it("streaming and billboard pages import the shipped scoring functions", () => {
    const streaming = readFileSync(path.join(root, "src/app/streaming/page.tsx"), "utf8");
    const billboard = readFileSync(path.join(root, "src/app/billboard/page.tsx"), "utf8");
    const artist = readFileSync(path.join(root, "src/app/artists/[slug]/page.tsx"), "utf8");
    const trending = readFileSync(path.join(root, "src/app/trending/page.tsx"), "utf8");
    expect(streaming).toContain("circleDigitalPoints");
    expect(billboard).toContain("billboardPoints");
    expect(artist).toContain("artistDetail");
    expect(trending).toContain("trendingBoard");
  });
});

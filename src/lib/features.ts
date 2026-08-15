/**
 * Original soridata.com public surface → remake routes.
 * Feature-parity tests assert every entry has a shipped page.
 */

export type Feature = {
  id: string;
  original: string;
  route: string;
  pageFile: string;
  kind: "page" | "retired-note";
};

export const FEATURES: Feature[] = [
  { id: "home", original: "/", route: "/", pageFile: "src/app/page.tsx", kind: "page" },
  { id: "artists", original: "/en/artists/index.html", route: "/artists", pageFile: "src/app/artists/page.tsx", kind: "page" },
  { id: "artist", original: "/artists/<slug>.html", route: "/artists/[slug]", pageFile: "src/app/artists/[slug]/page.tsx", kind: "page" },
  { id: "popular", original: "/en/most_popular_kpop_groups.html", route: "/popular", pageFile: "src/app/popular/page.tsx", kind: "page" },
  { id: "birthdays", original: "/en/birthdays.html", route: "/birthdays", pageFile: "src/app/birthdays/page.tsx", kind: "page" },
  { id: "compare", original: "/en/compare.html", route: "/compare", pageFile: "src/app/compare/page.tsx", kind: "page" },
  { id: "killing-voices", original: "/en/killing_voice.html", route: "/killing-voices", pageFile: "src/app/killing-voices/page.tsx", kind: "page" },
  { id: "disbanded", original: "/en/disbanded_artists.html", route: "/disbanded", pageFile: "src/app/disbanded/page.tsx", kind: "page" },
  { id: "deceased", original: "/en/artists-deceased.html", route: "/deceased", pageFile: "src/app/deceased/page.tsx", kind: "page" },
  { id: "mvs", original: "/mvs.html", route: "/mvs", pageFile: "src/app/mvs/page.tsx", kind: "page" },
  { id: "mv", original: "/mv.ajax?id=", route: "/mvs/[id]", pageFile: "src/app/mvs/[id]/page.tsx", kind: "page" },
  { id: "latest-releases", original: "/en/latest_kpop_releases.html", route: "/releases", pageFile: "src/app/releases/page.tsx", kind: "page" },
  { id: "deleted-videos", original: "/en/deleted_videos.html", route: "/deleted", pageFile: "src/app/deleted/page.tsx", kind: "page" },
  { id: "awards", original: "/awards/", route: "/awards", pageFile: "src/app/awards/page.tsx", kind: "page" },
  { id: "yearly-awards", original: "/en/yearlyawards/", route: "/yearly-awards", pageFile: "src/app/yearly-awards/page.tsx", kind: "page" },
  { id: "streaming", original: "/streaming/", route: "/streaming", pageFile: "src/app/streaming/page.tsx", kind: "page" },
  { id: "billboard", original: "/en/billboard/", route: "/billboard", pageFile: "src/app/billboard/page.tsx", kind: "page" },
  { id: "sales", original: "/sales/", route: "/sales", pageFile: "src/app/sales/page.tsx", kind: "page" },
  { id: "paks", original: "/en/paks.html", route: "/paks", pageFile: "src/app/paks/page.tsx", kind: "page" },
  { id: "trending", original: "/latest_in_kpop.html", route: "/trending", pageFile: "src/app/trending/page.tsx", kind: "page" },
  { id: "statistics", original: "/en/kpop_statistics.html", route: "/statistics", pageFile: "src/app/statistics/page.tsx", kind: "page" },
  { id: "plot", original: "/en/plot_graph.html", route: "/plot", pageFile: "src/app/plot/page.tsx", kind: "page" },
  { id: "timeline", original: "/en/timeline.html", route: "/timeline", pageFile: "src/app/timeline/page.tsx", kind: "page" },
  { id: "database", original: "/en/database.html", route: "/database", pageFile: "src/app/database/page.tsx", kind: "page" },
  { id: "download", original: "/en/database_download.html", route: "/download", pageFile: "src/app/download/page.tsx", kind: "page" },
  { id: "account", original: "/en/account/index.html", route: "/account", pageFile: "src/app/account/page.tsx", kind: "page" },
  { id: "contact", original: "/contact.html", route: "/contact", pageFile: "src/app/contact/page.tsx", kind: "page" },
  { id: "changelog", original: "/changelog.html", route: "/changelog", pageFile: "src/app/changelog/page.tsx", kind: "page" },
  { id: "transparency", original: "/transparency.html", route: "/transparency", pageFile: "src/app/transparency/page.tsx", kind: "page" },
  { id: "news", original: "/news/ (404 on original)", route: "/news", pageFile: "src/app/news/page.tsx", kind: "page" },
  { id: "search", original: "POST /index_search.ajax", route: "/search", pageFile: "src/app/search/page.tsx", kind: "page" },
  { id: "non-organic", original: "/en/promoted_mvs.html", route: "/history/non-organic", pageFile: "src/app/history/non-organic/page.tsx", kind: "retired-note" },
];

export const LOCALES = ["en", "pt", "ko", "jp"] as const;

export const RETIRED_NOT_REMADE = [
  "non-organic YouTube view estimates as live product",
  "public community wiki-edit",
  "RSS feed",
  "AdSense",
  "Discord",
  "full live SQL dump of soridata.com",
] as const;

import type { Locale } from "./types";

export const LOCALE_LABEL: Record<Locale, string> = {
  en: "English",
  pt: "Português",
  ko: "한국어",
  jp: "日本語",
};

const NAV: Record<Locale, Record<string, string>> = {
  en: {
    home: "Home",
    artists: "Artists",
    videos: "Videos",
    awards: "Awards",
    trending: "Trending",
    streaming: "Streaming",
    sales: "Sales",
    stats: "Statistics",
    search: "Search artist, song, or YouTube ID",
    donate: "Free, no ads. Keep the lights on.",
    login: "Account",
  },
  pt: {
    home: "Início",
    artists: "Artistas",
    videos: "Vídeos",
    awards: "Prêmios",
    trending: "Em alta",
    streaming: "Streaming",
    sales: "Vendas",
    stats: "Estatísticas",
    search: "Buscar artista, música ou ID do YouTube",
    donate: "Grátis, sem anúncios.",
    login: "Conta",
  },
  ko: {
    home: "홈",
    artists: "아티스트",
    videos: "영상",
    awards: "시상",
    trending: "트렌딩",
    streaming: "스트리밍",
    sales: "판매",
    stats: "통계",
    search: "아티스트, 곡, 유튜브 ID 검색",
    donate: "광고 없는 무료 사이트.",
    login: "계정",
  },
  jp: {
    home: "ホーム",
    artists: "アーティスト",
    videos: "動画",
    awards: "賞",
    trending: "トレンド",
    streaming: "ストリーミング",
    sales: "セールス",
    stats: "統計",
    search: "アーティスト・曲・YouTube ID",
    donate: "広告なしの無料サイト。",
    login: "アカウント",
  },
};

export function t(locale: Locale, key: string): string {
  return NAV[locale][key] ?? NAV.en[key] ?? key;
}

export function localeFromPath(pathname: string): { locale: Locale; rest: string } {
  const m = pathname.match(/^\/(en|pt|ko|jp)(?=\/|$)/);
  if (m) {
    return { locale: m[1] as Locale, rest: pathname.slice(m[0].length) || "/" };
  }
  return { locale: "en", rest: pathname };
}

export type Locale = "en" | "pt" | "ko" | "jp";

export type ArtistKind = "group" | "solo" | "collab";
export type Gender = "female" | "male" | "coed";
export type VideoKind = "mv" | "audio";
export type VideoType = "main" | "duplicate" | "alternate";
export type ShowId =
  | "the-show"
  | "show-champion"
  | "m-countdown"
  | "music-bank"
  | "music-core"
  | "inkigayo";

export type Artist = {
  id: number;
  slug: string;
  name: string;
  nameKo: string;
  aliases: string[];
  kind: ArtistKind;
  gender: Gender;
  debut: string;
  active: boolean;
  disbanded?: string;
  deceased?: boolean;
  company?: string;
  fanclub?: string;
  relatedSlugs: string[];
  parentSlug?: string;
  country?: string;
  social: Partial<
    Record<
      | "youtube"
      | "instagram"
      | "melon"
      | "wikipedia"
      | "namu"
      | "spotify"
      | "apple",
      string
    >
  >;
  bio: string;
  killingVoiceYoutubeId?: string;
  birthday?: string;
};

export type Member = {
  artistId: number;
  groupSlug: string;
  fullName: string;
  role: string;
  from: string;
  to?: string;
  country?: string;
};

export type Video = {
  id: number;
  youtubeId: string;
  title: string;
  titleKo?: string;
  artistId: number;
  kind: VideoKind;
  type: VideoType;
  parentId?: number;
  published: string;
  release: string;
  views: number;
  likes: number;
  recentViewsPerDay: number;
  recentLikesPerDay: number;
  live: boolean;
  tags: string[];
  debut?: boolean;
};

export type Award = {
  date: string;
  show: ShowId;
  artistId: number;
  videoId: number;
  year: number;
  week: number;
};

export type YearlyAward = {
  year: number;
  ceremony: string;
  category: string;
  artistId: number;
};

export type ChartRow = {
  week: string;
  rank: number;
  artistId: number;
  videoId?: number;
  title: string;
};

export type SaleRow = {
  month: string;
  artistId: number;
  item: string;
  units: number;
};

export type MelonRow = {
  date: string;
  rank: number;
  title: string;
  artistId: number;
  videoId?: number;
};

export type NewsItem = {
  date: string;
  kind: "award" | "release" | "chart";
  title: string;
  href: string;
};

export type Pak = {
  year: number;
  artistId: number;
  videoId: number;
  fromCollab?: boolean;
};

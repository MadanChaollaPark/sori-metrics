export function formatInt(n: number): string {
  return new Intl.NumberFormat("en-US").format(Math.round(n));
}

export function formatCompact(n: number): string {
  if (n >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)}B`;
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return formatInt(n);
}

export function ytThumb(id: string, quality: "hq" | "mq" | "default" = "hq") {
  const q = quality === "hq" ? "hqdefault" : quality === "mq" ? "mqdefault" : "default";
  return `https://img.youtube.com/vi/${id}/${q}.jpg`;
}

export function ytWatch(id: string) {
  return `https://www.youtube.com/watch?v=${id}`;
}

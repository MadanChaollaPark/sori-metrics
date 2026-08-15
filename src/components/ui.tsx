import Link from "next/link";
import { filledStarGlyphs } from "@/lib/scoring";
import { formatCompact, formatInt, ytThumb } from "@/lib/format";

export function Panel({
  title,
  href,
  children,
  kicker,
}: {
  title: string;
  href?: string;
  kicker?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="grain-card rounded-2xl p-5">
      <header className="mb-4 flex items-end justify-between gap-3">
        <div>
          {kicker ? (
            <p className="text-[11px] uppercase tracking-[0.18em] text-muted">{kicker}</p>
          ) : null}
          <h2 className="font-serif text-2xl tracking-tight">
            {href ? (
              <Link href={href} className="hover:text-ember">
                {title}
              </Link>
            ) : (
              title
            )}
          </h2>
        </div>
        {href ? (
          <Link href={href} className="text-sm text-muted hover:text-ember">
            More →
          </Link>
        ) : null}
      </header>
      {children}
    </section>
  );
}

export function Stars({ value, label }: { value: number; label?: string }) {
  const g = filledStarGlyphs(value);
  return (
    <span
      className="inline-flex items-center gap-0.5 text-gold"
      title={label ?? `${value.toFixed(2)} / 5`}
      aria-label={label ?? `Rated ${value.toFixed(2)} of 5 stars`}
    >
      {Array.from({ length: g.full }, (_, i) => (
        <span key={`f${i}`} aria-hidden>
          ★
        </span>
      ))}
      {g.half ? <span aria-hidden>☆</span> : null}
      {Array.from({ length: g.empty }, (_, i) => (
        <span key={`e${i}`} className="opacity-35" aria-hidden>
          ★
        </span>
      ))}
    </span>
  );
}

export function Thumb({
  youtubeId,
  alt,
  href,
}: {
  youtubeId: string;
  alt: string;
  href?: string;
}) {
  const img = (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={ytThumb(youtubeId)}
      alt={alt}
      width={480}
      height={360}
      className="aspect-video w-full rounded-lg object-cover"
    />
  );
  return href ? <Link href={href}>{img}</Link> : img;
}

export function Stat({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="font-serif text-2xl tabular-nums">{v}</div>
      <div className="text-xs uppercase tracking-wider text-muted">{k}</div>
    </div>
  );
}

export function RankTable({
  rows,
}: {
  rows: { rank: number; name: React.ReactNode; value: string; href?: string }[];
}) {
  return (
    <ol className="divide-y divide-line text-sm">
      {rows.map((r) => (
        <li key={r.rank} className="flex items-baseline justify-between gap-3 py-1.5">
          <span>
            <span className="mr-2 tabular-nums text-muted">{r.rank}.</span>
            {r.href ? (
              <Link href={r.href} className="hover:text-ember">
                {r.name}
              </Link>
            ) : (
              r.name
            )}
          </span>
          <span className="font-mono tabular-nums text-muted">{r.value}</span>
        </li>
      ))}
    </ol>
  );
}

export function formatViews(n: number) {
  return `${formatCompact(n)}+`;
}

export function formatSales(n: number) {
  return `${formatInt(n)}+`;
}

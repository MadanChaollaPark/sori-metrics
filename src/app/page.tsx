import Link from "next/link";
import { Panel, RankTable, Thumb } from "@/components/ui";
import { formatCompact, formatInt } from "@/lib/format";
import {
  circleArtistRanking,
  getArtist,
  latestAwards,
  latestCircleWeek,
  latestVideos,
  melonLatest,
  mostLikedDay,
  mostVisited,
  newsFeed,
  salesByMonth,
} from "@/lib/store";

export default function HomePage() {
  const news = newsFeed();
  const latest = latestVideos(6);
  const liked = mostLikedDay(5);
  const awards = latestAwards(6);
  const week = latestCircleWeek();
  const circle = circleArtistRanking(week).slice(0, 15);
  const melon = melonLatest();
  const sales = salesByMonth();
  const visits = mostVisited();

  return (
    <div className="space-y-6">
      <section className="pt-4">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">Korean music desk</p>
        <h1 className="font-serif text-4xl leading-tight md:text-5xl">
          Metrics without the view-count religion.
        </h1>
        <p className="mt-3 max-w-2xl text-ink-2">
          Circle Digital, Melon, Billboard, music-show awards, physical sales — scored with one
          documented library. Free, no ads.
        </p>
      </section>

      <div className="grid gap-5 md:grid-cols-2">
        <Panel title="News bits" href="/news" kicker="Working timeline">
          <ul className="space-y-2 text-sm">
            {news.map((n) => (
              <li key={n.title} className="flex gap-3">
                <span className="w-24 shrink-0 text-muted">{n.date}</span>
                <Link href={n.href}>{n.title}</Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Latest videos" href="/mvs?sort=latest" kicker="Published">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {latest.map((v) => (
              <article key={v.id}>
                <Thumb youtubeId={v.youtubeId} alt={`${v.title} thumbnail`} href={`/mvs/${v.id}`} />
                <Link href={`/mvs/${v.id}`} className="mt-1 block text-sm font-medium">
                  {v.title}
                </Link>
                <Link
                  href={`/artists/${getArtist(v.artistId)?.slug ?? ""}`}
                  className="text-xs text-muted"
                >
                  {getArtist(v.artistId)?.name}
                </Link>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="Most liked (24h)" href="/mvs?sort=likes-day" kicker="Likes / day">
          <div className="space-y-3">
            {liked.map((v) => (
              <div key={v.id} className="flex gap-3">
                <div className="w-28 shrink-0">
                  <Thumb youtubeId={v.youtubeId} alt={v.title} href={`/mvs/${v.id}`} />
                </div>
                <div>
                  <Link href={`/mvs/${v.id}`} className="font-medium">
                    {v.title}
                  </Link>
                  <p className="text-sm text-muted">{formatInt(v.recentLikesPerDay)} / day</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="Music show awards" href="/awards" kicker="Latest wins">
          <ul className="grid grid-cols-2 gap-3 text-sm">
            {awards.map((a) => (
              <li key={`${a.date}-${a.show?.id}`} className="grain-card rounded-xl p-3">
                <p className="text-xs text-muted">
                  {a.date} · {a.show?.name}
                </p>
                <Link href={`/artists/${a.artist?.slug}`} className="block font-medium">
                  {a.artist?.name}
                </Link>
                {a.video ? (
                  <Link href={`/mvs/${a.video.id}`} className="text-muted">
                    {a.video.title}
                  </Link>
                ) : null}
              </li>
            ))}
          </ul>
        </Panel>

        <Panel title="Circle Digital" href="/streaming" kicker={`Week ${week}`}>
          <p className="mb-2 text-xs text-muted">
            Position score (1=200, 2=150, 3+=100−rank). Artists sum multiple songs.
          </p>
          <RankTable
            rows={circle.map((r, i) => ({
              rank: i + 1,
              name: r.artist.name,
              href: `/artists/${r.artist.slug}`,
              value: String(r.score),
            }))}
          />
        </Panel>

        <Panel title="Melon daily" href="/trending" kicker={melon[0]?.date}>
          <RankTable
            rows={melon.map((m) => ({
              rank: m.rank,
              name: (
                <>
                  {m.video ? <Link href={`/mvs/${m.video.id}`}>{m.title}</Link> : m.title}
                  <span className="text-muted"> · {m.artist?.name}</span>
                </>
              ),
              href: m.artist ? `/artists/${m.artist.slug}` : undefined,
              value: "",
            }))}
          />
        </Panel>

        <Panel title="Physical sales" href="/sales" kicker={sales[0]?.month}>
          <RankTable
            rows={sales.map((s, i) => ({
              rank: i + 1,
              name: s.artist?.name ?? "?",
              href: s.artist ? `/artists/${s.artist.slug}` : undefined,
              value: `${formatInt(s.units)}+`,
            }))}
          />
        </Panel>

        <Panel title="Most visited here" kicker="This week">
          <ul className="space-y-2">
            {visits.map((v) => (
              <li key={v.artist.id}>
                <div className="mb-0.5 flex justify-between text-sm">
                  <Link href={`/artists/${v.artist.slug}`}>{v.artist.name}</Link>
                  <span className="text-xs text-muted">{v.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-cream">
                  <div className="h-2 rounded-full bg-teal" style={{ width: `${v.pct}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </div>
  );
}

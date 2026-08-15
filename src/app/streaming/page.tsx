import Link from "next/link";
import { RankTable } from "@/components/ui";
import { CIRCLE_FIRST, CIRCLE_SECOND, circleDigitalPoints } from "@/lib/scoring";
import { circleArtistRanking, latestCircleWeek } from "@/lib/store";
import { CIRCLE_WEEKS } from "@/lib/seed";
import { getArtist, getVideo } from "@/lib/store";

export default function StreamingPage() {
  const week = latestCircleWeek();
  const rank = circleArtistRanking(week);
  const rows = CIRCLE_WEEKS.filter((r) => r.week === week).sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Circle Digital</h1>
      <p className="max-w-2xl text-sm text-muted">
        Digital chart (streams + downloads + BGM), not Streaming-only. Score is{" "}
        <strong>
          {CIRCLE_FIRST} / {CIRCLE_SECOND} / 100−rank
        </strong>{" "}
        so 3rd is {circleDigitalPoints(3)}, not 98. Same function as transparency.
      </p>
      <h2 className="font-serif text-2xl">Week {week}</h2>
      <ol className="grain-card divide-y divide-line rounded-2xl">
        {rows.map((r) => (
          <li key={r.rank} className="flex justify-between px-4 py-2 text-sm">
            <span>
              {r.rank}. {getVideo(r.videoId ?? -1)?.title ?? r.title} —{" "}
              <Link href={`/artists/${getArtist(r.artistId)?.slug}`}>{getArtist(r.artistId)?.name}</Link>
            </span>
            <span className="tabular-nums text-muted">{circleDigitalPoints(r.rank)} pts</span>
          </li>
        ))}
      </ol>
      <section>
        <h2 className="font-serif text-2xl">Artist ranking this week</h2>
        <RankTable
          rows={rank.map((r, i) => ({
            rank: i + 1,
            name: r.artist.name,
            href: `/artists/${r.artist.slug}`,
            value: String(r.score),
          }))}
        />
      </section>
    </div>
  );
}

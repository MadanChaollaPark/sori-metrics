import Link from "next/link";
import { TRENDING_WEIGHTS } from "@/lib/scoring";
import { melonLatest, trendingBoard } from "@/lib/store";

export default function TrendingPage() {
  const board = trendingBoard();
  const melon = melonLatest();
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Trending</h1>
      <p className="text-sm text-muted">
        Daily blend. Weights: Digital {TRENDING_WEIGHTS.circleDigital * 100}%, awards{" "}
        {TRENDING_WEIGHTS.awards * 100}%, YouTube likes {TRENDING_WEIGHTS.youtubeLikes * 100}%,
        Billboard {TRENDING_WEIGHTS.billboard * 100}%, sales {TRENDING_WEIGHTS.sales * 100}%.
      </p>
      <ol className="space-y-4">
        {board.slice(0, 8).map((row, i) => (
          <li key={row.artist.id} className="grain-card rounded-2xl p-4">
            <div className="flex justify-between">
              <Link href={`/artists/${row.artist.slug}`} className="font-serif text-2xl">
                {i + 1}. {row.artist.name}
              </Link>
              <span className="tabular-nums">{(row.score * 100).toFixed(1)}</span>
            </div>
            <p className="mt-2 text-xs uppercase tracking-wider text-muted">Why trending</p>
            <ul className="mt-1 grid grid-cols-2 gap-1 text-sm md:grid-cols-5">
              {Object.entries(row.values).map(([k, v]) => (
                <li key={k}>
                  <span className="text-muted">{k}</span>
                  <div className="tabular-nums">{v}</div>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <section>
        <h2 className="font-serif text-2xl">Melon daily</h2>
        <ol className="mt-2 space-y-1 text-sm">
          {melon.map((m) => (
            <li key={m.rank}>
              {m.rank}. {m.title} — {m.artist?.name}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

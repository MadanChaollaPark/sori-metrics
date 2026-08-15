import Link from "next/link";
import { formatCompact } from "@/lib/format";
import { statistics } from "@/lib/store";

export default function StatisticsPage() {
  const s = statistics();
  return (
    <div className="space-y-8 pt-4">
      <h1 className="font-serif text-4xl">Statistics</h1>
      <section>
        <h2 className="font-serif text-2xl">Most watched</h2>
        <ol className="mt-2 space-y-1 text-sm">
          {s.topViews.map((r, i) => (
            <li key={r.artist.id}>
              {i + 1}. <Link href={`/artists/${r.artist.slug}`}>{r.artist.name}</Link> —{" "}
              {formatCompact(r.views)}
            </li>
          ))}
        </ol>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Debuts per year</h2>
        <ul className="mt-2 text-sm">
          {s.debutsByYear.map(([y, n]) => (
            <li key={y}>
              {y}: {n}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

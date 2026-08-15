import Link from "next/link";
import { awardsGrid, awardArtistRank, SHOWS } from "@/lib/store";

export default async function AwardsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const sp = await searchParams;
  const year = Number(sp.year ?? 2026);
  const grid = awardsGrid(year);
  const rank = awardArtistRank();

  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Music show awards</h1>
      <p className="max-w-2xl text-sm text-muted">
        Weekly broadcast wins only, from 2006 in the original methodology. Sources: Wikipedia, Namu,
        Naver. Confirmed shows only.
      </p>
      <form method="get" className="flex items-center gap-2 text-sm">
        <label>
          Year{" "}
          <select name="year" defaultValue={year} className="rounded-lg border border-line bg-cream px-2 py-1">
            {[2026, 2025, 2019].map((y) => (
              <option key={y}>{y}</option>
            ))}
          </select>
        </label>
        <button className="underline">Go</button>
      </form>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] text-sm">
          <thead>
            <tr className="text-left text-xs text-muted">
              <th className="p-2">Week</th>
              {SHOWS.map((s) => (
                <th key={s.id} className="p-2">
                  {s.name}
                  <div>{s.weekday}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {grid.map((row) => (
              <tr key={row.week} className="border-t border-line">
                <td className="p-2 tabular-nums">{row.week}</td>
                {row.cells.map((c) => (
                  <td key={c.show.id} className="p-2">
                    {c.award ? (
                      <>
                        <Link href={`/artists/${c.award.artist?.slug}`}>{c.award.artist?.name}</Link>
                        <div>
                          <Link className="text-xs text-muted" href={`/mvs/${c.award.video?.id}`}>
                            {c.award.video?.title}
                          </Link>
                        </div>
                      </>
                    ) : (
                      "—"
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section>
        <h2 className="font-serif text-2xl">Artist ranking</h2>
        <ol className="mt-2 space-y-1 text-sm">
          {rank.map((r, i) => (
            <li key={r.artist.id}>
              {i + 1}. <Link href={`/artists/${r.artist.slug}`}>{r.artist.name}</Link> — {r.n}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

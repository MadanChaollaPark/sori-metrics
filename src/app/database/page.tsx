import Link from "next/link";
import { databaseCounts, searchAll } from "@/lib/store";

export default async function DatabasePage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const counts = databaseCounts();
  const hits = q ? searchAll(q) : { artists: [], videos: [] };
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Database</h1>
      <p className="text-sm text-muted">
        Korean live-action artists only in the original policy. This remake uses a representative
        seed, not a scrape.
      </p>
      <dl className="grid grid-cols-2 gap-3 md:grid-cols-3">
        {Object.entries(counts).map(([k, v]) => (
          <div key={k} className="grain-card rounded-xl p-4">
            <dt className="text-xs uppercase text-muted">{k}</dt>
            <dd className="font-serif text-3xl">{v}</dd>
          </div>
        ))}
      </dl>
      <form>
        <label className="text-sm">
          Search
          <input name="q" defaultValue={q} className="ml-2 rounded-lg border border-line bg-cream px-2 py-1" />
        </label>
      </form>
      {q ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-xl">Artists</h2>
            <ul>
              {hits.artists.map((a) => (
                <li key={a.id}>
                  <Link href={`/artists/${a.slug}`}>{a.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-xl">Videos</h2>
            <ul>
              {hits.videos.map((v) => (
                <li key={v.id}>
                  <Link href={`/mvs/${v.id}`}>{v.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
}

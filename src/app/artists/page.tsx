import Link from "next/link";
import { Stars } from "@/components/ui";
import { formatCompact, formatInt } from "@/lib/format";
import { listArtists } from "@/lib/store";

export default async function ArtistsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const g = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const data = listArtists({
    q: g("q"),
    kind: (g("kind") as "group" | "solo" | "all") ?? "all",
    gender: (g("gender") as "female" | "male" | "coed" | "all") ?? "all",
    hideCollabs: g("hidecollabs") === "1",
    sort: (g("sort") as "stars") ?? "stars",
    page: Number(g("page") ?? 1),
    pageSize: 12,
    includeSubunits: g("sub") === "1",
  });

  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Artists</h1>
      <p className="text-sm text-muted">
        {data.total} matching · server-rendered, paginated (the original dumped thousands of cards).
      </p>
      <form className="grain-card flex flex-wrap items-end gap-3 rounded-2xl p-4" method="get">
        <label className="text-sm">
          Search
          <input name="q" defaultValue={g("q")} className="mt-1 block rounded-lg border border-line bg-cream px-2 py-1" />
        </label>
        <label className="text-sm">
          Type
          <select name="kind" defaultValue={g("kind") ?? "all"} className="mt-1 block rounded-lg border border-line bg-cream px-2 py-1">
            <option value="all">All</option>
            <option value="group">Groups</option>
            <option value="solo">Soloists</option>
          </select>
        </label>
        <label className="text-sm">
          Gender
          <select name="gender" defaultValue={g("gender") ?? "all"} className="mt-1 block rounded-lg border border-line bg-cream px-2 py-1">
            <option value="all">All</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="coed">Coed</option>
          </select>
        </label>
        <label className="text-sm">
          Sort
          <select name="sort" defaultValue={g("sort") ?? "stars"} className="mt-1 block rounded-lg border border-line bg-cream px-2 py-1">
            <option value="stars">Stars</option>
            <option value="views">Views</option>
            <option value="sales">Sales</option>
            <option value="streaming">Streaming</option>
            <option value="awards">Awards</option>
            <option value="debut">Debut</option>
            <option value="name">Name</option>
          </select>
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="hidecollabs" value="1" defaultChecked={g("hidecollabs") === "1"} />
          Hide collabs
        </label>
        <button className="rounded-full bg-ember px-4 py-1.5 text-sm text-white" type="submit">
          Update list
        </button>
      </form>
      <ul className="space-y-3">
        {data.artists.map((a) => (
          <li key={a.id} className="grain-card rounded-2xl p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <Link href={`/artists/${a.slug}`} className="font-serif text-2xl">
                  {a.name}
                </Link>
                <p className="text-sm text-muted">
                  {a.nameKo} · {a.kind} · {a.gender} · {a.debut.slice(0, 4)}
                </p>
                <Stars value={a.stars} />
              </div>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm md:grid-cols-4">
                <div>
                  <dt className="text-muted">Views</dt>
                  <dd className="tabular-nums">{formatCompact(a.views)}</dd>
                </div>
                <div>
                  <dt className="text-muted">Streaming</dt>
                  <dd className="tabular-nums">{a.streaming}</dd>
                </div>
                <div>
                  <dt className="text-muted">Sales</dt>
                  <dd className="tabular-nums">{formatInt(a.sales)}+</dd>
                </div>
                <div>
                  <dt className="text-muted">Awards</dt>
                  <dd className="tabular-nums">{a.awards}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ul>
      <p className="flex gap-3 text-sm">
        {data.page > 1 ? (
          <Link href={`/artists?page=${data.page - 1}`} className="underline">
            Previous
          </Link>
        ) : null}
        {data.page * data.pageSize < data.total ? (
          <Link href={`/artists?page=${data.page + 1}`} className="underline">
            Next
          </Link>
        ) : null}
      </p>
    </div>
  );
}

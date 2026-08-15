import Link from "next/link";
import { Stars } from "@/components/ui";
import { formatCompact } from "@/lib/format";
import { ARTISTS } from "@/lib/seed";
import { compareArtists } from "@/lib/store";

export default async function ComparePage({
  searchParams,
}: {
  searchParams: Promise<{ id1?: string; id2?: string }>;
}) {
  const { id1 = "stray-kids", id2 = "bts" } = await searchParams;
  const data = compareArtists(id1, id2);
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Compare artists</h1>
      <form className="flex flex-wrap gap-3">
        <select name="id1" defaultValue={id1} className="rounded-lg border border-line bg-cream px-2 py-1">
          {ARTISTS.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name}
            </option>
          ))}
        </select>
        <select name="id2" defaultValue={id2} className="rounded-lg border border-line bg-cream px-2 py-1">
          {ARTISTS.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name}
            </option>
          ))}
        </select>
        <button className="underline">Compare</button>
      </form>
      {data ? (
        <div className="grid gap-4 md:grid-cols-2">
          {[data.left, data.right].map((a) => (
            <section key={a.id} className="grain-card rounded-2xl p-5">
              <Link href={`/artists/${a.slug}`} className="font-serif text-3xl">
                {a.name}
              </Link>
              <div className="mt-2">
                <Stars value={a.stars} />
              </div>
              <ul className="mt-4 space-y-1 text-sm">
                <li>Views {formatCompact(a.views)}</li>
                <li>Streaming {a.streaming}</li>
                <li>Sales {formatCompact(a.sales)}</li>
                <li>Awards {a.awards}</li>
                <li>Mainstream L{a.mainstream}</li>
              </ul>
            </section>
          ))}
        </div>
      ) : null}
    </div>
  );
}

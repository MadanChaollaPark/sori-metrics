import Link from "next/link";
import { searchAll } from "@/lib/store";

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const hits = searchAll(q);
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Search</h1>
      <form>
        <label>
          Query
          <input name="q" defaultValue={q} className="ml-2 rounded-lg border border-line bg-cream px-2 py-1" />
        </label>
      </form>
      <section>
        <h2 className="font-serif text-xl">Artists</h2>
        <ul>
          {hits.artists.map((a) => (
            <li key={a.id}>
              <Link href={`/artists/${a.slug}`}>{a.name}</Link>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-serif text-xl">Videos</h2>
        <ul>
          {hits.videos.map((v) => (
            <li key={v.id}>
              <Link href={`/mvs/${v.id}`}>{v.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

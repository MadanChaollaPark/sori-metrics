import Link from "next/link";
import { Thumb } from "@/components/ui";
import { formatInt } from "@/lib/format";
import { listVideos } from "@/lib/store";

export default async function MvsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const g = (k: string) => (typeof sp[k] === "string" ? (sp[k] as string) : undefined);
  const rows = listVideos({
    q: g("q"),
    sort: (g("sort") as "latest" | "likes-day" | "views" | "likes") ?? "latest",
    live: g("dead") === "1" ? false : true,
  });

  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Videos</h1>
      <p className="text-sm text-muted">
        {rows.length} shown · list is rendered on the server (original `/mvs.html` shipped an empty box).
      </p>
      <form className="grain-card flex flex-wrap gap-3 rounded-2xl p-4" method="get">
        <label className="text-sm">
          Search
          <input name="q" defaultValue={g("q")} className="mt-1 block rounded-lg border border-line bg-cream px-2 py-1" />
        </label>
        <label className="text-sm">
          Sort
          <select name="sort" defaultValue={g("sort") ?? "latest"} className="mt-1 block rounded-lg border border-line bg-cream px-2 py-1">
            <option value="latest">Latest (ord=7A)</option>
            <option value="likes-day">Likes / day (ord=9D)</option>
            <option value="views">Views</option>
            <option value="likes">Likes</option>
          </select>
        </label>
        <button className="rounded-full bg-ember px-4 py-1.5 text-sm text-white">Update list</button>
      </form>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {rows.map((v) => (
          <article key={v.id} className="grain-card rounded-xl p-3">
            <Thumb youtubeId={v.youtubeId} alt={v.title} href={`/mvs/${v.id}`} />
            <Link href={`/mvs/${v.id}`} className="mt-2 block font-medium">
              {v.title}
            </Link>
            <Link href={`/artists/${v.artist?.slug}`} className="text-sm text-muted">
              {v.artist?.name}
            </Link>
            <p className="text-xs text-muted">
              {formatInt(v.views)} views · {formatInt(v.likes)} likes · {v.published}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

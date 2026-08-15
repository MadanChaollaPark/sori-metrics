import Link from "next/link";
import { notFound } from "next/navigation";
import { Stat, Thumb } from "@/components/ui";
import { formatInt, ytWatch } from "@/lib/format";
import { videoDetail } from "@/lib/store";

export default async function MvPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const v = videoDetail(Number(id));
  if (!v) notFound();

  return (
    <article className="space-y-6 pt-4">
      <p className="text-xs uppercase tracking-[0.2em] text-muted">Shareable MV page</p>
      <h1 className="font-serif text-4xl">{v.title}</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Thumb youtubeId={v.youtubeId} alt={v.title} />
          <a className="mt-2 inline-block text-sm underline" href={ytWatch(v.youtubeId)}>
            Open on YouTube
          </a>
        </div>
        <div className="grain-card space-y-4 rounded-2xl p-5">
          <div className="grid grid-cols-2 gap-3">
            <Stat k="Views" v={formatInt(v.views)} />
            <Stat k="Likes" v={formatInt(v.likes)} />
            <Stat k="Awards" v={v.awards.length} />
            <Stat k="Chart weeks" v={v.chartWeeks.length} />
          </div>
          <dl className="space-y-1 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Artist</dt>
              <dd>
                <Link href={`/artists/${v.artist?.slug}`}>{v.artist?.name}</Link>
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Type</dt>
              <dd>{v.type}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Streaming score</dt>
              <dd>{v.streamingScore}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">PAK</dt>
              <dd>{v.hasPak ? "yes" : "no"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Published</dt>
              <dd>{v.published}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Live</dt>
              <dd>{v.live ? "Yes" : "Dead"}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Soridata-style ID</dt>
              <dd>{v.id}</dd>
            </div>
          </dl>
          {v.children.length ? (
            <div>
              <h2 className="font-serif text-lg">Children</h2>
              <ul className="text-sm">
                {v.children.map((c) => (
                  <li key={c.id}>
                    <Link href={`/mvs/${c.id}`}>
                      #{c.id} {c.type} · {formatInt(c.views)} views
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}

import Link from "next/link";
import { notFound } from "next/navigation";
import { Stars, Stat, Thumb } from "@/components/ui";
import { formatCompact, formatInt, ytWatch } from "@/lib/format";
import { STAR_CAPS } from "@/lib/scoring";
import { artistDetail } from "@/lib/store";

export default async function ArtistPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = artistDetail(slug);
  if (!a) notFound();
  const b = a.breakdown;

  return (
    <article className="space-y-8 pt-4">
      <header className="grain-card rounded-2xl p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-muted">
          {a.kind} · {a.gender} · debut {a.debut}
        </p>
        <h1 className="font-serif text-5xl">
          {a.name} <span className="text-2xl text-muted">{a.nameKo}</span>
        </h1>
        <p className="mt-2 max-w-2xl text-ink-2">{a.bio}</p>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          <Stat k="Success" v={<Stars value={a.stars} />} />
          <Stat k="Awards" v={a.awards} />
          <Stat k="Sales" v={`${formatCompact(a.sales)}+`} />
          <Stat k="Views" v={`${formatCompact(a.views)}+`} />
          <Stat k="Circle score" v={a.streaming} />
          <Stat k="PAKs" v={a.paks} />
          <Stat k="Time to success" v={a.tts != null ? `${a.tts} days` : "—"} />
          <Stat k="Mainstream" v={`L${a.mainstream}`} />
        </div>
      </header>

      <section className="grain-card rounded-2xl p-6">
        <h2 className="font-serif text-2xl">Why these stars</h2>
        <p className="mb-4 text-sm text-muted">Five meters from transparency. Original site hid this.</p>
        <ul className="space-y-3">
          {(
            [
              ["Sales", b.sales, a.sales, STAR_CAPS.sales],
              ["Streaming", b.streaming, a.streaming, STAR_CAPS.streaming],
              ["Awards", b.awards, a.awards, STAR_CAPS.awards],
              ["Views", b.views, a.views, STAR_CAPS.views],
              ["Yearly awards", b.yearlyAwards, a.yearly, STAR_CAPS.yearlyAwards],
            ] as const
          ).map(([label, frac, raw, cap]) => (
            <li key={label}>
              <div className="mb-1 flex justify-between text-sm">
                <span>
                  {label}{" "}
                  <span className="text-muted">
                    {typeof raw === "number" && raw > 1000 ? formatInt(raw) : raw} / {formatInt(cap)}
                  </span>
                </span>
                <span className="tabular-nums">{frac.toFixed(2)}</span>
              </div>
              <div className="h-2 rounded-full bg-cream">
                <div className="h-2 rounded-full bg-ember" style={{ width: `${Math.round(frac * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-3 font-serif text-2xl">General</h2>
        <dl className="grain-card divide-y divide-line rounded-2xl px-6">
          {[
            ["Fanclub", a.fanclub],
            ["Company", a.company],
            ["Aliases", a.aliases.join(", ")],
            ["Active", a.active ? "Active" : "Inactive"],
          ].map(([k, v]) =>
            v ? (
              <div key={k} className="flex justify-between py-3 text-sm">
                <dt className="text-muted">{k}</dt>
                <dd>{v}</dd>
              </div>
            ) : null,
          )}
        </dl>
      </section>

      {a.members.length ? (
        <section>
          <h2 className="mb-3 font-serif text-2xl">Members</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {a.members.map((m) => (
              <li key={m.artistId} className="grain-card rounded-xl p-4">
                <Link href={`/artists/${m.artist?.slug}`} className="font-medium">
                  {m.artist?.name}
                </Link>
                <p className="text-sm text-muted">{m.fullName}</p>
                <p className="text-sm">{m.role}</p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h2 className="mb-3 font-serif text-2xl">Videos</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {a.videos.map((v) => (
            <article key={v.id} className="grain-card rounded-xl p-3">
              <Thumb youtubeId={v.youtubeId} alt={v.title} href={`/mvs/${v.id}`} />
              <Link href={`/mvs/${v.id}`} className="mt-2 block font-medium">
                {v.title}
              </Link>
              <p className="text-xs text-muted">
                {v.type} · {formatCompact(v.views)} views
              </p>
            </article>
          ))}
        </div>
      </section>

      {a.killingVoiceYoutubeId ? (
        <p>
          <a href={ytWatch(a.killingVoiceYoutubeId)} className="underline">
            Killing Voice on YouTube
          </a>
        </p>
      ) : null}

      <p>
        <Link href={`/compare?id1=${a.slug}`} className="underline">
          Compare this artist
        </Link>
      </p>
    </article>
  );
}

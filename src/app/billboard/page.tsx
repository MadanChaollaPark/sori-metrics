import Link from "next/link";
import { billboardPoints } from "@/lib/scoring";
import { billboardRank } from "@/lib/store";
import { BILLBOARD_WEEKS } from "@/lib/seed";
import { getArtist } from "@/lib/store";

export default function BillboardPage() {
  const rank = billboardRank();
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Billboard Global 200</h1>
      <p className="max-w-2xl text-sm text-muted">
        K-pop subset. Score 400 / 300 / 200−rank (3rd = {billboardPoints(3)}, not 198).
      </p>
      <ol className="grain-card divide-y divide-line rounded-2xl">
        {BILLBOARD_WEEKS.map((r) => (
          <li key={`${r.week}-${r.rank}-${r.artistId}`} className="flex justify-between px-4 py-2 text-sm">
            <span>
              {r.week} · #{r.rank} {r.title} —{" "}
              <Link href={`/artists/${getArtist(r.artistId)?.slug}`}>{getArtist(r.artistId)?.name}</Link>
            </span>
            <span className="text-muted">{billboardPoints(r.rank)} pts</span>
          </li>
        ))}
      </ol>
      <h2 className="font-serif text-2xl">Artist ranking</h2>
      <ol className="space-y-1 text-sm">
        {rank.map((r, i) => (
          <li key={r.artist.id}>
            {i + 1}. <Link href={`/artists/${r.artist.slug}`}>{r.artist.name}</Link> — {r.score}
          </li>
        ))}
      </ol>
    </div>
  );
}

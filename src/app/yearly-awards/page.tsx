import Link from "next/link";
import { yearlyRank } from "@/lib/store";
import { YEARLY_AWARDS } from "@/lib/seed";
import { getArtist } from "@/lib/store";

export default function YearlyAwardsPage() {
  const rank = yearlyRank();
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Annual awards</h1>
      <p className="text-sm text-muted">From 2000. Sponsored brand awards and non-performer categories excluded.</p>
      <ol className="grain-card divide-y divide-line rounded-2xl">
        {rank.map((r, i) => (
          <li key={r.artist.id} className="flex justify-between px-4 py-2">
            <Link href={`/artists/${r.artist.slug}`}>
              {i + 1}. {r.artist.name}
            </Link>
            <span>{r.n}</span>
          </li>
        ))}
      </ol>
      <h2 className="font-serif text-2xl">Entries</h2>
      <ul className="text-sm">
        {YEARLY_AWARDS.map((y) => (
          <li key={`${y.year}-${y.ceremony}-${y.artistId}`}>
            {y.year} {y.ceremony} — {y.category} — {getArtist(y.artistId)?.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

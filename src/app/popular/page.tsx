import Link from "next/link";
import { formatCompact } from "@/lib/format";
import { listArtists } from "@/lib/store";

export default function PopularPage() {
  const { artists } = listArtists({ sort: "views", pageSize: 20, includeSubunits: false });
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Popular</h1>
      <ol className="space-y-2">
        {artists.map((a, i) => (
          <li key={a.id}>
            {i + 1}. <Link href={`/artists/${a.slug}`}>{a.name}</Link> — {formatCompact(a.views)}
          </li>
        ))}
      </ol>
    </div>
  );
}

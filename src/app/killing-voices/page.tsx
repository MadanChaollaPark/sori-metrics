import Link from "next/link";
import { ytWatch } from "@/lib/format";
import { ARTISTS } from "@/lib/seed";

export default function KillingVoicesPage() {
  const rows = ARTISTS.filter((a) => a.killingVoiceYoutubeId);
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Killing Voices</h1>
      <p className="text-sm text-muted">Artists in the catalog with a linked Dingo Killing Voice.</p>
      <ul>
        {rows.map((a) => (
          <li key={a.id}>
            <Link href={`/artists/${a.slug}`}>{a.name}</Link> —{" "}
            <a href={ytWatch(a.killingVoiceYoutubeId!)}>YouTube</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

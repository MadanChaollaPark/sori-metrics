import Link from "next/link";
import { ARTISTS } from "@/lib/seed";

export default function DisbandedPage() {
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Disbanded groups</h1>
      <ul>
        {ARTISTS.filter((a) => a.disbanded).map((a) => (
          <li key={a.id}>
            <Link href={`/artists/${a.slug}`}>{a.name}</Link> — {a.disbanded}
          </li>
        ))}
      </ul>
    </div>
  );
}

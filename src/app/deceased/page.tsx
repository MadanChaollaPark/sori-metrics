import Link from "next/link";
import { ARTISTS } from "@/lib/seed";

export default function DeceasedPage() {
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Deceased artists</h1>
      <ul>
        {ARTISTS.filter((a) => a.deceased).map((a) => (
          <li key={a.id}>
            <Link href={`/artists/${a.slug}`}>{a.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

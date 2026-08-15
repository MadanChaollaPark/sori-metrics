import Link from "next/link";
import { ARTISTS } from "@/lib/seed";

export default function BirthdaysPage() {
  const rows = ARTISTS.filter((a) => a.birthday).sort((a, b) =>
    (a.birthday ?? "").slice(5).localeCompare((b.birthday ?? "").slice(5)),
  );
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Birthdays</h1>
      <ul>
        {rows.map((a) => (
          <li key={a.id}>
            {a.birthday} — <Link href={`/artists/${a.slug}`}>{a.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

import Link from "next/link";
import { timeline } from "@/lib/store";

export default function TimelinePage() {
  const items = timeline();
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Timeline</h1>
      <ol className="space-y-3">
        {items.map((it, i) => (
          <li key={i} className="flex gap-4 text-sm">
            <span className="w-28 shrink-0 text-muted">{it.date}</span>
            <span className="w-16 text-xs uppercase">{it.kind}</span>
            <Link href={it.href}>
              {it.artist} — {it.title}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

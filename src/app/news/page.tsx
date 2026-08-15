import Link from "next/link";
import { newsFeed } from "@/lib/store";

export default function NewsPage() {
  const news = newsFeed();
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">News</h1>
      <p className="text-sm text-muted">
        The original homepage linked here and 404&apos;d. This route is real.
      </p>
      <ol className="space-y-3">
        {news.map((n) => (
          <li key={n.title} className="grain-card rounded-xl p-4">
            <p className="text-xs text-muted">
              {n.date} · {n.kind}
            </p>
            <Link href={n.href} className="font-medium">
              {n.title}
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

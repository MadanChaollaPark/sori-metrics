import { listVideos } from "@/lib/store";
import Link from "next/link";

export default function ReleasesPage() {
  const rows = listVideos({ sort: "latest", live: true });
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Latest releases</h1>
      <ul>
        {rows.map((v) => (
          <li key={v.id}>
            {v.published} — <Link href={`/mvs/${v.id}`}>{v.title}</Link> · {v.artist?.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

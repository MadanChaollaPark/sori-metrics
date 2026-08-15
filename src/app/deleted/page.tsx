import Link from "next/link";
import { listVideos } from "@/lib/store";

export default function DeletedPage() {
  const rows = listVideos({ live: false, type: ["main", "duplicate", "alternate"] });
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Deleted / dead videos</h1>
      <ul>
        {rows.map((v) => (
          <li key={v.id}>
            <Link href={`/mvs/${v.id}`}>{v.title}</Link> — {v.artist?.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

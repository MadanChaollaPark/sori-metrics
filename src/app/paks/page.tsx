import Link from "next/link";
import { pakBoard } from "@/lib/store";

export default function PaksPage() {
  const board = pakBoard();
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Perfect All Kill</h1>
      <p className="max-w-2xl text-sm text-muted">
        #1 simultaneously on Instiz-monitored services plus daily and weekly. Hours-of-PAK are not
        stored.
      </p>
      {board.map((row) => (
        <section key={row.artist.id} className="grain-card rounded-2xl p-4">
          <h2 className="font-serif text-2xl">
            <Link href={`/artists/${row.artist.slug}`}>{row.artist.name}</Link>{" "}
            <span className="text-muted">{row.n}</span>
          </h2>
          <ul className="mt-2 text-sm">
            {row.songs.map((s) => (
              <li key={s.videoId}>
                {s.year}. <Link href={`/mvs/${s.videoId}`}>{s.video?.title}</Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

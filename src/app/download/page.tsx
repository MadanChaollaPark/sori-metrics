import { publicDump } from "@/lib/store";

export default function DownloadPage() {
  const dump = publicDump();
  const json = JSON.stringify(dump, null, 2);
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Database download</h1>
      <p className="max-w-2xl text-sm text-muted">
        Public seed only (artists, videos, awards, Circle, Billboard, sales, PAKs). Regenerated
        with the app. No captcha. Not the live soridata SQL dump.
      </p>
      <a
        className="inline-block rounded-full bg-ember px-4 py-2 text-sm text-white"
        href={`data:application/json,${encodeURIComponent(json)}`}
        download="sori-public-seed.json"
      >
        Download JSON
      </a>
      <pre className="max-h-80 overflow-auto rounded-xl bg-cream p-3 text-xs">{json.slice(0, 2000)}…</pre>
    </div>
  );
}

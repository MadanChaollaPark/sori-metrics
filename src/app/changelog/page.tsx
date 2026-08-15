export default function ChangelogPage() {
  return (
    <article className="prose-sm max-w-2xl space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Changelog</h1>
      <section>
        <h2 className="font-serif text-2xl">2026-08-16 — Sori remake</h2>
        <ul className="list-disc pl-5 text-sm">
          <li>Feature-parity public surface with shareable MV URLs</li>
          <li>One scoring library (fixes Circle/Billboard help off-by-ones)</li>
          <li>Star / mainstream / trending breakdowns visible</li>
          <li>Server-rendered lists; working /news</li>
          <li>Server scrypt auth helper; no client MD5</li>
        </ul>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Original Jan 2026 (not remade)</h2>
        <p className="text-sm text-muted">
          Non-organic views, community edit, RSS, AdSense, Discord, full MV daily-view product were
          removed on soridata after a host brigade. We document them as retired.
        </p>
      </section>
    </article>
  );
}

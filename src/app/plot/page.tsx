import { artistCard } from "@/lib/store";
import { ARTISTS } from "@/lib/seed";

export default function PlotPage() {
  const pts = ARTISTS.filter((a) => !a.parentSlug).map((a) => artistCard(a));
  const maxV = Math.max(...pts.map((p) => p.views), 1);
  const maxS = Math.max(...pts.map((p) => p.streaming), 1);
  return (
    <div className="space-y-4 pt-4">
      <h1 className="font-serif text-4xl">Bubble plot</h1>
      <p className="text-sm text-muted">X = views, Y = Circle score, size = sales.</p>
      <div className="grain-card relative h-[420px] overflow-hidden rounded-2xl">
        {pts.map((p) => (
          <a
            key={p.id}
            href={`/artists/${p.slug}`}
            className="absolute rounded-full bg-ember/70 text-[10px] leading-none text-white"
            style={{
              left: `${(p.views / maxV) * 88 + 4}%`,
              bottom: `${(p.streaming / maxS) * 80 + 6}%`,
              width: `${Math.max(18, Math.log10(p.sales + 10) * 8)}px`,
              height: `${Math.max(18, Math.log10(p.sales + 10) * 8)}px`,
            }}
            title={p.name}
          >
            <span className="sr-only">{p.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

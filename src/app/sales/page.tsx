import { RankTable } from "@/components/ui";
import { formatInt } from "@/lib/format";
import { artistSalesRanking, salesByMonth } from "@/lib/store";

export default function SalesPage() {
  const month = salesByMonth();
  const rank = artistSalesRanking();
  return (
    <div className="space-y-6 pt-4">
      <h1 className="font-serif text-4xl">Physical sales</h1>
      <p className="max-w-2xl text-sm text-muted">
        Circle Album Chart: distribution minus returns. Totals are minimums. Not Hanteo, not Circle
        Retail.
      </p>
      <section className="grain-card rounded-2xl p-5">
        <h2 className="font-serif text-2xl">Latest month</h2>
        <RankTable
          rows={month.map((s, i) => ({
            rank: i + 1,
            name: `${s.item} — ${s.artist?.name}`,
            href: s.artist ? `/artists/${s.artist.slug}` : undefined,
            value: `${formatInt(s.units)}+`,
          }))}
        />
      </section>
      <section>
        <h2 className="font-serif text-2xl">Artist totals (catalog)</h2>
        <RankTable
          rows={rank.map((s, i) => ({
            rank: i + 1,
            name: s.artist.name,
            href: `/artists/${s.artist.slug}`,
            value: `${formatInt(s.units)}+`,
          }))}
        />
      </section>
    </div>
  );
}

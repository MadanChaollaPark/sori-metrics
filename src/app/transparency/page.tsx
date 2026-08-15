import {
  BILLBOARD_FIRST,
  BILLBOARD_SECOND,
  CIRCLE_FIRST,
  CIRCLE_SECOND,
  STAR_CAPS,
  TRENDING_WEIGHTS,
  billboardPoints,
  circleDigitalPoints,
} from "@/lib/scoring";

export default function TransparencyPage() {
  return (
    <article className="max-w-2xl space-y-6 pt-4 text-sm leading-relaxed">
      <h1 className="font-serif text-4xl">Transparency</h1>
      <p>
        Independent remake. Formulas match{" "}
        <a className="underline" href="https://soridata.com/transparency.html">
          soridata.com/transparency.html
        </a>
        . Implemented once in <code>src/lib/scoring.ts</code>.
      </p>
      <section>
        <h2 className="font-serif text-2xl">Circle Digital</h2>
        <p>
          1st = {CIRCLE_FIRST}, 2nd = {CIRCLE_SECOND}, 3rd onward = 100 − rank (3rd ={" "}
          {circleDigitalPoints(3)}, 100th = {circleDigitalPoints(100)}).
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Billboard Global 200</h2>
        <p>
          1st = {BILLBOARD_FIRST}, 2nd = {BILLBOARD_SECOND}, 3rd onward = 200 − rank (3rd ={" "}
          {billboardPoints(3)}).
        </p>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Trending</h2>
        <ul>
          {Object.entries(TRENDING_WEIGHTS).map(([k, v]) => (
            <li key={k}>
              {k}: {v * 100}%
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Success stars</h2>
        <ul>
          {Object.entries(STAR_CAPS).map(([k, v]) => (
            <li key={k}>
              {k}: full at {v.toLocaleString()}
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Mainstream</h2>
        <p>L1 ≥ 7000 Circle score; L2 ≥ 1000; else L3. Then sales/views/family upgrades.</p>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Time to success</h2>
        <p>First of: music-show award, PAK, 100k units, Circle weekly #1.</p>
      </section>
    </article>
  );
}

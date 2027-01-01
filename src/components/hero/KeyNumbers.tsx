import Manifesto from "@/components/hero/Manifesto";
import { STATS } from "@/data/portfolioData";

/** The key numbers, then the statement lights up on scroll. */
export default function KeyNumbers() {
  return (
    <section aria-label="Key numbers" className="storm blueprint overflow-x-clip pb-44 pt-28">
      <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 px-4 sm:px-6 md:grid-cols-4">
        {STATS.map((stat) => (
          <div key={stat.label} className="rise flex flex-col border-t-2 border-primary pt-4">
            <dt className="order-2 mt-1 font-semibold">{stat.label}</dt>
            <dd className="order-1 font-display text-5xl font-black leading-none text-primary">{stat.value}</dd>
            <dd className="order-3 text-sm text-muted">{stat.subtext}</dd>
          </div>
        ))}
      </dl>
      <Manifesto />
    </section>
  );
}

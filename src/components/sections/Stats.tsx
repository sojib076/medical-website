import { stats } from "@/lib/site";

const Stats = () => (
  <section className="container -mt-2 lg:-mt-6">
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-ink/5 lg:grid-cols-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-white px-6 py-8 text-center">
          <p className="text-3xl font-extrabold tracking-tight text-brand-700 lg:text-4xl">{s.value}</p>
          <p className="mt-1 text-sm text-ink-muted">{s.label}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Stats;

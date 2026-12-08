import SectionHeading from "./SectionHeading";
import { steps } from "@/lib/site";

const Process = () => (
  <section className="section">
    <div className="container">
      <SectionHeading eyebrow="How it works" title="Getting care is simple" />
      <div className="relative mt-14 grid gap-8 md:grid-cols-3">
        <div className="absolute left-[16%] right-[16%] top-8 hidden h-px border-t-2 border-dashed border-brand-200 md:block" />
        {steps.map((s, i) => (
          <div key={s.title} className="relative text-center">
            <span className="relative mx-auto grid h-16 w-16 place-items-center rounded-full border-4 border-white bg-brand-600 text-xl font-bold text-white shadow-lg shadow-brand-600/30">
              {i + 1}
            </span>
            <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
            <p className="mx-auto mt-2 max-w-xs text-ink-soft">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Process;

import { Plus } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { faqs, site } from "@/lib/site";

const FAQ = () => (
  <section className="section">
    <div className="container grid gap-12 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <SectionHeading
          align="left"
          eyebrow="FAQ"
          title="Questions, answered"
          text="Can't find what you're looking for? Our team is happy to help."
        />
        <a href={`tel:${site.phone}`} className="btn-outline mt-8">
          Call {site.phone}
        </a>
      </div>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0} className="group rounded-2xl border border-ink/[0.08] bg-white px-6 open:bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold [&::-webkit-details-marker]:hidden">
              {f.q}
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-700 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white">
                <Plus size={16} />
              </span>
            </summary>
            <p className="pb-6 leading-relaxed text-ink-soft">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default FAQ;

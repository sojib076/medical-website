import { Quote, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "@/lib/site";

const Testimonials = () => (
  <section className="section bg-ink">
    <div className="container">
      <SectionHeading light eyebrow="Testimonials" title="What our patients say" />
      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col rounded-3xl border border-white/10 bg-white/[0.04] p-8">
            <Quote className="text-brand-400" size={32} />
            <blockquote className="mt-5 flex-1 leading-relaxed text-white/80">“{t.quote}”</blockquote>
            <figcaption className="mt-8 flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-white/50">{t.detail}</p>
              </div>
              <div className="flex text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;

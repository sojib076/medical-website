import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { services } from "@/lib/site";

const ServicesGrid = ({ limit, showLink = false }: { limit?: number; showLink?: boolean }) => {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <section className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Our services"
          title="Complete care for every stage of life"
          text="From routine check-ups to specialist treatment, our departments work together so you get joined-up care."
        />

        <div className={`mt-14 grid gap-5 sm:grid-cols-2 ${list.length > 6 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {list.map(({ icon: Icon, title, text }) => (
            <div
              key={title}
              className="group rounded-3xl border border-ink/[0.07] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-soft"
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon size={26} />
              </span>
              <h3 className="mt-6 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
            </div>
          ))}
        </div>

        {showLink && (
          <div className="mt-12 text-center">
            <Link href="/services" className="btn-outline">
              View all services <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesGrid;

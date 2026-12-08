import Link from "next/link";
import { ArrowRight, Award, Check, HeartHandshake, Microscope, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const points = [
  "Unhurried appointments with experienced specialists",
  "Modern on-site lab and imaging",
  "Clear treatment plans in plain language",
  "Family care under one roof",
];

const features = [
  { icon: Award, title: "Accredited care", text: "Nationally accredited for quality and patient safety." },
  { icon: Users, title: "120+ specialists", text: "Experts across 15 departments working as one team." },
  { icon: Microscope, title: "Fast diagnostics", text: "Most lab results back within 24–48 hours." },
  { icon: HeartHandshake, title: "Patient first", text: "Care plans built around your life, not ours." },
];

const WhyUs = () => (
  <section className="section bg-surface">
    <div className="container grid items-center gap-14 lg:grid-cols-2">
      <div>
        <SectionHeading
          align="left"
          eyebrow="Why Everwell"
          title="Medicine with a human touch"
          text="For over 25 years we've combined clinical excellence with genuine kindness — because feeling heard is part of getting better."
        />
        <ul className="mt-8 space-y-3.5">
          {points.map((p) => (
            <li key={p} className="flex items-center gap-3 font-medium">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-white">
                <Check size={14} strokeWidth={3} />
              </span>
              {p}
            </li>
          ))}
        </ul>
        <Link href="/about" className="btn-primary mt-10">
          More about us <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {features.map(({ icon: Icon, title, text }, i) => (
          <div key={title} className={`card p-7 ${i % 2 === 1 ? "sm:translate-y-8" : ""}`}>
            <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 text-white">
              <Icon size={22} />
            </span>
            <h3 className="mt-5 font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyUs;

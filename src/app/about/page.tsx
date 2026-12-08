import type { Metadata } from "next";
import { Eye, HeartHandshake, Target } from "lucide-react";
import CTA from "@/components/sections/CTA";
import Doctors from "@/components/sections/Doctors";
import FAQ from "@/components/sections/FAQ";
import PageHeader from "@/components/sections/PageHeader";
import SectionHeading from "@/components/sections/SectionHeading";
import Stats from "@/components/sections/Stats";
import WhyUs from "@/components/sections/WhyUs";

export const metadata: Metadata = {
  title: "About Us",
  description: "Learn about Everwell — our story, our values and the team behind your care.",
};

const values = [
  { icon: Target, title: "Our mission", text: "To make excellent healthcare simple, accessible and personal for every family we serve." },
  { icon: Eye, title: "Our vision", text: "A community where everyone has a doctor they trust and the support to live well." },
  { icon: HeartHandshake, title: "Our promise", text: "We listen first, explain clearly and treat every patient the way we'd treat our own family." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        crumb="About"
        title="Caring for our community since 1999"
        text="Everwell began as a small family practice. Today we're a multi-specialty clinic — but we've never lost the personal touch."
      />
      <section className="section pt-4 lg:pt-8">
        <div className="container">
          <SectionHeading eyebrow="What drives us" title="Built on trust, focused on you" />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="card p-8">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon size={26} />
                </span>
                <h3 className="mt-6 text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-relaxed text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Stats />
      <div className="h-20 lg:h-28" />
      <WhyUs />
      <Doctors />
      <FAQ />
      <CTA />
    </>
  );
}

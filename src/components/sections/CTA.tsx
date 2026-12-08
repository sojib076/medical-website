import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { site } from "@/lib/site";

const CTA = () => (
  <section className="container pb-20 lg:pb-28">
    <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-brand-600 to-brand-900 px-8 py-16 text-center sm:px-16">
      <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-brand-300/20 blur-2xl" />
      <h2 className="relative mx-auto max-w-2xl text-balance text-3xl font-bold text-white sm:text-4xl">
        Ready to feel your best? Book your visit today.
      </h2>
      <p className="relative mx-auto mt-4 max-w-xl text-white/75">
        Same-day appointments, most insurance plans accepted, and a team that genuinely cares.
      </p>
      <div className="relative mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/contact#appointment" className="btn-light px-7 py-3.5 text-base">
          Book an appointment <ArrowRight size={18} />
        </Link>
        <a href={`tel:${site.emergency}`} className="btn border border-white/30 px-7 py-3.5 text-base text-white hover:bg-white/10">
          <Phone size={18} /> Emergency: {site.emergency}
        </a>
      </div>
    </div>
  </section>
);

export default CTA;

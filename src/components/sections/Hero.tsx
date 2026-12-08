import Link from "next/link";
import { ArrowRight, CalendarCheck, Clock, ShieldCheck, Star } from "lucide-react";
import { doctors } from "@/lib/site";

const slots = ["09:30", "11:00", "14:15", "16:45"];

const Hero = () => (
  <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/70 to-white">
    <div className="pointer-events-none absolute -right-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-brand-200/40 blur-3xl" />
    <div className="pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />

    <div className="container relative grid items-center gap-16 py-16 lg:grid-cols-[1.1fr_1fr] lg:py-24">
      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-4 py-1.5 text-sm font-medium text-brand-800">
          <span className="h-2 w-2 animate-pulse rounded-full bg-brand-500" />
          Same-day appointments available
        </span>

        <h1 className="mt-6 text-balance text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
          Healthcare that puts <span className="text-brand-600">you</span> first.
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">
          Experienced doctors, modern diagnostics and genuinely caring staff — everything your
          family needs to stay well, in one place.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/contact#appointment" className="btn-primary px-7 py-3.5 text-base">
            Book an appointment <ArrowRight size={18} />
          </Link>
          <Link href="/services" className="btn-outline px-7 py-3.5 text-base">
            Explore services
          </Link>
        </div>

        <div className="mt-10 flex items-center gap-4">
          <div className="flex -space-x-3">
            {doctors.map((d) => (
              <span
                key={d.name}
                className={`grid h-11 w-11 place-items-center rounded-full border-2 border-white bg-gradient-to-br ${d.tone} text-xs font-bold text-white`}
              >
                {d.initials}
              </span>
            ))}
          </div>
          <div>
            <div className="flex items-center gap-1 text-amber-400">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" />
              ))}
              <span className="ml-1 text-sm font-semibold text-ink">4.9</span>
            </div>
            <p className="text-sm text-ink-muted">Trusted by 50,000+ patients</p>
          </div>
        </div>
      </div>

      {/* Illustrative booking card */}
      <div className="relative mx-auto mt-10 w-full max-w-md lg:mt-0">
        <div className="absolute inset-0 -rotate-6 rounded-[2.5rem] bg-gradient-to-br from-brand-400 to-brand-700" />
        <div className="card relative rounded-[2.5rem] p-7">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-ink-muted">Next available</p>
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">Today</span>
          </div>

          <div className="mt-5 flex items-center gap-4 rounded-2xl bg-surface p-4">
            <span className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${doctors[0].tone} text-lg font-bold text-white`}>
              {doctors[0].initials}
            </span>
            <div>
              <p className="font-bold">{doctors[0].name}</p>
              <p className="text-sm text-ink-muted">{doctors[0].role}</p>
            </div>
          </div>

          <p className="mt-6 text-sm font-semibold">Choose a time</p>
          <div className="mt-3 grid grid-cols-4 gap-2">
            {slots.map((t, i) => (
              <span
                key={t}
                className={`rounded-xl py-2.5 text-center text-sm font-semibold ${
                  i === 1 ? "bg-brand-600 text-white shadow-md shadow-brand-600/30" : "bg-surface text-ink-soft"
                }`}
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 rounded-2xl bg-ink py-3.5 text-sm font-semibold text-white">
            <CalendarCheck size={18} /> Confirm booking
          </div>
        </div>

        <div className="card absolute -top-12 left-6 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-coral/10 text-coral">
            <Clock size={20} />
          </span>
          <div>
            <p className="text-sm font-bold">24/7</p>
            <p className="text-xs text-ink-muted">Emergency care</p>
          </div>
        </div>

        <div className="card absolute -bottom-6 -right-4 hidden items-center gap-3 rounded-2xl px-4 py-3 sm:flex">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
            <ShieldCheck size={20} />
          </span>
          <div>
            <p className="text-sm font-bold">Insurance</p>
            <p className="text-xs text-ink-muted">Most plans accepted</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;

import Link from "next/link";
import { HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";

const highlights = [
  { icon: Stethoscope, title: "Expert Doctors", text: "Board-certified specialists" },
  { icon: HeartPulse, title: "24/7 Emergency", text: "Always here when you need us" },
  { icon: ShieldCheck, title: "Trusted Care", text: "5M+ satisfied patients" },
];

const Banner = () => {
  return (
    <section className="relative">
      <div
        className="relative flex min-h-[85vh] items-center bg-cover bg-center"
        style={{ backgroundImage: "url(/home-1-slider-2.webp)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/10" />

        <div className="container relative mx-auto px-4 py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-secondary-100/15 px-4 py-1.5 text-sm font-semibold text-secondary-100">
              <span className="h-2 w-2 animate-pulse rounded-full bg-secondary-100" />
              Welcome to health care
            </span>

            <h1 className="mt-6 text-5xl font-bold leading-tight text-secondary-200 md:text-6xl lg:text-7xl">
              Medical &amp; Health <span className="text-primaryown">Care</span> Solutions.
            </h1>

            <p className="mt-6 max-w-xl text-lg text-gray-600">
              Compassionate, modern healthcare for you and your family — from routine
              check-ups to specialised treatment, all under one roof.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-full bg-primaryown px-8 py-4 font-semibold text-white shadow-lg shadow-primaryown/30 transition hover:-translate-y-0.5"
              >
                Get Started
              </Link>
              <Link
                href="/services"
                className="rounded-full border-2 border-secondary-200 px-8 py-4 font-semibold text-secondary-200 transition hover:bg-secondary-200 hover:text-white"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="container relative z-10 mx-auto -mt-16 px-4">
        <div className="grid gap-4 rounded-2xl bg-white p-6 shadow-xl md:grid-cols-3">
          {highlights.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-4 rounded-xl p-4 transition hover:bg-gray-50">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-primaryown/10 text-primaryown">
                <Icon size={26} />
              </span>
              <div>
                <h3 className="font-semibold text-secondary-200">{title}</h3>
                <p className="text-sm text-gray-500">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;

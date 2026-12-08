import Link from "next/link";
import { Check } from "lucide-react";
import SectionHeading from "./SectionHeading";

const plans = [
  {
    name: "Essential Check-up",
    price: "$49",
    period: "per visit",
    text: "A thorough one-off health assessment.",
    features: ["GP consultation", "Blood pressure & BMI", "Basic blood panel", "Written health summary"],
  },
  {
    name: "Family Care",
    price: "$129",
    period: "per month",
    text: "Ongoing care for up to 4 family members.",
    features: ["Unlimited GP visits", "Pediatric care included", "Priority same-day booking", "Annual full screening", "10% off specialist care"],
    featured: true,
  },
  {
    name: "Premium Health",
    price: "$249",
    period: "per month",
    text: "Comprehensive care with a dedicated doctor.",
    features: ["Dedicated personal physician", "All lab tests included", "Specialist referrals in 48h", "Home visits on request"],
  },
];

const Pricing = () => (
  <section className="section bg-surface">
    <div className="container">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple, transparent plans"
        text="No hidden fees. Choose a one-off visit or a plan that covers the whole family."
      />
      <div className="mt-14 grid items-center gap-6 lg:grid-cols-3">
        {plans.map((p) => (
          <div
            key={p.name}
            className={`rounded-3xl p-8 ${
              p.featured ? "bg-ink text-white shadow-2xl lg:py-12" : "card"
            }`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">{p.name}</h3>
              {p.featured && (
                <span className="rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold">Most popular</span>
              )}
            </div>
            <p className={`mt-2 text-sm ${p.featured ? "text-white/60" : "text-ink-muted"}`}>{p.text}</p>
            <p className="mt-6">
              <span className="text-5xl font-extrabold tracking-tight">{p.price}</span>
              <span className={`ml-2 text-sm ${p.featured ? "text-white/60" : "text-ink-muted"}`}>{p.period}</span>
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {p.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <Check size={18} className={p.featured ? "text-brand-400" : "text-brand-600"} />
                  {f}
                </li>
              ))}
            </ul>
            <Link
              href="/contact#appointment"
              className={`mt-10 w-full ${p.featured ? "btn-primary" : "btn-outline"}`}
            >
              Get started
            </Link>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Pricing;

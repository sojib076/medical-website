import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import AppointmentForm from "@/components/sections/AppointmentForm";
import PageHeader from "@/components/sections/PageHeader";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Everwell or book an appointment online.",
};

const contacts = [
  { icon: Phone, title: "Call us", value: site.phone, href: `tel:${site.phone}` },
  { icon: Mail, title: "Email us", value: site.email, href: `mailto:${site.email}` },
  { icon: MapPin, title: "Visit us", value: site.address },
  { icon: Clock, title: "Opening hours", value: site.hours },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        crumb="Contact"
        title="We're here to help"
        text="Book an appointment, ask a question or just say hello — we usually reply within a few hours."
      />
      <section id="appointment" className="section scroll-mt-24 pt-4 lg:pt-8">
        <div className="container grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div className="space-y-4">
            {contacts.map(({ icon: Icon, title, value, href }) => (
              <div key={title} className="flex items-center gap-5 rounded-3xl border border-ink/[0.07] p-6">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <Icon size={24} />
                </span>
                <div>
                  <p className="text-sm text-ink-muted">{title}</p>
                  {href ? (
                    <a href={href} className="font-semibold hover:text-brand-700">{value}</a>
                  ) : (
                    <p className="font-semibold">{value}</p>
                  )}
                </div>
              </div>
            ))}
            <div className="rounded-3xl bg-coral/10 p-6">
              <p className="font-bold text-coral">Medical emergency?</p>
              <p className="mt-1 text-sm text-ink-soft">
                Call our 24/7 line on <a href={`tel:${site.emergency}`} className="font-semibold text-ink">{site.emergency}</a>.
              </p>
            </div>
          </div>
          <AppointmentForm />
        </div>
      </section>
    </>
  );
}

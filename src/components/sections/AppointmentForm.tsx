"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { services } from "@/lib/site";

const AppointmentForm = () => {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div className="card flex flex-col items-center p-12 text-center">
        <CheckCircle2 size={56} className="text-brand-600" />
        <h3 className="mt-5 text-2xl font-bold">Request received</h3>
        <p className="mt-2 max-w-sm text-ink-soft">
          Thanks! Our team will call you within one working day to confirm your appointment.
        </p>
        <button onClick={() => setSent(false)} className="btn-outline mt-8">
          Book another
        </button>
      </div>
    );
  }

  return (
    <form
      className="card grid gap-5 p-8 sm:grid-cols-2 lg:p-10"
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
    >
      <div className="sm:col-span-2">
        <h3 className="text-2xl font-bold">Book an appointment</h3>
        <p className="mt-1 text-ink-soft">Fill in the form and we&apos;ll confirm by phone.</p>
      </div>
      <label className="space-y-2 text-sm font-medium">
        Full name
        <input required className="field" placeholder="Jane Doe" />
      </label>
      <label className="space-y-2 text-sm font-medium">
        Phone
        <input required type="tel" className="field" placeholder="+1 (555) 000-0000" />
      </label>
      <label className="space-y-2 text-sm font-medium">
        Email
        <input type="email" className="field" placeholder="you@example.com" />
      </label>
      <label className="space-y-2 text-sm font-medium">
        Preferred date
        <input required type="date" className="field" />
      </label>
      <label className="space-y-2 text-sm font-medium sm:col-span-2">
        Department
        <select required className="field" defaultValue="">
          <option value="" disabled>
            Select a department
          </option>
          {services.map((s) => (
            <option key={s.title}>{s.title}</option>
          ))}
        </select>
      </label>
      <label className="space-y-2 text-sm font-medium sm:col-span-2">
        Message <span className="text-ink-muted">(optional)</span>
        <textarea rows={4} className="field resize-none" placeholder="Tell us briefly how we can help" />
      </label>
      <button type="submit" className="btn-primary py-3.5 text-base sm:col-span-2">
        Request appointment
      </button>
    </form>
  );
};

export default AppointmentForm;

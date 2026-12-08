import SectionHeading from "./SectionHeading";
import { doctors } from "@/lib/site";

const Doctors = () => (
  <section className="section bg-surface">
    <div className="container">
      <SectionHeading
        eyebrow="Our specialists"
        title="Meet the doctors behind your care"
        text="Experienced, approachable and focused on what matters to you."
      />
      <div className="mt-14 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {doctors.map((d) => (
          <div key={d.name} className="card p-4 text-center sm:p-6 transition hover:-translate-y-1">
            <div className={`mx-auto grid aspect-square w-full place-items-center rounded-2xl bg-gradient-to-br ${d.tone}`}>
              <span className="text-3xl font-extrabold text-white/90 sm:text-5xl">{d.initials}</span>
            </div>
            <h3 className="mt-4 font-bold sm:text-lg">{d.name}</h3>
            <p className="text-sm text-brand-700">{d.role}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Doctors;

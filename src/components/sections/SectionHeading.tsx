type Props = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "center" | "left";
  light?: boolean;
};

const SectionHeading = ({ eyebrow, title, text, align = "center", light = false }: Props) => (
  <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-xl"}>
    <span
      className={`inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${
        light ? "bg-white/10 text-brand-200" : "bg-brand-50 text-brand-700"
      }`}
    >
      {eyebrow}
    </span>
    <h2
      className={`mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15] ${
        light ? "text-white" : "text-ink"
      }`}
    >
      {title}
    </h2>
    {text && <p className={`mt-4 text-lg ${light ? "text-white/70" : "text-ink-soft"}`}>{text}</p>}
  </div>
);

export default SectionHeading;

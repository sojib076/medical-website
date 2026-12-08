import Link from "next/link";
import { ChevronRight } from "lucide-react";

const PageHeader = ({ title, text, crumb }: { title: string; text: string; crumb: string }) => (
  <section className="relative overflow-hidden bg-gradient-to-b from-brand-50/80 to-white">
    <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-brand-200/40 blur-3xl" />
    <div className="container relative py-20 text-center lg:py-24">
      <nav className="flex items-center justify-center gap-1.5 text-sm text-ink-muted">
        <Link href="/" className="hover:text-brand-700">Home</Link>
        <ChevronRight size={14} />
        <span className="font-medium text-brand-700">{crumb}</span>
      </nav>
      <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">{text}</p>
    </div>
  </section>
);

export default PageHeader;

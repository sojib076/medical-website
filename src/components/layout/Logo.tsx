import Link from "next/link";

const Logo = ({ light = false }: { light?: boolean }) => (
  <Link href="/" className="flex items-center gap-2.5" aria-label="Everwell home">
    <span className="relative grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-brand-400 to-brand-700 shadow-lg shadow-brand-600/30">
      <span className="absolute h-5 w-1.5 rounded-full bg-white" />
      <span className="absolute h-1.5 w-5 rounded-full bg-white" />
    </span>
    <span className={`text-xl font-extrabold tracking-tight ${light ? "text-white" : "text-ink"}`}>
      Everwell
    </span>
  </Link>
);

export default Logo;

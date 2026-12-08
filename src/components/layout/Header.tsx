"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import Logo from "./Logo";
import { navLinks, site } from "@/lib/site";

const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <header
      className={`sticky top-0 z-50 transition-all ${
        scrolled ? "border-b border-ink/5 bg-white/85 backdrop-blur-lg" : "bg-white"
      }`}
    >
      <div className="container flex h-20 items-center justify-between">
        <Logo />

        <nav className="hidden items-center gap-1 rounded-full bg-surface p-1.5 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                isActive(link.path) ? "bg-white text-ink shadow-sm" : "text-ink-soft hover:text-ink"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href={`tel:${site.phone}`} className="hidden items-center gap-2 text-sm font-semibold lg:flex">
            <Phone size={16} className="text-brand-600" />
            {site.phone}
          </a>
          <Link href="/contact#appointment" className="btn-primary">
            Book a visit
          </Link>
        </div>

        <button className="rounded-xl p-2 md:hidden" aria-label="Open menu" onClick={() => setOpen(true)}>
          <Menu size={26} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm transition-opacity md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-dvh w-[85%] max-w-sm flex-col bg-white p-6 shadow-2xl transition-transform duration-300 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button aria-label="Close menu" onClick={() => setOpen(false)} className="rounded-xl p-2">
            <X size={24} />
          </button>
        </div>
        <nav className="mt-10 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              href={link.path}
              className={`rounded-2xl px-4 py-3.5 text-lg font-semibold transition ${
                isActive(link.path) ? "bg-brand-50 text-brand-700" : "hover:bg-surface"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="mt-auto space-y-3">
          <a href={`tel:${site.phone}`} className="btn-outline w-full">
            <Phone size={16} /> {site.phone}
          </a>
          <Link href="/contact#appointment" className="btn-primary w-full">
            Book a visit
          </Link>
        </div>
      </aside>
    </header>
  );
};

export default Header;

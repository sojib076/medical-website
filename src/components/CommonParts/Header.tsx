"use client";

import { Clock, Mail, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BsInstagram, BsYoutube } from "react-icons/bs";
import { FaFacebookF } from "react-icons/fa";

const routes = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: BsYoutube, label: "YouTube" },
  { icon: BsInstagram, label: "Instagram" },
];

const Logo = ({ light = false }: { light?: boolean }) => (
  <Link href="/" className="flex items-center gap-2">
    <span className="grid h-10 w-10 place-items-center rounded-xl bg-primaryown text-xl font-bold text-white">
      +
    </span>
    <span className={`text-2xl font-bold tracking-tight ${light ? "text-white" : "text-secondary-200"}`}>
      Ever<span className="text-primaryown">well</span>
    </span>
  </Link>
);

const Header = () => {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (path: string) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <header className="sticky top-0 z-50">
      {/* Top bar */}
      <div className="hidden bg-secondary-200 text-[14px] text-white/90 md:block">
        <div className="container mx-auto flex items-center justify-between px-4 py-2.5">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <Clock size={15} className="text-secondary-100" />
              Mon – Sat: 08:00am – 09:00pm
            </span>
            <span className="h-4 w-px bg-white/20" />
            <span className="flex items-center gap-2">
              <Phone size={15} className="text-secondary-100" />
              +91 1234567890
            </span>
            <span className="h-4 w-px bg-white/20" />
            <span className="flex items-center gap-2">
              <Mail size={15} className="text-secondary-100" />
              hello@everwell.health
            </span>
          </div>
          <div className="flex items-center gap-2">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-7 w-7 place-items-center rounded-full bg-white/10 transition hover:bg-secondary-100"
              >
                <Icon size={13} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main nav */}
      <nav
        className={`border-b bg-white/90 backdrop-blur transition-shadow ${
          scrolled ? "shadow-md" : "shadow-none"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-4 py-4">
          <Logo />

          <ul className="hidden items-center gap-1 text-[15px] font-medium md:flex">
            {routes.map((route) => (
              <li key={route.path}>
                <Link
                  href={route.path}
                  className={`rounded-full px-5 py-2 transition-colors ${
                    isActive(route.path)
                      ? "bg-primaryown/10 text-primaryown"
                      : "text-secondary-200 hover:text-primaryown"
                  }`}
                >
                  {route.name}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="hidden rounded-full bg-primaryown px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-primaryown/30 transition hover:-translate-y-0.5 hover:shadow-xl md:inline-block"
          >
            Book Appointment
          </Link>

          <button
            className="rounded-lg p-2 text-secondary-200 md:hidden"
            aria-label="Open menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={26} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />
      <aside
        className={`fixed right-0 top-0 z-50 flex h-full w-4/5 max-w-sm flex-col bg-secondary-200 p-6 text-white transition-transform duration-500 md:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-10 flex items-center justify-between">
          <Logo light />
          <button aria-label="Close menu" onClick={() => setOpen(false)}>
            <X size={26} />
          </button>
        </div>
        <ul className="flex flex-col gap-2 text-lg font-medium">
          {routes.map((route) => (
            <li key={route.path}>
              <Link
                href={route.path}
                className={`block rounded-lg px-4 py-3 transition ${
                  isActive(route.path) ? "bg-primaryown" : "hover:bg-white/10"
                }`}
              >
                {route.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="mt-auto rounded-full bg-primaryown px-6 py-3 text-center font-semibold"
        >
          Book Appointment
        </Link>
      </aside>
    </header>
  );
};

export default Header;

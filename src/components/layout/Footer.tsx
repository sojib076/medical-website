import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaXTwitter } from "react-icons/fa6";
import Logo from "./Logo";
import { navLinks, services, site } from "@/lib/site";

const socials = [
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaInstagram, label: "Instagram" },
  { icon: FaXTwitter, label: "X" },
  { icon: FaLinkedinIn, label: "LinkedIn" },
];

const Footer = () => (
  <footer className="bg-ink text-white/70">
    <div className="container grid gap-12 py-20 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
      <div>
        <Logo light />
        <p className="mt-5 max-w-xs text-sm leading-relaxed">
          Compassionate, modern healthcare for every stage of life — all under one roof.
        </p>
        <div className="mt-6 flex gap-2.5">
          {socials.map(({ icon: Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/10 transition hover:border-brand-500 hover:bg-brand-600 hover:text-white"
            >
              <Icon size={14} />
            </a>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Company</h3>
        <ul className="space-y-3 text-sm">
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link href={link.path} className="transition hover:text-brand-300">
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Services</h3>
        <ul className="space-y-3 text-sm">
          {services.slice(0, 5).map((s) => (
            <li key={s.title}>
              <Link href="/services" className="transition hover:text-brand-300">
                {s.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="mb-5 text-sm font-semibold uppercase tracking-wider text-white">Get in touch</h3>
        <ul className="space-y-4 text-sm">
          {[
            { icon: MapPin, text: site.address },
            { icon: Phone, text: site.phone },
            { icon: Mail, text: site.email },
            { icon: Clock, text: site.hours },
          ].map(({ icon: Icon, text }) => (
            <li key={text} className="flex gap-3">
              <Icon size={18} className="shrink-0 text-brand-400" />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="border-t border-white/10">
      <div className="container flex flex-col items-center justify-between gap-3 py-6 text-sm sm:flex-row">
        <p>&copy; {new Date().getFullYear()} Everwell. All rights reserved.</p>
        <p>Built by Sojib Das</p>
      </div>
    </div>
  </footer>
);

export default Footer;

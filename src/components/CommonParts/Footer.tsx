import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone, Send } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

const quickLinks = [
  { name: "About Us", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
  { name: "FAQ's", path: "/about" },
];

const socials = [
  { icon: FaTwitter, label: "Twitter" },
  { icon: FaFacebookF, label: "Facebook" },
  { icon: FaLinkedinIn, label: "LinkedIn" },
  { icon: FaInstagram, label: "Instagram" },
];

const Footer = () => {
  return (
    <footer className="bg-secondary-200 text-white/80">
      <div className="container mx-auto grid gap-12 px-4 py-20 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Ever<span className="text-primaryown">well</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed">
            Trusted by 5M+ patients. Quality care with a human touch.
          </p>
          <form className="mt-6 flex overflow-hidden rounded-full bg-white/10">
            <input
              type="email"
              placeholder="Your email"
              aria-label="Email address"
              className="w-full bg-transparent px-5 py-3 text-sm text-white placeholder:text-white/50 outline-none"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="grid place-items-center bg-primaryown px-5 transition hover:bg-primaryown/80"
            >
              <Send size={16} />
            </button>
          </form>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">About Us</h3>
          <p className="text-sm leading-relaxed">
            We combine experienced medical professionals with modern technology to
            deliver care you can rely on.
          </p>
          <div className="mt-6 flex gap-3">
            {socials.map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-primaryown"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link href={link.path} className="transition hover:pl-1 hover:text-secondary-100">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Contact Us</h3>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="shrink-0 text-secondary-100" />
              Obere Haltenstrasse, Lugaggia, Switzerland - 6953
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="shrink-0 text-secondary-100" />
              hello@everwell.health
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="shrink-0 text-secondary-100" />
              +410 123 456 789
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex items-center justify-between px-4 py-6 text-sm">
          <p>&copy; {new Date().getFullYear()} Sojib Das. All rights reserved.</p>
          <a
            href="#"
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full bg-primaryown text-white transition hover:-translate-y-1"
          >
            <ArrowUp size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

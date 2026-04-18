import Link from "next/link";
import { FaPhone } from "react-icons/fa";

const PHONE = "6973058823";
const PHONE_HREF = `tel:+30${PHONE.replace(/\s/g, "")}`;

const navItems = [
  { href: "#services", label: "Υπηρεσίες" },
  { href: "#why", label: "Γιατί εμάς" },
  { href: "#about", label: "Σχετικά" },
  { href: "#gallery", label: "Φωτογραφίες" },
  { href: "#testimonials", label: "Αξιολογήσεις" },
  { href: "#contact", label: "Επικοινωνία" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-navy-100 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-lg font-bold tracking-tight text-navy-900">
          ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ
        </Link>
        <nav aria-label="Κύρια πλοήγηση">
          <ul className="flex flex-wrap items-center gap-1 sm:gap-2">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-sm font-medium text-navy-700 transition hover:bg-navy-50 hover:text-navy-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={PHONE_HREF}
          className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
        >
          <FaPhone className="h-4 w-4" aria-hidden />
          {PHONE}
        </a>
      </div>
    </header>
  );
}

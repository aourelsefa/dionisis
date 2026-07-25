import Link from "next/link";

import { mapsSearchUrl, NAP } from "lib/nap";

const quickLinks = [
  { href: "/yphresies", label: "Υπηρεσίες" },
  { href: "/synergates", label: "Συνεργάτες" },
  { href: "/#why", label: "Γιατί εμάς" },
  { href: "/#gallery", label: "Φωτογραφίες" },
  { href: "/epikoinonia", label: "Επικοινωνία" },
];

const serviceLinks = [
  { href: "/yphresies/amesh-apokatastash-ydraulikwn-vlavwn", label: "Άμεση αποκατάσταση βλαβών" },
  { href: "/yphresies/entopismos-epidiorthwsh-diarrown", label: "Εντοπισμός διαρροών" },
  { href: "/yphresies/hliakoi-thermosifwnes-egkatastash-episkeyh", label: "Ηλιακοί θερμοσίφωνες" },
  { href: "/yphresies/anakainiseis-mpaniou-loytrou", label: "Ανακαινίσεις μπάνιου" },
];

const partnerLinks = [
  { href: "/synergates/hlektrologika", label: "Ηλεκτρολογικά – Aldo" },
  { href: "/synergates/anakainiseis-mereimetia", label: "Ανακαινίσεις – Θοδωρής" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-100 bg-white text-navy-700">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="text-lg font-extrabold tracking-tight text-navy-900">
              {NAP.brand}
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-navy-600">
              Υδραυλικές εργασίες στην Αθήνα με βάση στους Αμπελόκηπους. Από έκτακτες βλάβες και διαρροές έως ηλιακούς
              θερμοσίφωνες, συνδέσεις ΕΥΔΑΠ και ανακαινίσεις μπάνιου.
            </p>

            <div className="mt-6 grid gap-3 text-sm">
              <a href={NAP.phoneHref} className="inline-flex items-center gap-2 font-semibold text-navy-900 hover:underline">
                Τηλ. {NAP.phoneDisplay}
              </a>
              <a
                href={mapsSearchUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-navy-700 hover:underline"
              >
                {NAP.addressLine} (Άνοιγμα στον χάρτη)
              </a>
              <p className="text-navy-600">Ωράριο: Δευ–Παρ 08:00–20:00 · Σάβ 08:00–15:00</p>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-sm font-bold tracking-wide text-navy-900">Γρήγορο μενού</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-navy-700 hover:text-navy-900 hover:underline">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold tracking-wide text-navy-900">Δημοφιλείς υπηρεσίες</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {serviceLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-navy-700 hover:text-navy-900 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a href="/yphresies" className="text-sm font-semibold text-navy-900 hover:underline">
                  Όλες οι υπηρεσίες →
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-sm font-bold tracking-wide text-navy-900">Συνεργάτες</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {partnerLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-navy-700 hover:text-navy-900 hover:underline">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a href="/synergates" className="text-sm font-semibold text-navy-900 hover:underline">
                  Όλοι οι συνεργάτες →
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-navy-100 pt-6 text-sm text-navy-600 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
            <p>
              © {currentYear} {NAP.brand} · Υδραυλικός Αθήνα
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              <Link href="/privacy" className="hover:text-navy-900 hover:underline">
                Πολιτική Απορρήτου
              </Link>
              <Link href="/cookies" className="hover:text-navy-900 hover:underline">
                Πολιτική Cookies
              </Link>
            </div>
          </div>
          <p className="text-navy-600">
            Developed by <span aria-hidden>♥</span> from{" "}
            <a href="https://sefaweb.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-navy-900 hover:underline">
              SEFAWEB
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

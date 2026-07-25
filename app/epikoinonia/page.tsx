import type { Metadata } from "next";

import Header from "components/Header";
import Footer from "components/Footer";
import ContactSection from "components/ContactSection";
import ServiceAreasSection from "components/ServiceAreasSection";
import { NAP } from "lib/nap";

export const metadata: Metadata = {
  title: "Επικοινωνία – Υδραυλικός Αμπελόκηποι, Αθήνα | ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
  description: `Καλέστε τον υδραυλικό στους Αμπελόκηπους: ${NAP.phoneDisplay}. Διεύθυνση ${NAP.addressLine}. Ωράριο Δευ–Παρ 08:00–20:00, Σάβ 08:00–15:00.`,
  alternates: { canonical: "/epikoinonia" },
  openGraph: {
    title: "Επικοινωνία – Υδραυλικός Αμπελόκηποι | ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
    description: `Τηλ. ${NAP.phoneDisplay} · ${NAP.addressLine}`,
    locale: "el_GR",
    type: "website",
    url: "/epikoinonia",
    images: [{ url: "/hero.jpg" }],
  },
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <section className="border-b border-navy-100 py-10 sm:py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-sm text-navy-600">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <a href="/" className="hover:underline">
                    Αρχική
                  </a>
                </li>
                <li aria-hidden className="text-navy-400">
                  /
                </li>
                <li className="font-medium text-navy-900">Επικοινωνία</li>
              </ol>
            </nav>
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Επικοινωνία – Υδραυλικός Αμπελόκηποι, Αθήνα
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-navy-700">
              Επικοινωνήστε με τον {NAP.brand} για ραντεβού, εκτίμηση ή έκτακτη ανάγκη. Εξυπηρετούμε Αμπελόκηπους και
              ευρύτερη Αθήνα.
            </p>
          </div>
        </section>
        <ContactSection showPageLink={false} showHeading={false} />
        <ServiceAreasSection />
      </main>
      <Footer />
    </div>
  );
}

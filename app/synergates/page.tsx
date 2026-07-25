import type { Metadata } from "next";
import Link from "next/link";
import { FaPhone } from "react-icons/fa";

import Header from "components/Header";
import Footer from "components/Footer";
import { PARTNERS, partnerPhoneHref } from "lib/partners";

export const metadata: Metadata = {
  title: "Συνεργάτες | ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
  description:
    "Έμπιστοι εξωτερικοί συνεργάτες για ηλεκτρολογικά και ανακαινίσεις/μερεμέτια. Η επικοινωνία γίνεται απευθείας μαζί τους.",
  alternates: { canonical: "/synergates" },
  robots: { index: false, follow: true },
};

export default function PartnersIndexPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <section className="border-b border-navy-100 py-12 sm:py-16">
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
                <li className="font-medium text-navy-900">Συνεργάτες</li>
              </ol>
            </nav>
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Συνεργάτες</h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-navy-700">
              Για εργασίες εκτός υδραυλικού, συνεργαζόμαστε με αξιόπιστους εξωτερικούς επαγγελματίες. Δεν πρόκειται για
              υπηρεσίες του ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ — η επικοινωνία και η τιμολόγηση γίνονται απευθείας με τον συνεργάτη.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
            {PARTNERS.map((partner) => {
              const Icon = partner.icon;
              return (
                <article key={partner.slug} className="rounded-xl border border-navy-100 bg-white p-6 shadow-sm">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-navy-50 text-navy-800" aria-hidden>
                      <Icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h2 className="text-lg font-semibold text-navy-900">{partner.tradeTitle}</h2>
                      <p className="text-sm font-medium text-navy-700">{partner.name}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-navy-600">{partner.shortDescription}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      href={`/synergates/${partner.slug}`}
                      className="inline-flex rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
                    >
                      Περισσότερα
                    </Link>
                    <a
                      href={partnerPhoneHref(partner.phone)}
                      className="inline-flex items-center gap-2 rounded-lg border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-navy-50"
                    >
                      {partner.phone}
                      <FaPhone className="h-3.5 w-3.5" aria-hidden />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

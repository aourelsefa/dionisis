import type { Metadata } from "next";

import Header from "components/Header";
import Footer from "components/Footer";
import ServiceCard from "components/ServiceCard";
import { SERVICES } from "lib/services";

export const metadata: Metadata = {
  title: "Υδραυλικές υπηρεσίες στην Αθήνα | ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
  description:
    "Όλες οι υδραυλικές υπηρεσίες στην Αθήνα: βλάβες, διαρροές, ηλιακοί θερμοσίφωνες, ΕΥΔΑΠ, ανακαινίσεις μπάνιου, συνδέσεις πλυντηρίων. Βάση στους Αμπελόκηπους.",
  alternates: { canonical: "/yphresies" },
  openGraph: {
    title: "Υδραυλικές υπηρεσίες στην Αθήνα | ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
    description: "Πλήρης κατάλογος υδραυλικών υπηρεσιών στην Αθήνα και στους Αμπελόκηπους.",
    locale: "el_GR",
    type: "website",
    url: "/yphresies",
    images: [{ url: "/hero.jpg" }],
  },
};

export default function ServicesIndexPage() {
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
                <li className="font-medium text-navy-900">Υπηρεσίες</li>
              </ol>
            </nav>
            <h1 className="mt-6 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Υδραυλικές υπηρεσίες στην Αθήνα
            </h1>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-navy-700">
              Από έκτακτες βλάβες και διαρροές έως ηλιακούς θερμοσίφωνες, συνδέσεις ΕΥΔΑΠ και ανακαινίσεις μπάνιου.
              Εξυπηρετούμε ιδιώτες και επιχειρήσεις με βάση στους Αμπελόκηπους και σε όλη την Αθήνα.
            </p>
          </div>
        </section>

        <section className="py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <ServiceCard
                  key={service.slug}
                  icon={service.icon}
                  title={service.title}
                  description={service.shortDescription}
                  href={`/yphresies/${service.slug}`}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

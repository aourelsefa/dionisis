import type { Metadata } from "next";

import Header from "components/Header";
import Footer from "components/Footer";

export const metadata: Metadata = {
  title: "Πολιτική Cookies | ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
  description: "Ενημέρωση για τη χρήση cookies και τεχνολογιών αποθήκευσης στο site ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  const updatedAt = "2026-07-25";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <section className="border-b border-navy-100 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Πολιτική Cookies</h1>
            <p className="mt-3 text-sm text-navy-600">Τελευταία ενημέρωση: {updatedAt}</p>
            <p className="mt-6 text-lg leading-relaxed text-navy-700">
              Το website χρησιμοποιεί τεχνολογίες αποθήκευσης (όπως cookies ή localStorage) για να λειτουργεί σωστά και να θυμάται τις
              επιλογές σας.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Απαραίτητα (Essential)</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Απαραίτητα για βασικές λειτουργίες. Στο παρόν site χρησιμοποιούμε αποθήκευση για να θυμόμαστε την επιλογή σας σχετικά
                  με τη συγκατάθεση.
                </p>
                <ul className="mt-4 list-disc pl-5 text-navy-700">
                  <li>
                    <span className="font-semibold">cookieConsent</span> (localStorage): αποθηκεύει την επιλογή “Αποδοχή” ή “Απόρριψη”
                    για την εμφάνιση του banner και για το αν επιτρέπεται ο ενσωματωμένος χάρτης.
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Προαιρετικά (τρίτα μέρη)</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Δεν χρησιμοποιούμε analytics ή marketing cookies αυτή τη στιγμή. Αν επιλέξετε «Αποδοχή» ή πατήσετε «Εμφάνιση
                  χάρτη», φορτώνεται ενσωματωμένο <span className="font-semibold">Google Maps</span>, το οποίο μπορεί να θέσει δικά
                  του cookies / να επεξεργαστεί τεχνικά δεδομένα σύμφωνα με την πολιτική της Google.
                </p>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Με «Απόρριψη» ο χάρτης δεν φορτώνει. Μπορείτε πάντα να ανοίξετε τη διεύθυνση σε νέο παράθυρο μέσω του συνδέσμου
                  «Άνοιγμα στο Google Maps».
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Πώς αλλάζετε την επιλογή σας</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Μπορείτε να καθαρίσετε τα δεδομένα ιστοτόπου από τον browser σας (cookies / site data). Έτσι θα εμφανιστεί ξανά το
                  banner συγκατάθεσης στην επόμενη επίσκεψη.
                </p>
              </section>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

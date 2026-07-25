import type { Metadata } from "next";

import Header from "components/Header";
import Footer from "components/Footer";

export const metadata: Metadata = {
  title: "Πολιτική Απορρήτου | ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
  description:
    "Πολιτική απορρήτου και ενημέρωση για την επεξεργασία προσωπικών δεδομένων (GDPR) για το site ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ.",
  robots: { index: true, follow: true },
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  const updatedAt = "2026-07-25";

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Header />
      <main className="flex-1">
        <section className="border-b border-navy-100 bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">Πολιτική Απορρήτου</h1>
            <p className="mt-3 text-sm text-navy-600">Τελευταία ενημέρωση: {updatedAt}</p>
            <p className="mt-6 text-lg leading-relaxed text-navy-700">
              Η παρούσα πολιτική εξηγεί πώς συλλέγουμε και επεξεργαζόμαστε προσωπικά δεδομένα όταν επισκέπτεστε το website μας ή όταν
              επικοινωνείτε μαζί μας για υδραυλικές υπηρεσίες στην Αθήνα.
            </p>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="space-y-10">
              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Υπεύθυνος Επεξεργασίας</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Υπεύθυνος επεξεργασίας για τα δεδομένα που συλλέγονται μέσω του παρόντος website είναι η επιχείρηση{" "}
                  <span className="font-semibold">ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ</span>.
                </p>
                <ul className="mt-4 list-disc pl-5 text-navy-700">
                  <li>Τηλέφωνο: 6973058823</li>
                  <li>Περιοχή: Αθήνα (Αμπελόκηποι & ευρύτερη περιοχή)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Ποια δεδομένα συλλέγουμε</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Δεν ζητάμε ευαίσθητα δεδομένα μέσω του website. Μπορεί να επεξεργαστούμε τα παρακάτω, ανάλογα με το πώς επικοινωνείτε
                  μαζί μας:
                </p>
                <ul className="mt-4 list-disc pl-5 text-navy-700">
                  <li>Στοιχεία επικοινωνίας (π.χ. τηλέφωνο), αν μας καλέσετε.</li>
                  <li>Περιγραφή βλάβης/αιτήματος και στοιχεία διεύθυνσης που μας δίνετε για ραντεβού.</li>
                  <li>Τεχνικά δεδομένα περιήγησης (π.χ. IP, user-agent) μέσω server logs για λόγους ασφάλειας/λειτουργίας.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Σκοποί & νομική βάση επεξεργασίας</h2>
                <ul className="mt-4 list-disc pl-5 text-navy-700">
                  <li>
                    <span className="font-semibold">Εξυπηρέτηση αιτήματος/ραντεβού</span> (άρθρο 6(1)(b) GDPR – εκτέλεση σύμβασης ή
                    προσυμβατικά μέτρα).
                  </li>
                  <li>
                    <span className="font-semibold">Νόμιμο συμφέρον</span> για ασφάλεια και ομαλή λειτουργία του website (άρθρο 6(1)(f)
                    GDPR).
                  </li>
                  <li>
                    <span className="font-semibold">Συγκατάθεση</span> για προαιρετικές τεχνολογίες τρίτων (π.χ. ενσωματωμένο Google
                    Maps) και για τυχόν μελλοντικά analytics cookies (άρθρο 6(1)(a) GDPR).
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Διαβιβάσεις & τρίτοι</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Δεν πουλάμε δεδομένα και δεν τα μοιραζόμαστε για διαφημιστικούς σκοπούς. Ενδέχεται να χρησιμοποιούνται τεχνικοί
                  πάροχοι φιλοξενίας/υποδομής για τη λειτουργία του website.
                </p>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Αν επιλέξετε «Αποδοχή» στο banner ή «Εμφάνιση χάρτη», φορτώνεται ενσωματωμένος χάρτης της{" "}
                  <span className="font-semibold">Google Maps</span>. Σε αυτή την περίπτωση η Google μπορεί να επεξεργαστεί τεχνικά
                  δεδομένα (π.χ. IP, στοιχεία συσκευής/περιήγησης) σύμφωνα με την πολιτική της. Τα δεδομένα ενδέχεται να διαβιβαστούν
                  εκτός ΕΟΧ υπό τους όρους της Google. Χωρίς συγκατάθεση ο χάρτης δεν φορτώνει· μπορείτε να ανοίξετε τη διεύθυνση σε
                  νέο παράθυρο μέσω συνδέσμου προς το Google Maps.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Διατήρηση δεδομένων</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Διατηρούμε τα δεδομένα μόνο για όσο χρειάζεται για τον σκοπό που συλλέχθηκαν ή για όσο απαιτείται από την ισχύουσα
                  νομοθεσία. Τα τεχνικά logs διατηρούνται για περιορισμένο χρονικό διάστημα για λόγους ασφάλειας/διάγνωσης. Η επιλογή
                  συγκατάθεσης cookies αποθηκεύεται τοπικά στον browser σας (localStorage).
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Τα δικαιώματά σας (GDPR)</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Έχετε δικαίωμα πρόσβασης, διόρθωσης, διαγραφής, περιορισμού, εναντίωσης και φορητότητας όπου εφαρμόζεται, καθώς και
                  δικαίωμα ανάκλησης συγκατάθεσης (όταν η επεξεργασία βασίζεται σε συγκατάθεση).
                </p>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Για αιτήματα σχετικά με τα δεδομένα σας, επικοινωνήστε μαζί μας στο{" "}
                  <a className="font-semibold text-navy-900 hover:underline" href="tel:+306973058823">
                    6973058823
                  </a>
                  . Έχετε επίσης δικαίωμα καταγγελίας στην Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold tracking-tight text-navy-900">Αλλαγές στην πολιτική</h2>
                <p className="mt-4 leading-relaxed text-navy-700">
                  Μπορεί να ενημερώνουμε την παρούσα πολιτική όταν αλλάζει το site ή ο τρόπος λειτουργίας του. Η ημερομηνία “Τελευταία
                  ενημέρωση” θα αλλάζει αντίστοιχα.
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

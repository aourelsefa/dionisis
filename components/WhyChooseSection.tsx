import { FaClock, FaHandshake, FaLeaf, FaShieldAlt, FaWrench } from "react-icons/fa";

const reasons = [
  {
    icon: FaClock,
    title: "Άμεση ανταπόκριση σε όλη την Αθήνα",
    text: "Οργανώνουμε επίσκεψη το συντομότερο, ειδικά σε επείγουσες περιπτώσεις.",
  },
  {
    icon: FaHandshake,
    title: "Επαγγελματισμός και συνέπεια",
    text: "Τηρούμε χρονοδιαγράμματα και δεσμεύσεις – χωρίς αόριστες υποσχέσεις.",
  },
  {
    icon: FaWrench,
    title: "Σύγχρονος εξοπλισμός",
    text: "Χρησιμοποιούμε εργαλεία και τεχνικές που εξασφαλίζουν ακρίβεια και διάρκεια.",
  },
  {
    icon: FaLeaf,
    title: "Προσεκτική και καθαρή εργασία",
    text: "Σεβόμαστε τον χώρο σας με προστασία επιφανειών και τακτοποίηση μετά την εργασία.",
  },
  {
    icon: FaShieldAlt,
    title: "Λύσεις με διάρκεια",
    text: "Στοχεύουμε σε επισκευές και εγκαταστάσεις που αντέχουν στον χρόνο, όχι σε προσωρινές διορθώσεις.",
  },
];

export default function WhyChooseSection() {
  return (
    <section id="why" className="scroll-mt-24 bg-navy-50/80 py-16 sm:py-20 lg:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="why-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Γιατί να μας επιλέξετε
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-navy-600">
          Ένας αξιόπιστος υδραυλικός στην Αθήνα συνδυάζει εμπειρία, σωστή διάγνωση και σεβασμό στο σπίτι ή την επιχείρησή
          σας.
        </p>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((item) => {
            const Icon = item.icon;
            return (
            <li
              key={item.title}
              className="flex gap-4 rounded-xl border border-navy-100 bg-white p-6 shadow-sm"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white" aria-hidden>
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">{item.text}</p>
              </div>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

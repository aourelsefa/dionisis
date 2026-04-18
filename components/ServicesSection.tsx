import {
  FaBolt,
  FaBurn,
  FaShower,
  FaTint,
  FaTools,
  FaWater,
  FaNetworkWired,
} from "react-icons/fa";
import ServiceCard from "./ServiceCard";

const services = [
  {
    icon: FaBolt,
    title: "Άμεση Αποκατάσταση Υδραυλικών Βλαβών",
    description: "Επέμβαση γρήγορα και με ασφάλεια για έκτακτα προβλήματα σε σωληνώσεις και εξαρτήματα.",
  },
  {
    icon: FaNetworkWired,
    title: "Σύνδεση με Δίκτυο ΕΥΔΑΠ",
    description: "Νόμιμες συνδέσεις και διαδικασίες με το δίκτυο ύδρευσης, με σωστή τεκμηρίωση.",
  },
  {
    icon: FaBurn,
    title: "Ηλιακοί Θερμοσίφωνες – Εγκατάσταση & Επισκευή",
    description: "Τοποθέτηση, συντήρηση και επισκευή ηλιακών συστημάτων για σταθερή απόδοση.",
  },
  {
    icon: FaTools,
    title: "Συνδέσεις Πλυντηρίων Ρούχων / Πιάτων",
    description: "Σωστή σύνδεση πλυντηρίων με αποχέτευση και παροχές, χωρίς διαρροές και κραδασμούς.",
  },
  {
    icon: FaShower,
    title: "Ανακαινίσεις Μπάνιου / Λουτρού",
    description: "Ολοκληρωμένες παρεμβάσεις για λειτουργικό και καθαρό αποτέλεσμα στο μπάνιο σας.",
  },
  {
    icon: FaWater,
    title: "Αλλαγή Μπαταριών Μπάνιου / Κουζίνας",
    description: "Αντικατάσταση μπαταριών και εξαρτημάτων με ποιοτικά υλικά και προσεκτική τοποθέτηση.",
  },
  {
    icon: FaTint,
    title: "Εντοπισμός & Επιδιόρθωση Διαρροών",
    description: "Εντοπισμός διαρροών και μόνιμες επισκευές ώστε να αποφύγετε φθορές και λογαριασμούς νερού.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="services-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="services-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Υπηρεσίες
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Πλήρης κάλυψη υδραυλικών αναγκών για κατοικίες και επαγγελματικούς χώρους στην Αθήνα – από την έκτακτη βλάβη
            έως την πλήρη ανακαίνιση.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}

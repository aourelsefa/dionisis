import Review from "./Review";

interface ReviewData {
  rating: number;
  title: string;
  content: string;
  author: string;
  designation: string;
}

const defaultReviews: ReviewData[] = [
  {
    rating: 5,
    title: "Γρήγορη επίσκεψη, καθαρή δουλειά",
    content:
      "Κάλεσα για διαρροή κάτω από τον νεροχύτη. Ήρθαν την ίδια μέρα, εντόπισαν το πρόβλημα αμέσως και έφυγα ήσυχος ότι δεν θα ξαναβρέξει. Συστήνω ανεπιφύλακτα για υδραυλικό στην Αθήνα.",
    author: "Δημήτρης Κ.",
    designation: "Κυψέλη",
  },
  {
    rating: 5,
    title: "Επαγγελματική εγκατάσταση πλυντηρίου",
    content:
      "Έκανα σύνδεση πλυντηρίου και αποχέτευση χωρίς προβλήματα. Εξήγησαν τι χρειάστηκε, κράτησαν τον χώρο καθαρό και η τιμή ήταν ειλικρινής από την αρχή.",
    author: "Μαρία Π.",
    designation: "Αμπελόκηποι",
  },
  {
    rating: 5,
    title: "Ηλιακός θερμοσίφωνας – άψογη δουλειά",
    content:
      "Αντικατάσταση ηλιακού με σωστή στήριξη και έλεγχο διαρροών. Φαίνεται ότι ξέρουν τη δουλειά τους και δεν κάνουν ημίμετρα. Θα τους ξανακαλέσω σίγουρα.",
    author: "Νίκος Β.",
    designation: "Πατήσια",
  },
];

export default function Reviews() {
  return (
    <section
      id="testimonials"
      className="scroll-mt-24 bg-navy-50/80 py-16 sm:py-20 lg:py-24"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="reviews-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Τι λένε οι πελάτες μας
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-navy-600">
          Ενδεικτικά σχόλια από πελάτες σε Αθήνα και Αμπελόκηπους. Για περισσότερες αξιολογήσεις, αναζητήστε μας στο Google.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {defaultReviews.map((review, index) => (
            <Review key={index} {...review} />
          ))}
        </div>
      </div>
    </section>
  );
}

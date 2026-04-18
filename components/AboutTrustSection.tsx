import { FaQuoteLeft } from "react-icons/fa";

export default function AboutTrustSection() {
  return (
    <section id="about" className="scroll-mt-24 border-y border-navy-100 bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="about-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="about-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Αξιοπιστία & επαγγελματισμός
        </h2>
        <div className="relative mt-10 max-w-3xl rounded-2xl border border-navy-100 bg-navy-50/50 p-8 sm:p-10">
          <FaQuoteLeft className="absolute left-6 top-6 h-8 w-8 text-navy-200 sm:left-8 sm:top-8" aria-hidden />
          <blockquote className="relative pt-8 sm:pt-4">
            <p className="text-lg leading-relaxed text-navy-800">
              Εργαζόμαστε πάντα με συνέπεια, έμφαση στη λεπτομέρεια και σεβασμό στον χώρο σας. Στόχος μας είναι να
              προσφέρουμε αξιόπιστες και μόνιμες λύσεις, είτε πρόκειται για μια απλή βλάβη είτε για μια πλήρη
              εγκατάσταση.
            </p>
          </blockquote>
        </div>
      </div>
    </section>
  );
}

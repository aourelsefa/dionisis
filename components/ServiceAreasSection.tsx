import { NAP } from "lib/nap";

export default function ServiceAreasSection() {
  const areasText = NAP.areas.join(", ");

  return (
    <section
      id="areas"
      className="scroll-mt-24 border-t border-navy-100 bg-white py-16 sm:py-20 lg:py-24"
      aria-labelledby="areas-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2 id="areas-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Περιοχές εξυπηρέτησης
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Βασιζόμαστε στους Αμπελόκηπους και εξυπηρετούμε ιδιώτες και επιχειρήσεις σε όλη την Αθήνα και τα κοντινά
            προάστια. Ενδεικτικά καλύπτουμε: {areasText} και ευρύτερη περιοχή κατόπιν συνεννόησης.
          </p>
          <p className="mt-4 text-base leading-relaxed text-navy-600">
            Για ραντεβού ή εκτίμηση, καλέστε στο{" "}
            <a href={NAP.phoneHref} className="font-semibold text-navy-900 hover:underline">
              {NAP.phoneDisplay}
            </a>{" "}
            ή δείτε τη σελίδα{" "}
            <a href="/epikoinonia" className="font-semibold text-navy-900 hover:underline">
              Επικοινωνία
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

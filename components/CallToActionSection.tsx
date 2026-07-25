import Link from "next/link";
import { FaPhone } from "react-icons/fa";

import { NAP } from "lib/nap";

export default function CallToActionSection() {
  return (
    <section className="bg-navy-900 py-16 sm:py-20" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Χρειάζεστε υδραυλικό στην Αθήνα;
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-100">
          Επικοινωνήστε μαζί μας για εκτίμηση και ραντεβού. Εντός ωραρίου εξυπηρετούμε άμεσα όπου είναι εφικτό· εκτός
          ωραρίου κατόπιν τηλεφωνικής συνεννόησης.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={NAP.phoneHref}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50 sm:w-auto"
          >
            <FaPhone className="h-5 w-5" aria-hidden />
            Κάλεσε: {NAP.phoneDisplay}
          </a>
          <Link
            href="/epikoinonia"
            className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white/80 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
          >
            Στοιχεία επικοινωνίας
          </Link>
        </div>
      </div>
    </section>
  );
}

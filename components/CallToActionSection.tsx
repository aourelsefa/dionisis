import Link from "next/link";
import { FaPhone } from "react-icons/fa";

const PHONE = "6973058823";
const PHONE_HREF = `tel:+30${PHONE.replace(/\s/g, "")}`;

export default function CallToActionSection() {
  return (
    <section className="bg-navy-900 py-16 sm:py-20" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <h2 id="cta-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Χρειάζεστε υδραυλικό άμεσα;
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-navy-100">
          Επικοινωνήστε μαζί μας για άμεση εξυπηρέτηση και επαγγελματική εκτίμηση.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href={PHONE_HREF}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-8 py-3.5 text-base font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50 sm:w-auto"
          >
            <FaPhone className="h-5 w-5" aria-hidden />
            Κάλεσε: {PHONE}
          </a>
          <Link
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-lg border-2 border-white/80 px-8 py-3.5 text-base font-semibold text-white transition hover:bg-white/10 sm:w-auto"
          >
            Στοιχεία επικοινωνίας
          </Link>
        </div>
      </div>
    </section>
  );
}

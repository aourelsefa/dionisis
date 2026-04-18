import { FaClock, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

const PHONE = "6973058823";
const PHONE_HREF = `tel:+30${PHONE.replace(/\s/g, "")}`;
const MAPS_QUERY = encodeURIComponent("Τρικάλων 35, Αμπελόκηποι, Αθήνα");
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${MAPS_QUERY}`;

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="contact-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
          Επικοινωνία
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-navy-600">
          Καλέστε για ραντεβού ή εκτίμηση. Υδραυλικός στην Αθήνα – Αμπελόκηποι και ευρύτερη περιοχή.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="space-y-8">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white" aria-hidden>
                <FaPhone className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900">Τηλέφωνο</h3>
                <a href={PHONE_HREF} className="mt-1 inline-block text-lg font-medium text-navy-800 hover:underline">
                  {PHONE}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-100 text-navy-900" aria-hidden>
                <FaMapMarkerAlt className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900">Διεύθυνση</h3>
                <p className="mt-1 text-navy-700">Τρικάλων 35, Αμπελόκηποι</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-100 text-navy-900" aria-hidden>
                <FaClock className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900">Ωράριο</h3>
                <ul className="mt-2 space-y-1 text-navy-700">
                  <li>Δευτέρα – Παρασκευή: 08:00 – 20:00</li>
                  <li>Σάββατο: 08:00 – 15:00</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-navy-200 bg-navy-50 shadow-inner">
            <div className="aspect-[4/3] w-full bg-gradient-to-br from-navy-100 to-navy-200">
              <iframe
                title="Χάρτης – Τρικάλων 35, Αμπελόκηποι (Google Maps)"
                src={`https://maps.google.com/maps?q=${MAPS_QUERY}&output=embed`}
                className="h-full w-full border-0 grayscale-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy-200 bg-white px-4 py-3">
              <p className="text-sm text-navy-600">Προβολή στον χάρτη</p>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-semibold text-navy-900 hover:underline"
              >
                Άνοιγμα στο Google Maps
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

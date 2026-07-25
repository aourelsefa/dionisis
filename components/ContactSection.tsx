"use client";

import { useEffect, useState } from "react";
import { FaClock, FaMapMarkerAlt, FaPhone } from "react-icons/fa";

import { CONSENT_CHANGE_EVENT, readConsent, writeConsent, type ConsentValue } from "lib/consent";
import { mapsEmbedUrl, mapsSearchUrl, NAP } from "lib/nap";

type ContactSectionProps = {
  showPageLink?: boolean;
  /** When false, skip H2/intro (used on /epikoinonia which already has the page title). */
  showHeading?: boolean;
};

export default function ContactSection({ showPageLink = true, showHeading = true }: ContactSectionProps) {
  const [consent, setConsent] = useState<ConsentValue | null>(null);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    const current = readConsent();
    setConsent(current);
    if (current === "accepted") setShowMap(true);

    function onConsentChange(event: Event) {
      const detail = (event as CustomEvent<ConsentValue>).detail;
      setConsent(detail);
      setShowMap(detail === "accepted");
    }

    window.addEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
  }, []);

  function enableMap() {
    writeConsent("accepted");
    setConsent("accepted");
    setShowMap(true);
  }

  return (
    <section
      id="contact"
      className={`scroll-mt-24 bg-white ${showHeading ? "py-16 sm:py-20 lg:py-24" : "pb-16 sm:pb-20 lg:pb-24 pt-4"}`}
      aria-labelledby={showHeading ? "contact-heading" : undefined}
      aria-label={showHeading ? undefined : "Στοιχεία επικοινωνίας"}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {showHeading ? (
          <>
            <h2 id="contact-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
              Επικοινωνία – Υδραυλικός Αμπελόκηποι
            </h2>
            <p className="mt-4 max-w-2xl text-lg text-navy-600">
              Καλέστε για ραντεβού ή εκτίμηση. Υδραυλικός στην Αθήνα με βάση στους Αμπελόκηπους και ευρύτερη περιοχή.
              {showPageLink ? (
                <>
                  {" "}
                  <a href="/epikoinonia" className="font-semibold text-navy-900 hover:underline">
                    Πλήρης σελίδα επικοινωνίας
                  </a>
                </>
              ) : null}
            </p>
          </>
        ) : null}

        <div className={`${showHeading ? "mt-12" : ""} grid gap-10 lg:grid-cols-2 lg:items-start`}>
          <div className="space-y-8">
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-white" aria-hidden>
                <FaPhone className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900">Τηλέφωνο</h3>
                <a href={NAP.phoneHref} className="mt-1 inline-block text-lg font-medium text-navy-800 hover:underline">
                  {NAP.phoneDisplay}
                </a>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-100 text-navy-900" aria-hidden>
                <FaMapMarkerAlt className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900">Διεύθυνση</h3>
                <p className="mt-1 text-navy-700">{NAP.addressLine}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-navy-100 text-navy-900" aria-hidden>
                <FaClock className="h-5 w-5" />
              </span>
              <div>
                <h3 className="font-semibold text-navy-900">Ωράριο</h3>
                <ul className="mt-2 space-y-1 text-navy-700">
                  <li>{NAP.hoursWeekday}</li>
                  <li>{NAP.hoursSaturday}</li>
                </ul>
                <p className="mt-2 text-sm text-navy-600">{NAP.hoursNote}</p>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-navy-200 bg-navy-50 shadow-inner">
            <div className="relative aspect-[4/3] w-full bg-gradient-to-br from-navy-100 to-navy-200">
              {showMap && consent === "accepted" ? (
                <iframe
                  title={`Χάρτης – ${NAP.addressFull} (Google Maps)`}
                  src={mapsEmbedUrl()}
                  className="h-full w-full border-0 grayscale-[20%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
                  <p className="text-sm leading-relaxed text-navy-700">
                    Ο ενσωματωμένος χάρτης φορτώνει υπηρεσίες της Google. Εμφανίζεται μόνο αν αποδεχτείτε τα προαιρετικά cookies /
                    τρίτα μέρη.
                  </p>
                  <button
                    type="button"
                    onClick={enableMap}
                    className="inline-flex items-center justify-center rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-navy-800"
                  >
                    Εμφάνιση χάρτη
                  </button>
                </div>
              )}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-navy-200 bg-white px-4 py-3">
              <p className="text-sm text-navy-600">{NAP.addressLine}</p>
              <a
                href={mapsSearchUrl()}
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

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { CONSENT_CHANGE_EVENT, readConsent, writeConsent, type ConsentValue } from "lib/consent";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(readConsent() === null);

    function onConsentChange() {
      setVisible(false);
    }

    window.addEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
  }, []);

  function choose(value: ConsentValue) {
    writeConsent(value);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-white">Cookies & Προσωπικά δεδομένα</p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">
            Χρησιμοποιούμε απαραίτητη αποθήκευση για τη λειτουργία του site. Με «Αποδοχή» επιτρέπετε προαιρετικά τρίτα μέρη (π.χ.
            ενσωματωμένο Google Maps). Με «Απόρριψη» ο χάρτης δεν φορτώνει· μπορείτε πάντα να ανοίξετε τη διεύθυνση σε νέο παράθυρο.{" "}
            <Link href="/privacy" className="font-semibold text-white hover:underline">
              Απορρήτου
            </Link>
            {" · "}
            <Link href="/cookies" className="font-semibold text-white hover:underline">
              Cookies
            </Link>
          </p>
        </div>

        <div className="flex gap-2 sm:shrink-0">
          <button
            type="button"
            onClick={() => choose("rejected")}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/10 sm:flex-none"
          >
            Απόρριψη
          </button>
          <button
            type="button"
            onClick={() => choose("accepted")}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-white/90 sm:flex-none"
          >
            Αποδοχή
          </button>
        </div>
      </div>
    </div>
  );
}

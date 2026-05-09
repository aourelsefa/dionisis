"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type ConsentValue = "accepted" | "rejected";

const STORAGE_KEY = "cookieConsent";

function readConsent(): ConsentValue | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (value === "accepted" || value === "rejected") return value;
    return null;
  } catch {
    return null;
  }
}

function writeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // ignore
  }
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const existing = readConsent();
    setVisible(existing === null);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] border-t border-white/10 bg-black/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-white">Cookies & Προσωπικά δεδομένα</p>
          <p className="mt-1 text-sm leading-relaxed text-white/70">
            Χρησιμοποιούμε μόνο τα απολύτως απαραίτητα cookies για τη σωστή λειτουργία του site. Προαιρετικά cookies (π.χ. analytics)
            θα ενεργοποιηθούν μόνο αν δώσετε συγκατάθεση.
            {" "}
            <Link href="/privacy" className="font-semibold text-white hover:underline">
              Πολιτική Απορρήτου
            </Link>
            {" "}
            ·{" "}
            <Link href="/cookies" className="font-semibold text-white hover:underline">
              Πολιτική Cookies
            </Link>
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => {
              writeConsent("rejected");
              setVisible(false);
            }}
            className="inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Απόρριψη
          </button>
          <button
            type="button"
            onClick={() => {
              writeConsent("accepted");
              setVisible(false);
            }}
            className="inline-flex items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
          >
            Αποδοχή
          </button>
        </div>
      </div>
    </div>
  );
}


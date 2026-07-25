export type ConsentValue = "accepted" | "rejected";

export const CONSENT_STORAGE_KEY = "cookieConsent";
export const CONSENT_CHANGE_EVENT = "cookie-consent-change";

export function readConsent(): ConsentValue | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "accepted" || value === "rejected") return value;
    return null;
  } catch {
    return null;
  }
}

export function writeConsent(value: ConsentValue) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGE_EVENT, { detail: value }));
  } catch {
    // ignore
  }
}

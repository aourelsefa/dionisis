import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import "styles/globals.css";
import CookieConsent from "components/CookieConsent";
import { getSiteUrl } from "lib/site";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin", "greek"],
  display: "swap",
  variable: "--font-roboto",
});

const siteUrl = getSiteUrl();

const title = "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ | Υδραυλικός στην Αθήνα – Άμεση Εξυπηρέτηση";
const description =
  "Εξειδικευμένος υδραυλικός στην Αθήνα. Αποκατάσταση βλαβών, διαρροές, ηλιακοί θερμοσίφωνες, σύνδεση ΕΥΔΑΠ, ανακαινίσεις μπάνιου. Τρικάλων 35, Αμπελόκηποι. Κλείστε ραντεβού.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "υδραυλικός Αθήνα",
    "υδραυλικές εργασίες",
    "αποκατάσταση βλαβών",
    "διαρροές",
    "ΕΥΔΑΠ",
    "ηλιακός θερμοσίφωνας",
    "Αμπελόκηποι",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ | Υδραυλικός στην Αθήνα",
    description: "Άμεση εξυπηρέτηση και επαγγελματικές υδραυλικές λύσεις σε όλη την Αθήνα.",
    locale: "el_GR",
    type: "website",
    url: "/",
    siteName: "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
    images: [{ url: "/hero.jpg", alt: "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ – υδραυλικές εργασίες στην Αθήνα" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ | Υδραυλικός στην Αθήνα",
    description: "Άμεση εξυπηρέτηση και επαγγελματικές υδραυλικές λύσεις σε όλη την Αθήνα.",
    images: ["/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el" className={roboto.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className={`${roboto.className} min-h-screen overflow-x-hidden bg-white text-navy-900 antialiased`}>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}

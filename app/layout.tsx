import type { Metadata } from "next";
import { Roboto } from "next/font/google";

import "styles/globals.css";
import CookieConsent from "components/CookieConsent";

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin", "greek"],
  display: "swap",
  variable: "--font-roboto",
});

export const metadata: Metadata = {
  title: "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ | Υδραυλικός στην Αθήνα – Άμεση Εξυπηρέτηση",
  description:
    "Εξειδικευμένος υδραυλικός στην Αθήνα. Αποκατάσταση βλαβών, διαρροές, ηλιακοί θερμοσίφωνες, σύνδεση ΕΥΔΑΠ, ανακαινίσεις μπάνιου. Τρικάλων 35, Αμπελόκηποι. Κλείστε ραντεβού.",
  keywords: [
    "υδραυλικός Αθήνα",
    "υδραυλικές εργασίες",
    "αποκατάσταση βλαβών",
    "διαρροές",
    "ΕΥΔΑΠ",
    "ηλιακός θερμοσίφωνας",
    "Αμπελόκηποι",
  ],
  openGraph: {
    title: "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ | Υδραυλικός στην Αθήνα",
    description: "Άμεση εξυπηρέτηση και επαγγελματικές υδραυλικές λύσεις σε όλη την Αθήνα.",
    locale: "el_GR",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="el" className={roboto.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className={`${roboto.className} bg-white text-navy-900 min-h-screen antialiased`}>
        {children}
        <CookieConsent />
      </body>
    </html>
  );
}

import { NAP } from "lib/nap";
import { getSiteUrl } from "lib/site";

export default function LocalBusinessJsonLd() {
  const siteUrl = getSiteUrl();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    "@id": `${siteUrl}/#business`,
    name: NAP.brand,
    description:
      "Εξειδικευμένος υδραυλικός στην Αθήνα με βάση στους Αμπελόκηπους. Αποκατάσταση βλαβών, διαρροές, ηλιακοί θερμοσίφωνες, σύνδεση ΕΥΔΑΠ, ανακαινίσεις μπάνιου.",
    url: siteUrl,
    telephone: NAP.phoneE164,
    image: `${siteUrl}/hero.jpg`,
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(NAP.mapsQuery)}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${NAP.streetAddress}, ${NAP.neighborhood}`,
      addressLocality: NAP.city,
      addressRegion: "Αττική",
      addressCountry: NAP.country,
    },
    areaServed: NAP.areas.map((name) => ({
      "@type": "Place",
      name,
    })),
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "20:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "15:00",
      },
    ],
    priceRange: "€€",
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
  );
}

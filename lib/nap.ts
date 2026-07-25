export const NAP = {
  brand: "ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ",
  phoneDisplay: "6973058823",
  phoneHref: "tel:+306973058823",
  phoneE164: "+306973058823",
  streetAddress: "Τρικάλων 35",
  neighborhood: "Αμπελόκηποι",
  city: "Αθήνα",
  country: "GR",
  addressLine: "Τρικάλων 35, Αμπελόκηποι",
  addressFull: "Τρικάλων 35, Αμπελόκηποι, Αθήνα",
  hoursWeekday: "Δευτέρα – Παρασκευή: 08:00 – 20:00",
  hoursSaturday: "Σάββατο: 08:00 – 15:00",
  hoursNote: "Επείγοντα εκτός ωραρίου: κατόπιν τηλεφωνικής συνεννόησης.",
  areas: [
    "Αμπελόκηποι",
    "Κυψέλη",
    "Πατήσια",
    "Γκύζη",
    "Ζωγράφου",
    "Παγκράτι",
    "Γαλάτσι",
    "Χολαργός",
  ] as const,
  mapsQuery: "Τρικάλων 35, Αμπελόκηποι, Αθήνα",
} as const;

export function mapsSearchUrl(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(NAP.mapsQuery)}`;
}

export function mapsEmbedUrl(): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(NAP.mapsQuery)}&output=embed`;
}

import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaRegClipboard } from "react-icons/fa";

const PHONE = "6973058823";
const PHONE_HREF = `tel:+30${PHONE.replace(/\s/g, "")}`;

const HERO_IMAGE = "/hero.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-navy-900/20" aria-labelledby="hero-heading">
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Υδραυλικές εγκαταστάσεις και χώροι μπάνιου – ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ"
          fill
          priority
          className="object-cover object-[50%_22%]"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/92 via-navy-900/85 to-navy-900/70" aria-hidden />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <p className="mb-3 text-sm font-medium uppercase tracking-wider text-white/90">ΜΕΡΑΚΛΗΣ ΥΔΡΑΥΛΙΚΟΣ</p>
        <h1
          id="hero-heading"
          className="max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white drop-shadow-sm sm:text-4xl md:text-5xl"
        >
          Υδραυλικός στην Αθήνα – Αμπελόκηποι & ευρύτερη περιοχή
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/95 sm:text-xl">
          Η ομάδα μας προσφέρει εξειδικευμένες υδραυλικές υπηρεσίες σε ιδιώτες και επιχειρήσεις στην Αθήνα, με βάση τους
          Αμπελόκηπους, καλύπτοντας υπεύθυνα κάθε σας ανάγκη.
        </p>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-white/85">
          Συνδυάζουμε το προσωπικό μεράκι του έμπειρου τεχνικού με σύγχρονο εξοπλισμό, προσφέροντας οριστικές λύσεις σε
          κάθε υδραυλικό πρόβλημα. Για επείγοντα εντός και εκτός ωραρίου, επικοινωνήστε τηλεφωνικά.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-base font-semibold text-navy-900 shadow-md transition hover:bg-navy-50"
          >
            Κάλεσε Τώρα
            <FaPhone className="h-5 w-5" aria-hidden />
          </a>
          <Link
            href="/epikoinonia"
            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white/90 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <FaRegClipboard className="h-5 w-5" aria-hidden />
            Ζητήστε Εκτίμηση
          </Link>
        </div>
      </div>
    </section>
  );
}

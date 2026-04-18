import Image from "next/image";
import { galleryCaptionAt, getGalleryImagePaths } from "lib/getGalleryImages";

export default async function GallerySection() {
  const gallerySrcs = getGalleryImagePaths();

  return (
    <section id="gallery" className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-24" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="gallery-heading" className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Φωτογραφίες
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-navy-600">
            Ενδεικτικές εικόνες από μπάνια, κουζίνες και επαγγελματικές παρεμβάσεις – καθαρές γραμμές και προσεγμένη
            τοποθέτηση.
          </p>
        </div>

        {gallerySrcs.length === 0 ? (
          <p className="mt-12 rounded-xl border border-dashed border-navy-200 bg-navy-50/50 px-6 py-10 text-center text-navy-600">
            Δεν βρέθηκαν επιπλέον φωτογραφίες στον φάκελο <code className="rounded bg-white px-1.5 py-0.5 text-sm">public</code>.
            Προσθέστε αρχεία εικόνας (π.χ. .jpg, .png) – το <span className="font-medium">hero.jpg</span> χρησιμοποιείται μόνο στην κορυφή της σελίδας.
          </p>
        ) : (
          <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gallerySrcs.map((src, index) => {
              const caption = galleryCaptionAt(index);
              const alt = `Φωτογραφία υδραυλικών εργασιών – ${caption}`;
              return (
                <li
                  key={src}
                  className="group overflow-hidden rounded-xl border border-navy-100 bg-navy-50 shadow-sm transition hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden">
                    <Image
                      src={src}
                      alt={alt}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <p className="border-t border-navy-100 bg-white px-4 py-3 text-sm font-medium text-navy-800">{caption}</p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

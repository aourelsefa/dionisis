import GalleryCarousel from "components/GalleryCarousel";
import { getFrontPageImagePaths } from "lib/getGalleryImages";

export default async function GallerySection() {
  const gallerySrcs = getFrontPageImagePaths();
  const images = gallerySrcs.map((src, index) => ({
    src,
    alt: `Φωτογραφία εργασιών ${index + 1}`,
  }));

  return (
    <section id="gallery" className="scroll-mt-24 bg-black py-16 sm:py-20 lg:py-24" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="gallery-heading" className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Φωτογραφίες
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/70">
            Ενδεικτικές εικόνες από μπάνια, κουζίνες και επαγγελματικές παρεμβάσεις – καθαρές γραμμές και προσεγμένη
            τοποθέτηση.
          </p>
        </div>

        {gallerySrcs.length === 0 ? (
          <p className="mt-12 rounded-xl border border-dashed border-white/20 bg-white/5 px-6 py-10 text-center text-white/70">
            Δεν βρέθηκαν φωτογραφίες στον φάκελο{" "}
            <code className="rounded bg-white/10 px-1.5 py-0.5 text-sm text-white">public/fp</code>.
            Προσθέστε αρχεία εικόνας (π.χ. .jpg, .png, .webp).
          </p>
        ) : (
          <GalleryCarousel images={images} />
        )}
      </div>
    </section>
  );
}

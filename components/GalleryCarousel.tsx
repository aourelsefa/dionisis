"use client";

import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { useCallback, useEffect, useMemo, useState } from "react";

type GalleryImage = {
  src: string;
  alt: string;
};

function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

export default function GalleryCarousel({ images }: { images: GalleryImage[] }) {
  const length = images.length;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    containScroll: "trimSnaps",
    dragFree: false,
    slidesToScroll: 1,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const canSlide = length > 1;
  const showPeeks = length >= 4;

  const goPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const goNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  function openModal(index: number) {
    setModalIndex(index);
  }

  function closeModal() {
    setModalIndex(null);
  }

  function goModalPrev() {
    if (modalIndex === null) return;
    setModalIndex(wrapIndex(modalIndex - 1, length));
  }

  function goModalNext() {
    if (modalIndex === null) return;
    setModalIndex(wrapIndex(modalIndex + 1, length));
  }

  useEffect(() => {
    if (modalIndex === null) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") closeModal();
      if (event.key === "ArrowLeft") goModalPrev();
      if (event.key === "ArrowRight") goModalNext();
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalIndex, length]);

  if (length === 0) {
    return null;
  }

  const renderedSlides = useMemo(() => {
    // If there are fewer than 4 images, duplicate them so the layout
    // (2 full + peeks) still feels consistent and loop works smoothly.
    if (length >= 4) return images;
    const out: GalleryImage[] = [];
    for (let i = 0; i < Math.max(4, length * 2); i += 1) {
      out.push(images[i % length]);
    }
    return out;
  }, [images, length]);

  return (
    <div className="mt-12">
      <div className="relative">
        <button
          type="button"
          onClick={goPrev}
          disabled={!canSlide}
          aria-label="Προηγούμενη φωτογραφία"
          className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-black/50 p-3 text-white shadow-sm backdrop-blur transition hover:bg-black/70 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span aria-hidden>‹</span>
        </button>

        <div
          ref={emblaRef}
          className="overflow-hidden"
          style={{
            WebkitMaskImage: "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
            maskImage: "linear-gradient(90deg, transparent 0%, black 12%, black 88%, transparent 100%)",
          }}
        >
          <div className="-ml-4 flex touch-pan-y">
            {renderedSlides.map((img, index) => {
              // With loop enabled and duplication for small sets,
              // "selected" should stay visually centered.
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={`${img.src}-${index}`}
                  className="pl-4"
                  style={{
                    flex: "0 0 auto",
                    width: "min(520px, 44vw)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => openModal(wrapIndex(index, images.length))}
                    className={[
                      "group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5",
                      "aspect-[4/3] shadow-sm transition",
                      isSelected ? "opacity-100" : showPeeks ? "opacity-60 hover:opacity-90" : "opacity-100",
                    ].join(" ")}
                  >
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      className="object-cover transition duration-300 group-hover:scale-[1.02]"
                      sizes="(max-width: 640px) 92vw, 44vw"
                      priority={index < 2}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={goNext}
          disabled={!canSlide}
          aria-label="Επόμενη φωτογραφία"
          className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/15 bg-black/50 p-3 text-white shadow-sm backdrop-blur transition hover:bg-black/70 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <span aria-hidden>›</span>
        </button>
      </div>

      {modalIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Προβολή φωτογραφίας"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative w-full max-w-6xl">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
              <Image src={images[modalIndex].src} alt={images[modalIndex].alt} fill className="object-contain" sizes="100vw" />
            </div>

            <button
              type="button"
              onClick={closeModal}
              aria-label="Κλείσιμο"
              className="absolute -top-3 right-0 rounded-full border border-white/15 bg-black/60 px-4 py-2 text-sm font-medium text-white backdrop-blur transition hover:bg-black/80"
            >
              Κλείσιμο
            </button>

            {length > 1 && (
              <>
                <button
                  type="button"
                  onClick={goModalPrev}
                  aria-label="Προηγούμενη"
                  className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-3 text-white backdrop-blur transition hover:bg-black/80"
                >
                  <span aria-hidden>‹</span>
                </button>
                <button
                  type="button"
                  onClick={goModalNext}
                  aria-label="Επόμενη"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-white/15 bg-black/60 p-3 text-white backdrop-blur transition hover:bg-black/80"
                >
                  <span aria-hidden>›</span>
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}


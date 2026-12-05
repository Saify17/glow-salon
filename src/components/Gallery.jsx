import { useCallback, useEffect, useState } from "react";
import { GALLERY } from "../assets/images";
import Reveal from "./Reveal";

// G1 FINAL (Saify, 2026-12-05) — masonry: CSS columns, mixed aspect
// ratios in the same order as the G1 mockup, caption overlay on hover.
const GALLERY_ASPECTS = [
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-square",
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[4/3]",
];
const GALLERY_CAPTIONS = [
  "The Studio",
  "Styling Chairs",
  "Tools of the Trade",
  "Makeup Bar",
  "Spa Corner",
  "Bridal Details",
];

export default function Gallery({ onBook }) {
  const [lightbox, setLightbox] = useState(null); // index or null

  const close = useCallback(() => setLightbox(null), []);
  const step = useCallback(
    (dir) => {
      setLightbox((i) => (i === null ? i : (i + dir + GALLERY.length) % GALLERY.length));
    },
    []
  );

  useEffect(() => {
    if (lightbox === null) return;
    function onKey(e) {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, close, step]);

  return (
    <section id="gallery" className="bg-gradient-brand-soft mx-auto max-w-6xl scroll-mt-24 rounded-[2.5rem] px-3 py-14 sm:px-6">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
          Take a look around
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
          Inside Glow Salon
        </h2>
        <p className="mt-2 max-w-2xl text-stone-600">
          A clean, calm studio with professional equipment — tap any photo to
          see it bigger.
        </p>
      </Reveal>

      <div className="mt-6 columns-2 gap-4 md:columns-3">
        {GALLERY.map((g, i) => (
          <Reveal key={g.alt} delay={(i % 3) * 90} className="mb-4 break-inside-avoid">
            <button
              onClick={() => setLightbox(i)}
              className="group block w-full overflow-hidden rounded-[20px] shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-500/15 focus:outline-none focus:ring-2 focus:ring-brand-400"
              aria-label={`View photo: ${g.alt}`}
            >
              <span className="relative block overflow-hidden">
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  className={`${GALLERY_ASPECTS[i]} w-full object-cover transition duration-500 group-hover:scale-110`}
                />
                <span className="absolute inset-0 flex items-end bg-gradient-to-t from-brand-900/80 via-brand-900/0 to-transparent p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                  <span className="text-left text-white">
                    <span className="block font-display text-lg font-bold">
                      {GALLERY_CAPTIONS[i]}
                    </span>
                    <span className="text-xs text-white/80">Tap to see bigger</span>
                  </span>
                </span>
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <button
          onClick={onBook}
          className="bg-gradient-brand mt-4 flex w-full flex-col items-start justify-between gap-3 rounded-3xl p-6 text-left text-white shadow-md transition duration-300 hover:-translate-y-0.5 hover:shadow-xl sm:flex-row sm:items-center"
        >
          <span>
            <span className="block font-display text-2xl font-bold leading-snug">
              Come see it in person
            </span>
            <span className="mt-1 block text-sm leading-relaxed text-brand-100">
              Book any service and experience the studio yourself.
            </span>
          </span>
          <span className="shrink-0 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 transition duration-300 hover:scale-105">
            Book a visit →
          </span>
        </button>
      </Reveal>

      {/* lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 backdrop-blur-sm"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-label={GALLERY[lightbox].alt}
        >
          <button
            onClick={close}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/25"
            aria-label="Close"
          >
            ✕
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/25"
            aria-label="Previous photo"
          >
            ←
          </button>
          <figure
            className="max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY[lightbox].src}
              alt={GALLERY[lightbox].alt}
              className="max-h-[78vh] w-full rounded-3xl object-contain shadow-2xl"
            />
            <figcaption className="mt-3 text-center text-sm text-white/85">
              {GALLERY[lightbox].alt} · {lightbox + 1} of {GALLERY.length}
            </figcaption>
          </figure>
          <button
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-xl text-white transition hover:bg-white/25"
            aria-label="Next photo"
          >
            →
          </button>
        </div>
      )}
    </section>
  );
}

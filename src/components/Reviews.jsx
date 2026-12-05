import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "../data/services";
import Reveal from "./Reveal";
import reviewAyesha from "../assets/avatars/review-ayesha.webp";
import reviewFatima from "../assets/avatars/review-fatima.webp";
import reviewSana from "../assets/avatars/review-sana.webp";

function Stars({ rating }) {
  return (
    <span className="text-amber-400" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      {"☆".repeat(5 - rating)}
    </span>
  );
}

// Reviewer photos (Saify's pick) — only 3 reviewers have photos;
// Mahnoor and Hira keep their gradient monogram.
const REVIEWER_PHOTOS = {
  "Ayesha Khan": reviewAyesha,
  "Fatima Malik": reviewFatima,
  "Sana Ahmed": reviewSana,
};

// Distinct gradient monogram per reviewer — fallback where no photo exists.
const AVATAR_GRADIENTS = [
  "linear-gradient(135deg,#9d174d,#831843)",
  "linear-gradient(135deg,#be185d,#6b1236)",
  "linear-gradient(135deg,#b08d57,#96703f)",
  "linear-gradient(135deg,#44403c,#1c1917)",
  "linear-gradient(135deg,#831843,#b08d57)",
];

function initials(name) {
  return name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function Reviews() {
  const avg = (
    REVIEWS.reduce((sum, r) => sum + r.rating, 0) / REVIEWS.length
  ).toFixed(1);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    if (paused) return;
    timer.current = setInterval(() => {
      setIndex((i) => (i + 1) % REVIEWS.length);
    }, 5000);
    return () => clearInterval(timer.current);
  }, [paused]);

  const current = REVIEWS[index];

  return (
    <section
      id="reviews"
      className="mx-auto max-w-6xl scroll-mt-24 px-3 py-14 sm:px-6"
    >
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
              Client love
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
              What our clients say
            </h2>
            <p className="mt-2 text-stone-600">
              {avg} out of 5 — from {REVIEWS.length} recent reviews.
            </p>
          </div>
          <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700 ring-1 ring-amber-100">
            ★ {avg} average rating
          </span>
        </div>
      </Reveal>

      <Reveal delay={100}>
        <div
          className="relative mt-6 overflow-hidden rounded-[2rem] border border-brand-100 bg-white p-6 shadow-lg shadow-brand-500/5 sm:p-10"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <span className="text-gradient pointer-events-none absolute -top-4 right-6 font-display text-[10rem] font-bold leading-none opacity-15 select-none" aria-hidden="true">
            &rdquo;
          </span>
          <div key={index} className="relative">
            <Stars rating={current.rating} />
            <blockquote className="mt-4 max-w-3xl font-display text-xl font-medium leading-relaxed text-stone-800 sm:text-2xl">
              &ldquo;{current.text}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              {REVIEWER_PHOTOS[current.name] ? (
                <img
                  src={REVIEWER_PHOTOS[current.name]}
                  alt={current.name}
                  className="h-12 w-12 rounded-full object-cover shadow-md"
                />
              ) : (
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-full text-base font-bold text-white shadow-md"
                  style={{ background: AVATAR_GRADIENTS[index % AVATAR_GRADIENTS.length] }}
                  aria-hidden="true"
                >
                  {initials(current.name)}
                </span>
              )}
              <span>
                <span className="block text-sm font-semibold text-stone-900">
                  {current.name}
                </span>
                <span className="block text-xs text-stone-500">
                  {current.service} · {current.date}
                </span>
              </span>
            </figcaption>
          </div>

          <div className="relative mt-8 flex items-center justify-between gap-3">
            <div className="flex gap-2">
              {REVIEWS.map((r, i) => (
                <button
                  key={r.name}
                  onClick={() => setIndex(i)}
                  aria-label={`Show review by ${r.name}`}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    i === index
                      ? "w-8 bg-gradient-brand"
                      : "w-2.5 bg-brand-200 hover:bg-brand-300"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setIndex((index - 1 + REVIEWS.length) % REVIEWS.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-white text-stone-700 shadow-sm transition hover:border-brand-400 hover:text-brand-700"
                aria-label="Previous review"
              >
                ←
              </button>
              <button
                onClick={() => setIndex((index + 1) % REVIEWS.length)}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-200 bg-white text-stone-700 shadow-sm transition hover:border-brand-400 hover:text-brand-700"
                aria-label="Next review"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={160}>
        <div className="bg-gradient-brand mt-5 flex flex-col items-start justify-between gap-3 rounded-3xl p-6 text-white shadow-md sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-2xl font-bold leading-snug">
              Loved your visit?
            </p>
            <p className="mt-1 text-sm leading-relaxed text-brand-100">
              Leave us a review after your appointment — it helps other
              clients find us, and it means the world to our team.
            </p>
          </div>
          <p className="shrink-0 text-sm font-semibold">
            Thank you for glowing with us ✨
          </p>
        </div>
      </Reveal>
    </section>
  );
}

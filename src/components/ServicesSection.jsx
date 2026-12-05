import { useState } from "react";
import { CATEGORIES, SERVICES, formatPrice } from "../data/services";
import { IMAGES, SERVICE_IMAGES } from "../assets/images";
import Reveal from "./Reveal";

// E1 FINAL (Saify, 2026-12-05) — frosted-glass cards floating over a soft
// salon-photo section background. D1 horizontal card shape (photo left,
// content right), 2×2 grid. HARD RULES: all cards equal height; title,
// description, price and Book button at the SAME vertical position on every
// card (flex column, footer pinned bottom with margin-top auto).
export default function ServicesSection({ onBookService }) {
  const [category, setCategory] = useState("All");
  const visible =
    category === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === category);

  return (
    <section id="services" className="relative scroll-mt-24 overflow-hidden">
      {/* soft salon-photo section background under a cream veil */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={IMAGES.heroSalon}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-blush/85" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            What we do
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
            Services &amp; Prices
          </h2>
          <p className="mt-2 max-w-2xl text-stone-600">
            Transparent prices, no hidden charges. Every service has its own
            photo — pick a service and book your slot in under a minute.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-6 flex flex-wrap gap-2">
            {["All", ...CATEGORIES].map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition duration-300 ${
                  category === c
                    ? "bg-gradient-brand text-white shadow-md shadow-brand-500/30"
                    : "border border-stone-300 bg-white/80 text-stone-700 backdrop-blur hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {visible.map((s, i) => {
            const img = SERVICE_IMAGES[s.id];
            return (
              <Reveal key={s.id} delay={(i % 2) * 90}>
                <article className="glass-card group flex h-full flex-col overflow-hidden rounded-3xl transition duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-brand-500/20 sm:flex-row">
                  <div className="relative h-44 w-full shrink-0 overflow-hidden sm:h-auto sm:w-[210px]">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                    />
                    <span className="absolute right-2.5 top-2.5 rounded-full bg-stone-900/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                      ⏱ {s.durationMin} min
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col p-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-brand-600">
                      {s.category}
                    </span>
                    <h3 className="mt-1.5 min-h-[52px] font-display text-[21px] font-bold leading-[1.25] text-stone-900 transition group-hover:text-brand-700">
                      {s.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600">
                      {s.description}
                    </p>
                    <div className="mt-4 flex items-center justify-between border-t border-stone-900/10 pt-4">
                      <span className="text-gradient font-display text-[22px] font-bold">
                        {formatPrice(s.price)}
                      </span>
                      <button
                        onClick={() => onBookService(s.id)}
                        className="bg-gradient-brand whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-500/30 transition duration-300 hover:scale-105"
                      >
                        Book →
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

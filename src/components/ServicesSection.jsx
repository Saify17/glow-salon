import { useState } from "react";
import { CATEGORIES, SERVICES, formatPrice } from "../data/services";
import { SERVICE_IMAGES } from "../assets/images";
import Reveal from "./Reveal";

export default function ServicesSection({ onBookService }) {
  const [category, setCategory] = useState("All");
  const visible =
    category === "All"
      ? SERVICES
      : SERVICES.filter((s) => s.category === category);

  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6">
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
                  : "border border-stone-300 bg-white text-stone-700 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-sm"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Reveal>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((s, i) => {
          const img = SERVICE_IMAGES[s.id];
          return (
            <Reveal key={s.id} delay={(i % 3) * 90}>
              <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200/80 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10">
                <div className="relative overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.alt}
                    loading="lazy"
                    className="h-44 w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-brand-700 shadow-sm backdrop-blur">
                    {s.category}
                  </span>
                  <span className="absolute bottom-3 right-3 rounded-full bg-stone-900/75 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
                    ⏱ {s.durationMin} min
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-xl font-bold text-stone-900 transition group-hover:text-brand-700">
                    {s.name}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-stone-600">
                    {s.description}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-stone-100 pt-4">
                    <span className="text-gradient font-display text-xl font-bold">
                      {formatPrice(s.price)}
                    </span>
                    <button
                      onClick={() => onBookService(s.id)}
                      className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-brand-600"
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
    </section>
  );
}

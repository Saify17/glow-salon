import { useEffect, useRef, useState } from "react";
import { SALON } from "../lib/config";
import { getBookedTimes, toISODate } from "../lib/bookings";
import { IMAGES } from "../assets/images";

function Sparkle({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 0c.9 6.6 5.4 11.1 12 12-6.6.9-11.1 5.4-12 12-.9-6.6-5.4-11.1-12-12C6.6 11.1 11.1 6.6 12 0z" />
    </svg>
  );
}

export default function Hero({ onBook }) {
  const [slotsLeft, setSlotsLeft] = useState(null);
  const [isOpenToday, setIsOpenToday] = useState(true);
  const visualRef = useRef(null);
  const blobRef = useRef(null);

  // "Today's availability" — slots left today (booked slots come from localStorage).
  useEffect(() => {
    const today = new Date();
    if (today.getDay() === SALON.hours.closedDay) {
      setIsOpenToday(false);
      setSlotsLeft(0);
      return;
    }
    getBookedTimes(toISODate(today)).then((booked) => {
      setSlotsLeft(10 - booked.length);
    });
  }, []);

  // Gentle scroll parallax on the decorative blobs (subtle, rAF-throttled).
  useEffect(() => {
    let raf = 0;
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        if (blobRef.current) {
          blobRef.current.style.transform = `translateY(${y * 0.06}px)`;
        }
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Slight 3D tilt on the hero photo when the mouse moves over it.
  function handleTilt(e) {
    const el = visualRef.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${px * 6}deg) rotateX(${py * -6}deg)`;
  }
  function resetTilt() {
    const el = visualRef.current;
    if (el) el.style.transform = "perspective(1100px) rotateY(0deg) rotateX(0deg)";
  }

  return (
    <section className="relative overflow-hidden">
      {/* soft warm blobs behind everything */}
      <div ref={blobRef} className="blob-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-20 top-24 h-64 w-64 rounded-full bg-brand-200/40 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-72 w-72 rounded-full bg-gold-300/25 blur-3xl" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 md:grid-cols-2 md:gap-8 md:pt-20 lg:gap-14">
        {/* ── Left: copy — vertically centred against the visual ── */}
        <div className="text-center md:text-left">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white/80 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur">
            <span className="text-amber-400">★</span> 4.9 rated · 2,500+ happy clients
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] text-stone-900 sm:text-6xl lg:text-7xl">
            Look good.
            <br />
            <span className="font-feel text-gold-gradient">Feel amazing.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-base leading-relaxed text-stone-600 sm:text-lg md:mx-0">
            Hair, skin, nails and bridal — done by expert hands in the heart
            of {SALON.city}. Book online in under a minute and confirm
            instantly on WhatsApp.
          </p>

          {/* availability pill */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 md:justify-start">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold shadow-sm ${
                isOpenToday
                  ? "bg-green-50 text-green-700 ring-1 ring-green-200"
                  : "bg-stone-100 text-stone-600 ring-1 ring-stone-200"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isOpenToday ? "animate-pulse bg-green-500" : "bg-stone-400"
                }`}
              />
              {isOpenToday
                ? slotsLeft === null
                  ? "Open today · checking slots…"
                  : slotsLeft > 0
                    ? `Open today · ${slotsLeft} slots left`
                    : "Open today · fully booked"
                : "Closed today (Sunday) · opens tomorrow"}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-stone-700 shadow-sm ring-1 ring-brand-100 backdrop-blur">
              ⏰ {SALON.hours.open} – {SALON.hours.close}
            </span>
          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
            <button
              onClick={onBook}
              className="bg-gradient-brand rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/30 transition duration-300 hover:scale-[1.04] hover:shadow-xl hover:shadow-brand-500/40 active:scale-95"
            >
              Book an Appointment →
            </button>
            <a
              href="#services"
              className="rounded-full border border-brand-200 bg-white/90 px-7 py-3.5 text-sm font-semibold text-stone-800 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-md"
            >
              View Services &amp; Prices
            </a>
          </div>

          {/* stats row — S8 sample style: plain numbers, no boxes */}
          <div className="mx-auto mt-9 flex max-w-md items-start justify-between gap-3 text-center md:mx-0 md:justify-start md:gap-10 md:text-left">
            {[
              ["14+", "Services"],
              ["2,500+", "Happy clients"],
              ["4.9 ★", "Average rating"],
            ].map(([num, label]) => (
              <div key={label}>
                <p className="text-gradient font-display text-2xl font-bold sm:text-[28px]">
                  {num}
                </p>
                <p className="mt-0.5 text-xs font-medium text-stone-500">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: S8 fanned photo collage (Saify's pick) — three real photos
              with white polaroid borders + captions, fanned over each other on
              the cream background. No shape, no arch, no feather — the fan IS
              the hero. The v4 floating rating + combo cards are gone (the S8
              sample has neither; the combo offer still lives in Services). ── */}
        <div className="relative mx-auto w-full max-w-md md:max-w-none">
          {/* fanned collage with subtle 3D tilt */}
          <div
            ref={visualRef}
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
            className="relative h-[480px] transition-transform duration-300 ease-out will-change-transform sm:h-[540px] md:h-[580px]"
          >
            {/* The Studio — main interior photo, back of the fan */}
            <figure className="absolute right-0 top-0 w-[68%] -rotate-2 rounded-sm border-[6px] border-white bg-white pb-8 shadow-2xl shadow-stone-900/20 transition duration-500 hover:rotate-0 hover:scale-[1.02]">
              <img
                src={IMAGES.heroSalon}
                alt="Inside Glow Salon — gold-framed mirrors, styling chairs and product shelves"
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="absolute bottom-2 left-0 right-0 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                The Studio
              </figcaption>
            </figure>

            {/* Facials — overlapping top-right */}
            <figure className="absolute right-0 top-[22%] w-[46%] rotate-[5deg] rounded-sm border-[6px] border-white bg-white pb-8 shadow-2xl shadow-stone-900/20 transition duration-500 hover:rotate-0 hover:scale-[1.02]">
              <img
                src={IMAGES.svcFacialGlow}
                alt="Glow facial mask being brushed on"
                className="aspect-square w-full object-cover"
              />
              <figcaption className="absolute bottom-2 left-0 right-0 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                Facials
              </figcaption>
            </figure>

            {/* Bridal — pink/white rose bouquet, NO face (Saify's change:
                the old B&W face close-up is out) — overlapping bottom-left */}
            <figure className="absolute bottom-0 left-0 w-[46%] -rotate-6 rounded-sm border-[6px] border-white bg-white pb-8 shadow-2xl shadow-stone-900/20 transition duration-500 hover:rotate-0 hover:scale-[1.02]">
              <img
                src={IMAGES.svcBridalBouquet}
                alt="Bridal bouquet — pink and white roses held by the bride"
                className="aspect-[4/5] w-full object-cover"
              />
              <figcaption className="absolute bottom-2 left-0 right-0 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500">
                Bridal
              </figcaption>
            </figure>

            {/* gold sparkles */}
            <Sparkle className="animate-float absolute -left-2 top-10 h-5 w-5 text-gold-400 drop-shadow" />
            <Sparkle className="animate-float-slow absolute right-2 top-[22%] h-4 w-4 text-brand-300 drop-shadow" />
            <Sparkle className="animate-float absolute bottom-24 right-6 h-5 w-5 text-gold-500/70 drop-shadow" />
            <Sparkle className="animate-float-slow absolute left-8 top-[48%] h-4 w-4 text-gold-400/80 drop-shadow" />
          </div>
        </div>
      </div>

      {/* opening-hours strip under the hero */}
      <div className="relative mx-auto max-w-6xl px-4 pb-12 sm:px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-brand-100 bg-white/80 px-5 py-3.5 text-sm shadow-sm backdrop-blur md:justify-between">
          <p className="font-semibold text-stone-800">
            <span className="text-brand-600">●</span> Open today · {SALON.hours.open} – {SALON.hours.close} · Closed Sundays
          </p>
          <p className="text-stone-500">{SALON.address}</p>
          <a href="tel:+923001234567" className="font-semibold text-brand-700 hover:text-brand-600">
            📞 {SALON.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { SALON } from "../lib/config";
import { getBookedTimes, toISODate } from "../lib/bookings";
import { IMAGES } from "../assets/images";

// H1-fixed — Saify's FINAL hero (the v5 collage hero was rejected and is
// gone): full-width salon interior photo + deep-rose gradient overlay,
// white "Look good.", gold Alex Brush "Feel amazing." NON-italic.
// NO collage/polaroid cards, NO bottom info bar. The header sits
// transparent over this photo (see Header.jsx); the section pulls up
// 65px under the sticky header via -mt-[65px].
export default function Hero({ onBook }) {
  const [slotsLeft, setSlotsLeft] = useState(null);
  const [isOpenToday, setIsOpenToday] = useState(true);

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

  return (
    <section id="hero" className="relative -mt-[65px] overflow-hidden">
      {/* full-bleed salon interior photo */}
      <img
        src={IMAGES.heroSalon}
        alt="Inside Glow Salon — gold-framed mirrors, styling chairs and product shelves"
        className="absolute inset-0 h-full w-full object-cover object-[62%_center] md:object-[68%_center]"
      />
      {/* deep-rose gradient: top-to-bottom on mobile, left-to-right on desktop */}
      <div
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(74,13,38,0.88)_0%,rgba(131,24,67,0.78)_45%,rgba(74,13,38,0.9)_100%)] md:bg-[linear-gradient(90deg,rgba(74,13,38,0.95)_0%,rgba(131,24,67,0.86)_36%,rgba(131,24,67,0.34)_62%,rgba(20,8,14,0)_88%)]"
        aria-hidden="true"
      />

      <div className="relative z-[5] mx-auto max-w-6xl px-3 pb-12 pt-[104px] sm:px-6 md:pb-16 md:pt-[170px]">
        <p className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/15 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur">
          <span className="text-amber-400">★</span> 4.9 rated · 2,500+ happy
          clients
        </p>

        <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] text-white md:text-[64px] lg:text-[84px]">
          Look good.
          <br />
          <span className="font-feel text-gold-gradient-light">
            Feel amazing.
          </span>
        </h1>

        <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg md:text-[19px]">
          Hair, skin, nails and bridal — done by expert hands in the heart of{" "}
          {SALON.city}. Book online in under a minute and confirm instantly on
          WhatsApp.
        </p>

        {/* availability pills — glass style over the photo */}
        <div className="mt-5 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
            <span
              className={`h-2 w-2 rounded-full ${
                isOpenToday ? "animate-pulse bg-green-400" : "bg-stone-400"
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
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
            ⏰ {SALON.hours.open} – {SALON.hours.close}
          </span>
        </div>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button
            onClick={onBook}
            className="bg-gradient-brand inline-flex w-full items-center justify-center rounded-full px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-500/50 transition duration-300 hover:scale-[1.03] sm:w-auto"
          >
            Book an Appointment →
          </button>
          <a
            href="#services"
            className="inline-flex w-full items-center justify-center rounded-full border-[1.5px] border-white/75 px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-white/10 sm:w-auto"
          >
            View Services &amp; Prices
          </a>
        </div>

        {/* stats row — white numbers on the photo */}
        <div className="mt-10 flex gap-8 md:mt-11 md:gap-11">
          {[
            ["14+", "Services"],
            ["2,500+", "Happy clients"],
            ["4.9 ★", "Average rating"],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-display text-2xl font-bold text-white md:text-[30px]">
                {num}
              </p>
              <p className="mt-0.5 text-xs font-medium text-white/70">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

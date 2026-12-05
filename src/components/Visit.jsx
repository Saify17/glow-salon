import { useEffect, useState } from "react";
import { SALON } from "../lib/config";
import { IMAGES } from "../assets/images";
import Reveal from "./Reveal";

// W1 FINAL (Saify, 2026-12-05) — V1 split photo + frosted-glass panel:
// photo left, glass panel right (blurred salon photo behind), contact +
// hours + both buttons together at the bottom. Mobile: photo on top,
// glass panel below.
export default function Visit({ onBook }) {
  const [openNow, setOpenNow] = useState(false);
  const [statusText, setStatusText] = useState("");

  useEffect(() => {
    function check() {
      const now = new Date();
      const day = now.getDay();
      const mins = now.getHours() * 60 + now.getMinutes();
      const openMins = 10 * 60;
      const closeMins = 20 * 60;
      if (day === SALON.hours.closedDay) {
        setOpenNow(false);
        setStatusText("Closed today (Sunday) — opens tomorrow at 10:00 AM");
      } else if (mins >= openMins && mins < closeMins) {
        setOpenNow(true);
        setStatusText(`Open now — closes at ${SALON.hours.close}`);
      } else if (mins < openMins) {
        setOpenNow(false);
        setStatusText(`Opens today at ${SALON.hours.open}`);
      } else {
        setOpenNow(false);
        setStatusText(`Closed for today — opens tomorrow at ${SALON.hours.open}`);
      }
    }
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${SALON.name} ${SALON.address}`
  )}`;

  const todayName = new Date().toLocaleDateString("en-GB", { weekday: "long" });
  const hours = [
    ["Monday", `${SALON.hours.open} – ${SALON.hours.close}`],
    ["Tuesday", `${SALON.hours.open} – ${SALON.hours.close}`],
    ["Wednesday", `${SALON.hours.open} – ${SALON.hours.close}`],
    ["Thursday", `${SALON.hours.open} – ${SALON.hours.close}`],
    ["Friday", `${SALON.hours.open} – ${SALON.hours.close}`],
    ["Saturday", `${SALON.hours.open} – ${SALON.hours.close}`],
    ["Sunday", "Closed"],
  ];

  return (
    <section id="visit" className="mx-auto max-w-6xl scroll-mt-24 px-3 py-14 sm:px-6">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
          Find us
        </p>
      </Reveal>

      <Reveal delay={80}>
        <div className="relative mt-6 overflow-hidden rounded-[28px] shadow-lg shadow-stone-900/10">
          {/* blurred salon photo behind the whole panel */}
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <img
              src={IMAGES.heroSalon}
              alt=""
              className="h-full w-full scale-[1.12] object-cover blur-[26px] brightness-[.94] saturate-[1.15]"
            />
          </div>

          <div className="relative grid md:grid-cols-[44%_56%]">
            {/* photo left */}
            <div className="relative min-h-[220px] md:min-h-[560px]">
              <img
                src={IMAGES.heroSalon}
                alt="Inside Glow Salon — gold-framed mirrors, styling chairs and product shelves"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-xs font-semibold text-stone-600 shadow-md">
                <span
                  className={`h-2 w-2 rounded-full ${
                    openNow ? "animate-pulse bg-green-500" : "bg-stone-400"
                  }`}
                />
                {statusText}
              </span>
            </div>

            {/* frosted-glass panel right */}
            <div className="visit-glass p-6 sm:p-9 md:p-10">
              <h2 className="font-display text-3xl font-bold text-stone-900 sm:text-4xl">
                Visit us
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed text-stone-600">
                Come see the studio in person — walk-ins welcome when a slot
                is free.
              </p>

              <div className="mt-6 flex flex-col gap-[18px]">
                <div className="flex items-start gap-3.5">
                  <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-brand-50 text-lg text-brand-600">
                    📍
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-stone-400">
                      Address
                    </p>
                    <p className="mt-1 text-[15px] font-semibold leading-snug text-stone-800">
                      {SALON.address}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-brand-50 text-lg text-brand-600">
                    ☎
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-stone-400">
                      Phone / WhatsApp
                    </p>
                    <p className="mt-1 text-[15px] font-semibold leading-snug">
                      <a
                        href="tel:+923001234567"
                        className="text-brand-700 hover:text-brand-600"
                      >
                        {SALON.phoneDisplay}
                      </a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3.5">
                  <span className="flex h-[42px] w-[42px] flex-none items-center justify-center rounded-full bg-brand-50 text-lg text-brand-600">
                    ✉
                  </span>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-stone-400">
                      Email
                    </p>
                    <p className="mt-1 text-[15px] font-semibold leading-snug text-stone-800">
                      {SALON.email}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t border-stone-900/10 pt-[18px]">
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-stone-400">
                  Opening hours
                </p>
                <div className="mt-2">
                  {hours.map(([day, time]) => {
                    const isToday = day === todayName;
                    return (
                      <div
                        key={day}
                        className={`flex justify-between rounded-xl px-3 py-2 text-sm ${
                          isToday
                            ? "bg-brand-50 font-bold text-brand-800"
                            : "text-stone-700"
                        }`}
                      >
                        <span>
                          {day}
                          {isToday && (
                            <span className="ml-1.5 text-[11px] font-bold text-brand-600">
                              · today
                            </span>
                          )}
                        </span>
                        <span>{time}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-[22px] flex flex-wrap gap-3">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-brand-600"
                >
                  Get directions →
                </a>
                <button
                  onClick={onBook}
                  className="bg-gradient-brand rounded-full px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition duration-300 hover:scale-105"
                >
                  Book a visit
                </button>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

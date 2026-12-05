import { useEffect, useState } from "react";
import { SALON } from "../lib/config";
import Reveal from "./Reveal";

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

  return (
    <section id="visit" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
          Find us
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
          Visit us
        </h2>
      </Reveal>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8">
            <span
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                openNow
                  ? "bg-green-50 text-green-700 ring-1 ring-green-200"
                  : "bg-stone-100 text-stone-600 ring-1 ring-stone-200"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${openNow ? "animate-pulse bg-green-500" : "bg-stone-400"}`}
              />
              {statusText}
            </span>

            <dl className="mt-5 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                  Address
                </dt>
                <dd className="mt-1 font-medium leading-relaxed text-stone-800">
                  {SALON.address}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                  Phone / WhatsApp
                </dt>
                <dd className="mt-1">
                  <a href="tel:+923001234567" className="font-semibold text-brand-700 hover:text-brand-600">
                    {SALON.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-stone-400">
                  Email
                </dt>
                <dd className="mt-1 font-medium text-stone-800">{SALON.email}</dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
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
        </Reveal>

        <Reveal delay={120}>
          <div className="h-full rounded-3xl border border-stone-200/80 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
              Opening hours
            </p>
            <dl className="mt-4 space-y-2.5 text-sm">
              {[
                ["Monday", `${SALON.hours.open} – ${SALON.hours.close}`],
                ["Tuesday", `${SALON.hours.open} – ${SALON.hours.close}`],
                ["Wednesday", `${SALON.hours.open} – ${SALON.hours.close}`],
                ["Thursday", `${SALON.hours.open} – ${SALON.hours.close}`],
                ["Friday", `${SALON.hours.open} – ${SALON.hours.close}`],
                ["Saturday", `${SALON.hours.open} – ${SALON.hours.close}`],
                ["Sunday", "Closed"],
              ].map(([day, hours]) => {
                const todayName = new Date().toLocaleDateString("en-GB", { weekday: "long" });
                const isToday = day === todayName;
                return (
                  <div
                    key={day}
                    className={`flex justify-between rounded-xl px-3 py-2 ${
                      isToday ? "bg-brand-50 font-semibold text-brand-800" : "text-stone-700"
                    }`}
                  >
                    <dt>
                      {day}
                      {isToday && <span className="ml-2 text-xs text-brand-600">· today</span>}
                    </dt>
                    <dd>{hours}</dd>
                  </div>
                );
              })}
            </dl>
            <p className="mt-5 rounded-2xl bg-brand-50 px-4 py-3 text-xs leading-relaxed text-brand-800">
              Tip: Friday evenings and weekends fill up first — book a day
              ahead to get your favourite slot.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

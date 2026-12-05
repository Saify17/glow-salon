import { SALON } from "../lib/config";

export default function Footer({ onBook, onAdmin }) {
  return (
    <footer className="mt-8 bg-stone-900 text-stone-300">
      <div className="h-1 bg-gradient-brand" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl gap-8 px-3 py-12 sm:grid-cols-3 sm:px-6">
        <div>
          <p className="font-display text-2xl font-bold text-white">
            Glow Salon <span className="text-gradient">✦</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-stone-400">
            {SALON.tagline} Hair, skin, nails and bridal services by expert
            stylists in {SALON.city}.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">
            Visit us
          </p>
          <p className="mt-2 text-sm leading-relaxed text-stone-400">
            {SALON.address}
            <br />
            {SALON.phoneDisplay}
            <br />
            {SALON.email}
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white">
            Opening hours
          </p>
          <p className="mt-2 text-sm leading-relaxed text-stone-400">
            Monday – Saturday
            <br />
            {SALON.hours.open} – {SALON.hours.close}
            <br />
            Sunday — Closed
          </p>
          <div className="mt-4 flex gap-2">
            <button
              onClick={onBook}
              className="bg-gradient-brand rounded-full px-4 py-2 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition duration-300 hover:scale-105"
            >
              Book Now
            </button>
            <button
              onClick={onAdmin}
              className="rounded-full border border-stone-600 px-4 py-2 text-sm font-medium text-stone-300 hover:border-brand-400 hover:text-white"
            >
              Admin Panel
            </button>
          </div>
        </div>
      </div>
      <div className="border-t border-stone-800 px-3 py-4 text-center text-xs text-stone-500">
        © 2026 Glow Salon — Demo project with a fictional brand, built to
        showcase a salon booking website.
      </div>
    </footer>
  );
}

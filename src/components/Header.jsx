import { useState } from "react";

export default function Header({ onBook, onAdmin, view }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["About", "#about"],
    ["Services", "#services"],
    ["Gallery", "#gallery"],
    ["Team", "#team"],
    ["Reviews", "#reviews"],
    ["FAQ", "#faq"],
    ["Visit Us", "#visit"],
  ];

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100/70 bg-white/75 shadow-[0_1px_20px_rgba(157,23,77,0.06)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 text-left"
          aria-label="Glow Salon — back to top"
        >
          <span className="bg-gradient-brand flex h-10 w-10 items-center justify-center rounded-full font-display text-xl font-bold text-white shadow-md shadow-brand-500/30">
            G
          </span>
          <span className="leading-tight">
            <span className="block font-display text-2xl font-bold text-stone-900">
              Glow Salon
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-stone-500">
              Beauty &amp; Bridal Studio
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-700 lg:flex">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="transition hover:text-brand-600">
              {label}
            </a>
          ))}
          <button onClick={onAdmin} className="text-stone-400 transition hover:text-brand-600">
            Admin
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onBook}
            className="bg-gradient-brand hidden rounded-full px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-brand-500/25 transition duration-300 hover:scale-[1.03] sm:block sm:px-5"
          >
            Book Now
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-brand-100 bg-white text-stone-700 shadow-sm lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <span className="text-xl leading-none">✕</span>
            ) : (
              <span className="text-xl leading-none">☰</span>
            )}
          </button>
        </div>
      </div>

      {/* mobile menu */}
      {menuOpen && (
        <nav className="border-t border-brand-100 bg-white/95 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="grid gap-1">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-stone-700 transition hover:bg-brand-50 hover:text-brand-700"
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                closeMenu();
                onAdmin();
              }}
              className="rounded-xl px-3 py-2.5 text-left text-sm font-medium text-stone-400 transition hover:bg-brand-50 hover:text-brand-700"
            >
              Admin
            </button>
            <button
              onClick={() => {
                closeMenu();
                onBook();
              }}
              className="bg-gradient-brand mt-2 rounded-full px-4 py-3 text-sm font-semibold text-white shadow-md"
            >
              Book Now
            </button>
          </div>
        </nav>
      )}

      {view === "admin" && (
        <div className="border-t border-amber-200 bg-amber-50 px-4 py-2 text-center text-xs text-amber-800">
          You are viewing the demo admin panel — bookings are stored in this
          browser (localStorage). See README for the Firebase option.
        </div>
      )}
    </header>
  );
}

import { useEffect, useState } from "react";

export default function Header({ onBook, onAdmin, view }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Transparent over the hero photo; solid white once scrolled past it.
  useEffect(() => {
    function onScroll() {
      const hero = document.getElementById("hero");
      const threshold = hero ? hero.offsetHeight - 80 : 600;
      setScrolled(window.scrollY > threshold);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [view]);

  const overHero = view === "home" && !scrolled;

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
    <header
      className={`sticky top-0 z-40 ${
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-brand-100/70 bg-white/75 shadow-[0_1px_20px_rgba(157,23,77,0.06)] backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-3 py-3 sm:px-6">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-2.5 text-left"
          aria-label="Glow Salon — back to top"
        >
          <span className="bg-gradient-brand flex h-10 w-10 items-center justify-center rounded-full font-display text-xl font-bold text-white shadow-md shadow-brand-500/30">
            G
          </span>
          <span className="leading-tight">
            <span
              className={`block font-display text-2xl font-bold ${
                overHero ? "text-white" : "text-stone-900"
              }`}
            >
              Glow Salon
            </span>
            <span
              className={`block text-[11px] font-medium uppercase tracking-[0.18em] ${
                overHero ? "text-white/75" : "text-stone-500"
              }`}
            >
              Beauty &amp; Bridal Studio
            </span>
          </span>
        </button>

        <nav
          className={`hidden items-center gap-6 text-sm font-medium lg:flex ${
            overHero ? "text-white/90" : "text-stone-700"
          }`}
        >
          {links.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className={`transition ${
                overHero ? "hover:text-white" : "hover:text-brand-600"
              }`}
            >
              {label}
            </a>
          ))}
          <button
            onClick={onAdmin}
            className={`transition ${
              overHero
                ? "text-white/60 hover:text-white"
                : "text-stone-400 hover:text-brand-600"
            }`}
          >
            Admin
          </button>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={onBook}
            className={`hidden rounded-full px-4 py-2.5 text-sm font-semibold transition duration-300 hover:scale-[1.03] sm:block sm:px-5 ${
              overHero
                ? "bg-white text-brand-700 shadow-lg shadow-black/25"
                : "bg-gradient-brand text-white shadow-md shadow-brand-500/25"
            }`}
          >
            Book Now
          </button>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`flex h-10 w-10 items-center justify-center rounded-full border shadow-sm lg:hidden ${
              overHero
                ? "border-white/40 bg-white/10 text-white"
                : "border-brand-100 bg-white text-stone-700"
            }`}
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
        <nav
          className={`border-t px-3 py-3 backdrop-blur-xl lg:hidden ${
            overHero
              ? "border-white/20 bg-[#4a0d26]/95"
              : "border-brand-100 bg-white/95"
          }`}
        >
          <div className="grid gap-1">
            {links.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={closeMenu}
                className={`rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                  overHero
                    ? "text-white/90 hover:bg-white/10 hover:text-white"
                    : "text-stone-700 hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                closeMenu();
                onAdmin();
              }}
              className={`rounded-xl px-3 py-2.5 text-left text-sm font-medium transition ${
                overHero
                  ? "text-white/60 hover:bg-white/10 hover:text-white"
                  : "text-stone-400 hover:bg-brand-50 hover:text-brand-700"
              }`}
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
        <div className="border-t border-amber-200 bg-amber-50 px-3 py-2 text-center text-xs text-amber-800">
          You are viewing the demo admin panel — bookings are stored in this
          browser (localStorage). See README for the Firebase option.
        </div>
      )}
    </header>
  );
}

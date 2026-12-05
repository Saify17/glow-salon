import { ABOUT_IMAGES } from "../assets/images";
import Reveal from "./Reveal";

const POINTS = [
  ["Expert stylists", "Certified, experienced team — no trainees on your hair."],
  ["Premium products", "Salon-grade colour, skincare and nail products only."],
  ["Hygiene first", "Sterilised tools, fresh towels and a spotless studio."],
  ["Honest prices", "The price you see is the price you pay. No surprises."],
];

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-3 py-14 sm:px-6">
      <div className="grid items-center gap-10 md:grid-cols-2">
        {/* layered photo collage — 3D depth, no plain rectangles */}
        <Reveal className="relative">
          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-500/15 transition duration-500 hover:scale-[1.01]">
              <img
                src={ABOUT_IMAGES.main.src}
                alt={ABOUT_IMAGES.main.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-2 w-44 overflow-hidden rounded-[1.5rem] border-4 border-white shadow-xl shadow-brand-500/20 transition duration-500 hover:scale-105 sm:-right-4 sm:w-56">
              <img
                src={ABOUT_IMAGES.overlap.src}
                alt={ABOUT_IMAGES.overlap.alt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="animate-float absolute -left-3 -top-5 rounded-full bg-white p-1.5 shadow-xl shadow-brand-500/15 ring-1 ring-brand-100 sm:-left-5">
              <img
                src={ABOUT_IMAGES.accent.src}
                alt={ABOUT_IMAGES.accent.alt}
                loading="lazy"
                className="h-20 w-20 rounded-full object-cover sm:h-24 sm:w-24"
              />
            </div>
            <div className="bg-gradient-brand absolute -bottom-5 left-4 rounded-2xl px-4 py-3 text-white shadow-xl sm:left-8">
              <p className="font-display text-2xl font-bold leading-none">5+ yrs</p>
              <p className="mt-0.5 text-xs text-brand-100">of glowing Multan</p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            Welcome to Glow Salon
          </p>
          <h2 className="mt-1 font-display text-3xl font-bold leading-tight text-stone-900 sm:text-4xl">
            A calm studio where{" "}
            <span className="text-gradient">you come first</span>
          </h2>
          <p className="mt-4 leading-relaxed text-stone-600">
            Glow Salon started with one simple idea: a beauty studio in Multan
            where every client gets unhurried, expert care — the kind you
            would expect in a big-city salon, at honest local prices. No
            rushing, no upselling, no surprises.
          </p>
          <p className="mt-3 leading-relaxed text-stone-600">
            From a quick threading to a full bridal look, our team treats
            every appointment like it is the only one of the day.
          </p>
          <ul className="mt-6 space-y-3">
            {POINTS.map(([title, text]) => (
              <li key={title} className="flex gap-3">
                <span className="bg-gradient-brand mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white shadow-sm">
                  ✓
                </span>
                <p className="text-sm leading-relaxed text-stone-700">
                  <span className="font-semibold text-stone-900">{title} — </span>
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

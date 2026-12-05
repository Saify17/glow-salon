import Reveal from "./Reveal";

const TEAM = [
  {
    initials: "AR",
    name: "Ayesha Raza",
    role: "Founder & Senior Stylist",
    specialty: "Precision cuts · bridal hair",
    years: "8 yrs experience",
    gradient: "linear-gradient(135deg,#9d174d,#be185d)",
  },
  {
    initials: "ZM",
    name: "Zoya Malik",
    role: "Hair Colour Specialist",
    specialty: "Balayage · keratin · gloss",
    years: "6 yrs experience",
    gradient: "linear-gradient(135deg,#831843,#b08d57)",
  },
  {
    initials: "NF",
    name: "Noor Fatima",
    role: "Skin & Facial Expert",
    specialty: "Glow facials · threading",
    years: "5 yrs experience",
    gradient: "linear-gradient(135deg,#6b1236,#9d174d)",
  },
  {
    initials: "MK",
    name: "Maha Khan",
    role: "Nail & Bridal Artist",
    specialty: "Gel nails · mehndi · party looks",
    years: "4 yrs experience",
    gradient: "linear-gradient(135deg,#b08d57,#96703f)",
  },
];

export default function Team() {
  return (
    <section id="team" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-14 sm:px-6">
      <Reveal>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
          Meet the team
        </p>
        <h2 className="mt-1 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
          The hands behind the glow
        </h2>
        <p className="mt-2 max-w-2xl text-stone-600">
          Certified stylists who train every year on the latest techniques —
          so your look is never last season&apos;s.
        </p>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {TEAM.map((m, i) => (
          <Reveal key={m.name} delay={i * 90}>
            <article className="group rounded-3xl border border-stone-200/80 bg-white p-6 text-center shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-500/10">
              <span
                className="mx-auto flex h-20 w-20 items-center justify-center rounded-full font-display text-2xl font-bold text-white shadow-lg transition duration-300 group-hover:scale-110"
                style={{ background: m.gradient }}
                aria-hidden="true"
              >
                {m.initials}
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-stone-900">
                {m.name}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-brand-600">{m.role}</p>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">
                {m.specialty}
              </p>
              <p className="mt-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                ★ {m.years}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

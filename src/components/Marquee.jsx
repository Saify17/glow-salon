const ITEMS = [
  "Hair Styling",
  "Bridal Makeup",
  "Glow Facials",
  "Gel Nails",
  "Keratin",
  "Mehndi",
  "Hair Spa",
  "Party Makeup",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="bg-gradient-brand overflow-hidden py-3 shadow-inner" aria-hidden="true">
      <div className="marquee-track items-center gap-8">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center gap-8">
            {row.map((item, i) => (
              <span
                key={`${half}-${i}`}
                className="flex items-center gap-8 whitespace-nowrap text-sm font-bold uppercase tracking-[0.18em] text-white"
              >
                {item}
                <span className="text-brand-100">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

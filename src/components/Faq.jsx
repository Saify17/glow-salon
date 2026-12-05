import { useState } from "react";
import Reveal from "./Reveal";

const FAQS = [
  {
    q: "Do I need to book in advance?",
    a: "Walk-ins are welcome when a slot is free, but weekends fill up fast — booking online takes under a minute and your slot is held for you.",
  },
  {
    q: "How do I pay?",
    a: "Pay at the salon after your service — cash or JazzCash. No advance payment is needed to book.",
  },
  {
    q: "Can I cancel or reschedule?",
    a: "Yes — message us on WhatsApp at least 3 hours before your slot and we will move or cancel it free of charge.",
  },
  {
    q: "Do you offer a bridal trial?",
    a: "Yes. Every bridal package includes a full trial session before the big day, so the final look is exactly what you want.",
  },
  {
    q: "Which products do you use?",
    a: "Salon-grade, ammonia-free colour and dermatologist-tested skincare. Tell us about sensitive skin or allergies when you book and we will adjust.",
  },
  {
    q: "Is there parking?",
    a: "Yes — free street parking right outside the studio on Bosan Road, and rickshaw drop-off at the door.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 px-4 py-14 sm:px-6">
      <Reveal>
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
          Good to know
        </p>
        <h2 className="mt-1 text-center font-display text-3xl font-bold text-stone-900 sm:text-4xl">
          Frequently asked questions
        </h2>
      </Reveal>

      <div className="mt-8 space-y-3">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={f.q} delay={i * 60}>
              <div
                className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition duration-300 ${
                  isOpen ? "border-brand-300 shadow-md shadow-brand-500/10" : "border-stone-200/80"
                }`}
              >
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-stone-900">{f.q}</span>
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold transition duration-300 ${
                      isOpen ? "bg-gradient-brand rotate-45 text-white" : "bg-brand-50 text-brand-700"
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-sm leading-relaxed text-stone-600">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

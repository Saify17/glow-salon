import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import ServicesSection from "./components/ServicesSection";
import Gallery from "./components/Gallery";
import Team from "./components/Team";
import BookingFlow from "./components/BookingFlow";
import Reviews from "./components/Reviews";
import Faq from "./components/Faq";
import Visit from "./components/Visit";
import AdminPanel from "./components/AdminPanel";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import Reveal from "./components/Reveal";

function HowItWorks() {
  const steps = [
    {
      n: "1",
      title: "Pick a service",
      text: "Browse services with clear prices — hair, skin, nails or bridal.",
    },
    {
      n: "2",
      title: "Choose date & time",
      text: "See live availability. Booked slots are crossed out automatically.",
    },
    {
      n: "3",
      title: "Confirm on WhatsApp",
      text: "Your booking details are pre-filled — one tap and you're done.",
    },
  ];
  return (
    <section className="border-y border-brand-100 bg-white">
      <div className="mx-auto max-w-6xl px-3 py-12 sm:px-6">
        <Reveal>
          <h2 className="font-display text-2xl font-bold text-stone-900 sm:text-3xl">
            Booking takes less than a minute
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <Reveal key={s.n} delay={i * 100}>
              <div className="group flex gap-4 rounded-3xl border border-transparent p-4 transition duration-300 hover:-translate-y-1 hover:border-brand-100 hover:bg-brand-50/50 hover:shadow-md">
                <span className="bg-gradient-brand flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold text-white shadow-md shadow-brand-500/25 transition duration-300 group-hover:scale-110">
                  {s.n}
                </span>
                <div>
                  <p className="font-semibold text-stone-900">{s.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-600">
                    {s.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [view, setView] = useState("home"); // home | booking | admin
  const [preselectedServiceId, setPreselectedServiceId] = useState("");

  function startBooking(serviceId = "") {
    setPreselectedServiceId(serviceId);
    setView("booking");
    window.scrollTo({ top: 0 });
  }

  function goAdmin() {
    setView("admin");
    window.scrollTo({ top: 0 });
  }

  function goHome() {
    setView("home");
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="min-h-screen">
      <Header onBook={() => startBooking()} onAdmin={goAdmin} view={view} />
      {view === "home" && (
        <main>
          <Hero onBook={() => startBooking()} />
          <Marquee />
          <About />
          <HowItWorks />
          <ServicesSection onBookService={(id) => startBooking(id)} />
          <Gallery onBook={() => startBooking()} />
          <Team />
          <Reviews />
          <Faq />
          <Visit onBook={() => startBooking()} />
        </main>
      )}
      {view === "booking" && (
        <main>
          <BookingFlow
            key={preselectedServiceId || "none"}
            preselectedServiceId={preselectedServiceId}
            onDone={goHome}
          />
        </main>
      )}
      {view === "admin" && (
        <main>
          <AdminPanel onBack={goHome} />
        </main>
      )}
      <Footer onBook={() => startBooking()} onAdmin={goAdmin} />
      {view === "home" && <WhatsAppFloat />}
    </div>
  );
}

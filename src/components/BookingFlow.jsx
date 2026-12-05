import { useEffect, useMemo, useState } from "react";
import { CATEGORIES, SERVICES, formatPrice, getService } from "../data/services";
import { SALON, TIME_SLOTS, BOOKING_WINDOW_DAYS } from "../lib/config";
import {
  createBooking,
  formatDateLong,
  formatTime12h,
  getBookedTimes,
  toISODate,
  whatsAppLink,
} from "../lib/bookings";

function nextDays(count) {
  const days = [];
  const d = new Date();
  while (days.length < count) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === SALON.hours.closedDay) continue; // closed Sundays
    days.push(new Date(d));
  }
  return days;
}

const STEPS = ["Service", "Date & Time", "Your Details", "Done"];

export default function BookingFlow({ preselectedServiceId, onDone }) {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState(preselectedServiceId || "");
  const [dateISO, setDateISO] = useState("");
  const [time, setTime] = useState("");
  const [bookedTimes, setBookedTimes] = useState([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(null);

  const days = useMemo(() => nextDays(BOOKING_WINDOW_DAYS), []);
  const service = getService(serviceId);

  useEffect(() => {
    if (!dateISO) return;
    setTime("");
    getBookedTimes(dateISO).then(setBookedTimes);
  }, [dateISO]);

  function goNext() {
    setError("");
    if (step === 1 && !serviceId) return setError("Please choose a service first.");
    if (step === 2 && (!dateISO || !time))
      return setError("Please pick a date and a time slot.");
    setStep(step + 1);
  }

  async function confirmBooking() {
    setError("");
    if (name.trim().length < 2) return setError("Please enter your full name.");
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10)
      return setError("Please enter a valid phone number (at least 10 digits).");
    setSaving(true);
    try {
      const booking = await createBooking({
        serviceId: service.id,
        serviceName: service.name,
        price: service.price,
        durationMin: service.durationMin,
        date: dateISO,
        time,
        name: name.trim(),
        phone: phone.trim(),
        note: note.trim(),
      });
      setSaved(booking);
      setStep(4);
    } catch (e) {
      setError("Could not save your booking. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  function reset() {
    setStep(1);
    setServiceId("");
    setDateISO("");
    setTime("");
    setName("");
    setPhone("");
    setNote("");
    setSaved(null);
    setError("");
  }

  // ── Step 4: confirmation ────────────────────────────────────────────────
  if (step === 4 && saved) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="rounded-3xl border border-green-200 bg-white p-6 text-center shadow-sm sm:p-8">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl text-green-600">
            ✓
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold text-stone-900">
            Booking confirmed!
          </h2>
          <p className="mt-2 text-stone-600">
            Thank you, {saved.name}. Your appointment is booked — please
            confirm it on WhatsApp so we can hold your slot.
          </p>

          <dl className="mt-6 space-y-2 rounded-2xl bg-stone-50 p-5 text-left text-sm">
            {[
              ["Booking ref", saved.ref],
              ["Service", `${saved.serviceName} (${saved.durationMin} min)`],
              ["Date", formatDateLong(saved.date)],
              ["Time", formatTime12h(saved.time)],
              ["Price", formatPrice(saved.price)],
              ["Phone", saved.phone],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4">
                <dt className="text-stone-500">{k}</dt>
                <dd className="font-semibold text-stone-900">{v}</dd>
              </div>
            ))}
          </dl>

          <a
            href={whatsAppLink(saved, SALON.whatsappNumber)}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25d366] px-6 py-3 text-sm font-semibold text-white shadow transition hover:brightness-95 sm:w-auto"
          >
            💬 Confirm on WhatsApp
          </a>
          <p className="mt-3 text-xs text-stone-500">
            Opens WhatsApp with your booking details pre-filled. Pay at the
            salon — no advance payment needed.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              onClick={reset}
              className="rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 hover:border-brand-300 hover:text-brand-700"
            >
              Book another appointment
            </button>
            <button
              onClick={onDone}
              className="rounded-full bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600"
            >
              Back to home
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ── Steps 1–3 ────────────────────────────────────────────────────────────
  return (
    <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <button
        onClick={onDone}
        className="text-sm font-medium text-stone-500 hover:text-brand-600"
      >
        ← Back to home
      </button>
      <h2 className="mt-3 font-display text-3xl font-bold text-stone-900 sm:text-4xl">
        Book your appointment
      </h2>

      {/* Stepper */}
      <ol className="mt-6 flex gap-2">
        {STEPS.map((label, i) => {
          const n = i + 1;
          const active = step === n;
          const done = step > n;
          return (
            <li
              key={label}
              className={`flex-1 rounded-full px-2 py-2 text-center text-xs font-semibold sm:text-sm ${
                done
                  ? "bg-green-100 text-green-700"
                  : active
                    ? "bg-brand-600 text-white"
                    : "bg-white text-stone-400"
              }`}
            >
              {done ? "✓ " : `${n}. `}
              {label}
            </li>
          );
        })}
      </ol>

      {error && (
        <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      )}

      {/* Step 1 — service */}
      {step === 1 && (
        <div className="mt-6">
          {CATEGORIES.map((cat) => (
            <div key={cat} className="mt-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
                {cat}
              </h3>
              <div className="mt-2 grid gap-3 sm:grid-cols-2">
                {SERVICES.filter((s) => s.category === cat).map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setServiceId(s.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      serviceId === s.id
                        ? "border-brand-600 bg-brand-50 ring-2 ring-brand-200"
                        : "border-stone-200 bg-white hover:border-brand-300"
                    }`}
                  >
                    <span className="flex items-start justify-between gap-2">
                      <span className="font-semibold text-stone-900">{s.name}</span>
                      <span className="shrink-0 font-display text-base font-bold text-brand-700">
                        {formatPrice(s.price)}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs text-stone-500">
                      ⏱ {s.durationMin} min
                    </span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Step 2 — date & time */}
      {step === 2 && (
        <div className="mt-6">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-stone-500">
            Choose a date
          </h3>
          <p className="mt-1 text-xs text-stone-500">
            We are closed on Sundays. {service?.name} takes {service?.durationMin} min.
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {days.map((d) => {
              const iso = toISODate(d);
              const selected = dateISO === iso;
              return (
                <button
                  key={iso}
                  onClick={() => setDateISO(iso)}
                  className={`rounded-2xl border px-2 py-3 text-center transition ${
                    selected
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-stone-200 bg-white hover:border-brand-300"
                  }`}
                >
                  <span className="block text-xs uppercase">
                    {d.toLocaleDateString("en-GB", { weekday: "short" })}
                  </span>
                  <span className="block font-display text-lg font-bold leading-tight">
                    {d.getDate()}
                  </span>
                  <span className="block text-xs">
                    {d.toLocaleDateString("en-GB", { month: "short" })}
                  </span>
                </button>
              );
            })}
          </div>

          {dateISO && (
            <>
              <h3 className="mt-6 text-sm font-semibold uppercase tracking-wide text-stone-500">
                Choose a time slot — {formatDateLong(dateISO)}
              </h3>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
                {TIME_SLOTS.map((t) => {
                  const booked = bookedTimes.includes(t);
                  const selected = time === t;
                  return (
                    <button
                      key={t}
                      disabled={booked}
                      onClick={() => setTime(t)}
                      className={`rounded-xl border px-2 py-2.5 text-sm font-medium transition ${
                        booked
                          ? "cursor-not-allowed border-stone-100 bg-stone-100 text-stone-400 line-through"
                          : selected
                            ? "border-brand-600 bg-brand-600 text-white"
                            : "border-stone-200 bg-white hover:border-brand-300"
                      }`}
                    >
                      {formatTime12h(t)}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-stone-500">
                Struck-through slots are already booked for this date.
              </p>
            </>
          )}
        </div>
      )}

      {/* Step 3 — details */}
      {step === 3 && (
        <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-5 sm:p-6">
          <h3 className="font-display text-xl font-bold text-stone-900">
            Your details
          </h3>
          <dl className="mt-3 space-y-1 rounded-2xl bg-stone-50 p-4 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-stone-500">Service</dt>
              <dd className="font-semibold text-stone-900">{service?.name}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-stone-500">Date &amp; time</dt>
              <dd className="font-semibold text-stone-900">
                {formatDateLong(dateISO)} · {formatTime12h(time)}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-stone-500">Price (pay at salon)</dt>
              <dd className="font-semibold text-brand-700">
                {service && formatPrice(service.price)}
              </dd>
            </div>
          </dl>

          <label className="mt-5 block text-sm font-medium text-stone-700">
            Full name *
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Ayesha Khan"
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            />
          </label>
          <label className="mt-4 block text-sm font-medium text-stone-700">
            Phone / WhatsApp number *
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 0300 1234567"
              inputMode="tel"
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            />
          </label>
          <label className="mt-4 block text-sm font-medium text-stone-700">
            Anything we should know? (optional)
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="e.g. Sensitive skin — please use gentle products"
              rows={3}
              className="mt-1 w-full rounded-xl border border-stone-300 px-4 py-3 text-sm outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-200"
            />
          </label>
        </div>
      )}

      {/* Nav buttons */}
      <div className="mt-6 flex justify-between gap-3">
        <button
          onClick={() => (step === 1 ? onDone() : setStep(step - 1))}
          className="rounded-full border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-700 hover:border-brand-300 hover:text-brand-700"
        >
          ← Back
        </button>
        {step < 3 ? (
          <button
            onClick={goNext}
            className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-brand-700"
          >
            Continue →
          </button>
        ) : (
          <button
            onClick={confirmBooking}
            disabled={saving}
            className="rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow hover:bg-brand-700 disabled:opacity-60"
          >
            {saving ? "Saving…" : "Confirm Booking ✓"}
          </button>
        )}
      </div>
    </section>
  );
}

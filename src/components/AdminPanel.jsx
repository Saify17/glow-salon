import { useEffect, useState } from "react";
import { cancelBooking, formatDateLong, formatTime12h, getAllBookings, toISODate } from "../lib/bookings";
import { formatPrice } from "../data/services";

export default function AdminPanel({ onBack }) {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("upcoming");
  const [loading, setLoading] = useState(true);
  const [notice, setNotice] = useState("");

  async function refresh() {
    setLoading(true);
    setBookings(await getAllBookings());
    setLoading(false);
  }

  useEffect(() => {
    refresh();
  }, []);

  async function handleCancel(id, ref) {
    if (!window.confirm(`Cancel booking ${ref}?`)) return;
    await cancelBooking(id);
    setNotice(`Booking ${ref} cancelled.`);
    refresh();
  }

  const todayISO = toISODate(new Date());
  const confirmed = bookings.filter((b) => b.status === "confirmed");
  const revenue = confirmed.reduce((sum, b) => sum + (b.price || 0), 0);
  const todayCount = confirmed.filter((b) => b.date === todayISO).length;

  const visible = bookings.filter((b) => {
    if (filter === "upcoming")
      return b.status === "confirmed" && b.date >= todayISO;
    if (filter === "cancelled") return b.status === "cancelled";
    return true;
  });

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <button
        onClick={onBack}
        className="text-sm font-medium text-stone-500 hover:text-brand-600"
      >
        ← Back to home
      </button>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-3xl font-bold text-stone-900 sm:text-4xl">
            Admin Panel
          </h2>
          <p className="mt-1 text-stone-600">
            All appointments in one place. Demo data lives in this browser
            (localStorage) — connect Firebase to share it across devices.
          </p>
        </div>
        <button
          onClick={refresh}
          className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:border-brand-300"
        >
          ↻ Refresh
        </button>
      </div>

      {notice && (
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
          {notice}
        </p>
      )}

      {/* Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          ["Total bookings", bookings.length],
          ["Confirmed", confirmed.length],
          ["Today", todayCount],
          ["Est. revenue", formatPrice(revenue)],
        ].map(([label, value]) => (
          <div key={label} className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">
              {label}
            </p>
            <p className="mt-1 font-display text-2xl font-bold text-stone-900">
              {value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="mt-6 flex gap-2">
        {[
          ["upcoming", "Upcoming"],
          ["all", "All bookings"],
          ["cancelled", "Cancelled"],
        ].map(([key, label]) => (
          <button
            key={key}
            onClick={() => setFilter(key)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition ${
              filter === key
                ? "bg-brand-600 text-white"
                : "border border-stone-300 bg-white text-stone-700 hover:border-brand-300"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* List */}
      {loading ? (
        <p className="mt-6 text-sm text-stone-500">Loading bookings…</p>
      ) : visible.length === 0 ? (
        <div className="mt-6 rounded-3xl border border-dashed border-stone-300 bg-white p-8 text-center">
          <p className="font-display text-xl font-bold text-stone-900">
            No bookings here yet
          </p>
          <p className="mt-1 text-sm text-stone-500">
            {filter === "upcoming"
              ? "No upcoming appointments. Book one from the home page to see it appear here."
              : "Nothing in this list yet."}
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {visible.map((b) => (
            <article
              key={b.id}
              className={`flex flex-col gap-3 rounded-2xl border bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between ${
                b.status === "cancelled"
                  ? "border-stone-200 opacity-60"
                  : "border-stone-200"
              }`}
            >
              <div>
                <p className="font-semibold text-stone-900">
                  {b.serviceName}
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      b.status === "confirmed"
                        ? "bg-green-100 text-green-700"
                        : "bg-stone-200 text-stone-600"
                    }`}
                  >
                    {b.status}
                  </span>
                </p>
                <p className="mt-0.5 text-sm text-stone-600">
                  {formatDateLong(b.date)} · {formatTime12h(b.time)} ·{" "}
                  {b.name} · {b.phone}
                </p>
                <p className="text-xs text-stone-400">
                  Ref {b.ref}
                  {b.note ? ` · Note: ${b.note}` : ""}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-display text-lg font-bold text-brand-700">
                  {formatPrice(b.price)}
                </span>
                {b.status === "confirmed" && (
                  <button
                    onClick={() => handleCancel(b.id, b.ref)}
                    className="rounded-full border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

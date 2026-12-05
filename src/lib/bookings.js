// ── Bookings store ─────────────────────────────────────────────────────────
// Default: localStorage (zero setup — the demo works on any static host).
// Set FIREBASE_ENABLED = true in ./firebase.js and install `firebase` to
// switch the same functions to Firestore (see firebase.js for the setup).
import {
  FIREBASE_ENABLED,
  cancelBookingInFirestore,
  fetchBookingsForDateFromFirestore,
  fetchBookingsFromFirestore,
  saveBookingToFirestore,
} from "./firebase";

const STORAGE_KEY = "glow-salon-bookings-v1";

// ---- date helpers ---------------------------------------------------------
export function toISODate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function formatDateLong(isoDate) {
  const d = new Date(isoDate + "T12:00:00");
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTime12h(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const ampm = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${ampm}`;
}

export function makeBookingRef() {
  return "GS-" + Math.random().toString(36).slice(2, 7).toUpperCase();
}

// ---- localStorage implementation -----------------------------------------
function loadLocal() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function saveLocal(bookings) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
}

// ---- public API (same shape for localStorage and Firestore) ---------------
export async function getAllBookings() {
  if (FIREBASE_ENABLED) {
    return fetchBookingsFromFirestore();
  }
  return loadLocal().sort((a, b) =>
    (b.date + b.time).localeCompare(a.date + a.time)
  );
}

export async function createBooking(booking) {
  const full = {
    ...booking,
    id: booking.id || `local-${Date.now()}`,
    ref: booking.ref || makeBookingRef(),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
  if (FIREBASE_ENABLED) {
    return saveBookingToFirestore(full);
  }
  const all = loadLocal();
  all.push(full);
  saveLocal(all);
  return full;
}

export async function cancelBooking(id) {
  if (FIREBASE_ENABLED) {
    await cancelBookingInFirestore(id);
    return;
  }
  const all = loadLocal().map((b) =>
    b.id === id ? { ...b, status: "cancelled" } : b
  );
  saveLocal(all);
}

export async function getBookedTimes(dateISO) {
  if (FIREBASE_ENABLED) {
    const rows = await fetchBookingsForDateFromFirestore(dateISO);
    return rows.map((b) => b.time);
  }
  return loadLocal()
    .filter((b) => b.date === dateISO && b.status === "confirmed")
    .map((b) => b.time);
}

// ---- WhatsApp confirmation link -------------------------------------------
export function whatsAppLink(booking, whatsappNumber) {
  const lines = [
    `Hello ${"Glow Salon"}! I just booked an appointment:`,
    ``,
    `Service: ${booking.serviceName} (${booking.durationMin} min)`,
    `Date: ${formatDateLong(booking.date)}`,
    `Time: ${formatTime12h(booking.time)}`,
    `Name: ${booking.name}`,
    `Phone: ${booking.phone}`,
    `Booking ref: ${booking.ref}`,
    `Price: Rs ${booking.price.toLocaleString("en-PK")}`,
    ``,
    `Please confirm my appointment. Thank you!`,
  ];
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

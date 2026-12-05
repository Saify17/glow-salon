// ── Glow Salon — site config ──────────────────────────────────────────────
// Change these values for a real client. The WhatsApp number must be in
// international format WITHOUT "+" or spaces (e.g. 923001234567).
export const SALON = {
  name: "Glow Salon",
  tagline: "Look good. Feel amazing.",
  city: "Multan, Pakistan",
  address: "Shop 4, Gulgasht Colony, Bosan Road, Multan",
  phoneDisplay: "+92 300 1234567",
  whatsappNumber: "923047437115",
  email: "hello@glowsalon.example",
  hours: {
    open: "10:00 AM",
    close: "8:00 PM",
    closedDay: 0, // 0 = Sunday — salon is closed on Sundays
  },
};

// Time slots offered each open day (24h strings, rendered as 12h in the UI).
export const TIME_SLOTS = [
  "10:00",
  "11:00",
  "12:00",
  "13:00",
  "14:00",
  "15:00",
  "16:00",
  "17:00",
  "18:00",
  "19:00",
];

// How many days ahead customers can book.
export const BOOKING_WINDOW_DAYS = 14;

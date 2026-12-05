// ── Services & prices (PKR) ───────────────────────────────────────────────
export const CATEGORIES = ["Hair", "Skin", "Nails", "Bridal"];

export const SERVICES = [
  // Hair
  {
    id: "haircut-women",
    name: "Women's Haircut & Styling",
    category: "Hair",
    price: 1500,
    durationMin: 45,
    description:
      "Consultation, wash, precision cut and blow-dry styling by a senior stylist.",
  },
  {
    id: "hair-color",
    name: "Hair Colour / Balayage",
    category: "Hair",
    price: 6000,
    durationMin: 120,
    description:
      "Full colour, balayage or highlights with premium ammonia-free colour and gloss finish.",
  },
  {
    id: "keratin",
    name: "Keratin Treatment",
    category: "Hair",
    price: 8000,
    durationMin: 150,
    description:
      "Frizz-free, silky-smooth hair for up to 3 months. Includes wash, treatment and iron finish.",
  },
  {
    id: "hair-spa",
    name: "Hair Spa & Head Massage",
    category: "Hair",
    price: 2500,
    durationMin: 60,
    description:
      "Deep-conditioning spa, scalp massage and steam therapy for healthy, shiny hair.",
  },
  // Skin
  {
    id: "facial-glow",
    name: "Signature Glow Facial",
    category: "Skin",
    price: 3500,
    durationMin: 60,
    description:
      "Deep cleanse, exfoliation, hydrating mask and relaxing face massage for instant glow.",
  },
  {
    id: "facial-hydra",
    name: "HydraGlow Facial",
    category: "Skin",
    price: 5500,
    durationMin: 75,
    description:
      "Advanced hydra-dermabrasion facial for deep hydration, clear pores and even skin tone.",
  },
  {
    id: "waxing-full",
    name: "Full Body Waxing",
    category: "Skin",
    price: 3000,
    durationMin: 60,
    description:
      "Gentle, hygienic full-body waxing with soothing after-care lotion.",
  },
  {
    id: "threading",
    name: "Eyebrow Threading & Tint",
    category: "Skin",
    price: 500,
    durationMin: 20,
    description:
      "Perfectly shaped brows with threading, plus optional tint for a fuller look.",
  },
  // Nails
  {
    id: "manicure",
    name: "Classic Manicure",
    category: "Nails",
    price: 1200,
    durationMin: 40,
    description:
      "Soak, shaping, cuticle care, polish and hand massage.",
  },
  {
    id: "pedicure",
    name: "Spa Pedicure",
    category: "Nails",
    price: 1800,
    durationMin: 50,
    description:
      "Foot soak, scrub, callus care, massage and polish — walk out feeling brand new.",
  },
  {
    id: "nails-acrylic",
    name: "Acrylic / Gel Nails",
    category: "Nails",
    price: 4000,
    durationMin: 90,
    description:
      "Full acrylic or gel extensions with your choice of colour, french or nail art.",
  },
  // Bridal
  {
    id: "bridal-makeup",
    name: "Bridal Makeup + Hair",
    category: "Bridal",
    price: 25000,
    durationMin: 180,
    description:
      "Complete bridal look: HD makeup, hairstyling, dupatta setting and lashes. Trial included.",
  },
  {
    id: "party-makeup",
    name: "Party Makeup",
    category: "Bridal",
    price: 5000,
    durationMin: 60,
    description:
      "Glam party makeup with hairstyling — perfect for engagements, dinners and events.",
  },
  {
    id: "mehndi",
    name: "Mehndi Application",
    category: "Bridal",
    price: 3000,
    durationMin: 90,
    description:
      "Beautiful bridal or party mehndi designs applied by our expert henna artist.",
  },
];

export function getService(id) {
  return SERVICES.find((s) => s.id === id);
}

export function formatPrice(pkr) {
  return "Rs " + pkr.toLocaleString("en-PK");
}

// ── Reviews (sample testimonials) ──────────────────────────────────────────
export const REVIEWS = [
  {
    name: "Ayesha Khan",
    service: "Bridal Makeup + Hair",
    rating: 5,
    date: "Nov 2026",
    text: "Best salon experience of my life! My bridal makeup stayed perfect from morning till late night. The team was so sweet and professional.",
  },
  {
    name: "Fatima Malik",
    service: "Hair Colour / Balayage",
    rating: 5,
    date: "Nov 2026",
    text: "I showed them a photo and they matched the colour exactly. My hair feels healthier than before the colour. Highly recommended!",
  },
  {
    name: "Sana Ahmed",
    service: "Signature Glow Facial",
    rating: 5,
    date: "Oct 2026",
    text: "Booked online in 2 minutes and got a WhatsApp confirmation right away. The glow facial is worth every rupee — my skin was shining for days.",
  },
  {
    name: "Mahnoor Raza",
    service: "Acrylic / Gel Nails",
    rating: 4,
    date: "Oct 2026",
    text: "Beautiful nail art and very clean place. The only small thing — weekend slots fill up fast, so book early!",
  },
  {
    name: "Hira Shah",
    service: "Keratin Treatment",
    rating: 5,
    date: "Sep 2026",
    text: "After keratin my hair is so smooth, no more daily straightening. Staff explained all after-care clearly. Will come back every 3 months.",
  },
];

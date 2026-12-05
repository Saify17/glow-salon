# Glow Salon — Booking Website

A complete salon booking website built with **React 19 + Vite + Tailwind CSS v4**.
Built as a portfolio sample for Fiverr web-development gigs.

> **Fictional brand:** "Glow Salon" is a made-up salon (Multan, Pakistan) created
> to demonstrate the work. All services, prices, reviews and contact details
> are sample data — swap them for a real client's details before selling it.

## Features (v5)

- **S8 fanned collage hero (Saify's pick)** — cream background, headline left,
  three real photos fanned with white polaroid borders + captions ("The Studio"
  interior, "Facials", "Bridal") + gold sparkles; subtle 3D pointer tilt on
  the whole fan; stats as a plain row (14+ / 2,500+ / 4.9★) like the sample.
  The v4 feathered hero, floating rating card and floating combo card are gone
  (the S8 sample has neither). **Bridal card is FACELESS**: pink + white rose
  bouquet held by the bride — the old B&W face close-up (`svc-bridal.jpg`)
  was removed from the hero on Saify's order. **v5.1 (2026-12-05):** on
  Saify's "bas image badal do ye black in white wali" the B&W face photo is
  now gone from the Bridal Makeup service card too — replaced with a
  DIFFERENT faceless photo, the bride from behind in her veil
  (`svc-bridal-veil.jpg`); the file `svc-bridal.jpg` was deleted from the
  project. Only the image changed — no rating card or combo card brought back.
- **Deep rose / burgundy theme** — refined deep-rose gradients, warm cream
  backgrounds, charcoal text, subtle gold accents; rose only as a restrained
  accent (no bubblegum pink anywhere); self-hosted Inter + Playfair Display
  fonts (zero external requests)
- **"Today's availability" pill** (slots left today), scroll-reveal animations
  (IntersectionObserver), hover lift + image zoom on cards, marquee strip,
  auto-rotating testimonial slider
- **Gallery lightbox** (click any photo, keyboard ← → / Esc), FAQ accordion,
  floating WhatsApp button, sticky glass navbar + mobile menu
- **Complete sections** — hero, about/intro, services, gallery, stylists/team,
  reviews, FAQ, location + hours (live open-now indicator), contact, footer
- **Distinct photo per card** — 25 photos, zero repeats anywhere
- **Services + prices** — 14 services across Hair, Skin, Nails and Bridal,
  with category filters (Rs prices, durations included)
- **Booking flow (3 steps)** — pick a service → pick a date (next 14 days,
  Sundays closed) → pick a time slot (10 AM – 7 PM). Already-booked slots
  are crossed out automatically
- **Booking form** — name + phone (validated) + optional note
- **Confirmation screen** — booking reference (e.g. `GS-X7K2P`), full summary
- **WhatsApp confirmation** — one tap opens WhatsApp with the booking details
  pre-filled (`wa.me` link; number set in `src/lib/config.js`)
- **Admin panel** — stats (total / confirmed / today / est. revenue), filter
  (upcoming / all / cancelled), view and cancel bookings
- **Reviews section** — 5 sample testimonials with star ratings
- **Fully responsive** — mobile-first layout, works on phone, tablet and desktop

> **v5 deploy — HELD, not deployed.** Netlify deploy credits ran out on
> 2026-12-05 ("Cyber Knights" team; the dental v4 deploy was blocked the same
> day). The verified zip `salon-booking-v5-dist.zip` is ready; redeploy to the
> same site after the billing cycle resets (after Dec 8) or after an upgrade.
> **v5.1 (2026-12-05):** the zip was rebuilt with the Bridal Makeup service-card
> photo swap (faceless veil shot) — the Dec 9 deploy must use the NEW zip.
> Live site still shows v4 until then.

## Tech

- React 19, Vite 8, Tailwind CSS v4 (no extra UI library)
- No router — view switching with React state (home / booking / admin)
- No backend required for the demo

## How bookings are stored

**Default: localStorage** — bookings are saved in the visitor's browser
(`glow-salon-bookings-v1`), so the site works on any static host with zero
setup. Booked slots are blocked for other bookings on the same date.

**Optional: Firebase Firestore** — the code path is ready in
`src/lib/firebase.js` (same functions, same data shape). To switch:

1. Create a project at https://console.firebase.google.com, enable
   Firestore + Authentication
2. `npm install firebase`
3. Paste your web app config into `FIREBASE_CONFIG` and set
   `FIREBASE_ENABLED = true`
4. Replace the stub functions at the bottom of `src/lib/firebase.js` with
   the real implementation in the comment block
5. Rebuild — `src/lib/bookings.js` then reads/writes Firestore automatically.
   (For a real client, also add Firebase Auth to protect the admin panel.)

## Run locally

```bash
npm install
npm run dev      # dev server, usually http://localhost:5173
npm run build    # production build → dist/
npm run preview  # serve the production build locally
```

## Deploy to Netlify

**Option A — drag & drop (fastest, no account setup needed):**

1. `npm run build`
2. Open https://app.netlify.com/drop and drag the `dist/` folder onto the page
3. You get a live URL instantly (e.g. `https://glowsalon-xxxx.netlify.app`)

**Option B — Netlify CLI:**

```bash
npm install -g netlify-cli
netlify login
netlify deploy --dir=dist --prod
```

**Option C — connect GitHub (best for clients, auto-deploys on push):**

1. Push this folder to a GitHub repo
2. Netlify → Add new site → Import an existing project → pick the repo
3. Build settings: **Build command** `npm run build`, **Publish directory** `dist`
4. Deploy — every future `git push` redeploys automatically

## Photos (v5 — every photo distinct, zero repeats)

Real photos are bundled locally in `src/assets/` (Unsplash / Openverse, free
for commercial use). Every photo was viewed and checked before use under a
strict modesty rule: no glamour portraits, no bare shoulders, no figure shots.
Used photos are salon interiors, products/tools, hands-only shots, back-of-
head hair shots, or modest face-close-up treatment shots (mask / lipstick
application). Each service card, gallery tile, hero visual and about photo
uses its OWN file — nothing repeats anywhere on the page.

| File | What it shows | Use |
|---|---|---|
| `hero-salon-v4.jpg` | Warm cream/gold salon interior, gold-framed mirrors, no people | Hero collage — "The Studio" |
| `svc-bridal-bouquet.jpg` | Bride holding pink + white rose bouquet, NO face (Wikimedia Commons, CC BY-SA) | Hero collage — "Bridal" (v5; replaces the B&W face close-up) |
| `svc-haircut.jpg` | Blow-dry from behind, blonde bob (Openverse) | Women's Haircut |
| `svc-haircolor.jpg` | Back of head, rose-pink hair (Openverse) | Hair Colour |
| `hair-stylist.jpg` | Stylist blow-drying, fully clothed | Keratin |
| `hair-wash.jpg` | Hair wash at the basin, fully clothed | Hair Spa |
| `svc-facial-glow.jpg` | Glow mask brushed on, eyes closed (Openverse) | Signature Glow Facial |
| `skin-products.jpg` | Skincare serums, no people | HydraGlow Facial |
| `spa-still.jpg` | Towel, lotion, candle, tulips, no people | Full Body Waxing |
| `svc-threading.jpg` | Eyebrow threading in progress (Openverse) | Threading |
| `svc-manicure.jpg` | Red manicure, heart details, hands only (Openverse) | Manicure |
| `svc-pedicure.jpg` | Fresh pedicure, pink separators, feet only (Openverse) | Pedicure |
| `svc-acrylic.jpg` | Pink French acrylic nails, hands only (Openverse) | Acrylic / Gel Nails |
| `svc-bridal-veil.jpg` | Bride from behind — veil over braided updo, rose bouquet, NO face (Openverse, "Back Details" by aurostar739, CC BY 2.0; cropped to remove the groom at the frame edge) | Bridal Makeup (v5.1; replaces the B&W face close-up) |
| `svc-party.jpg` | Lipstick applied in profile (Openverse) | Party Makeup |
| `svc-mehndi.jpg` | Bridal mehndi hands + bangles (Openverse) | Mehndi |
| `gal-pink-salon.jpg` | Pink salon wall, dryers + chairs (Openverse) | Gallery |
| `gal-chairs.jpg` | Styling chairs + hood dryers (Openverse) | Gallery |
| `gal-scissors.jpg` | Hairdressing scissors on black (Openverse) | Gallery |
| `gal-brushes.jpg` | Makeup brushes + palette (Openverse) | Gallery |
| `gal-spa-stones.jpg` | Spa stones + pink orchids (Openverse) | Gallery |
| `gal-jewellery.jpg` | Bridal jewellery close-up (Openverse) | Gallery |
| `about-wash.jpg` | Wash stations + product shelves (Openverse) | About |
| `interior-bw.jpg` | Salon interior, one tiny distant clothed figure | About |
| `decor-tulip.jpg` | Pink tulip on white (Openverse) | About accent |

Rejected during review (NOT used): watermarked stock photos, men's
barbershop interiors, face-forward glamour portraits, bare-shoulder shots,
figure shots, and any photo with burnt-in text or logos. Fonts are
self-hosted in `public/fonts/` (Inter + Playfair Display variable fonts,
Google Fonts OFL) — the site makes zero external requests.

## Photos (v2 — superseded)

Real photos are bundled locally in `src/assets/` (Unsplash, free to use).
Every photo was viewed and checked before use under a strict modesty rule:
no glamour portraits, no bare shoulders, no figure shots. Used photos are
salon interiors, products/tools, hands-only shots, or back-of-head hair shots
with everyone fully clothed.

| File | What it shows | Use |
|---|---|---|
| `hero-salon.jpg` | Modern salon interior, chairs + mirrors, no people | Hero |
| `interior-bw.jpg` | Salon interior, one tiny distant fully-clothed figure | Gallery |
| `hair-blowdry.jpg` | Blow-dry from behind — hands + back of head only | Hair category |
| `hair-stylist.jpg` | Stylist blow-drying, both fully clothed in loose sweaters | Gallery |
| `hair-wash.jpg` | Hair wash at the basin, both fully clothed | Gallery |
| `nails-dark.jpg` | Manicured hand, black + tortoiseshell nails (hands only) | Nails category |
| `nails-pink.jpg` | Pink nail polish being applied (hands only) | Gallery |
| `skin-products.jpg` | Skincare product tubes, no people | Skin category |
| `makeup-flatlay.jpg` | Makeup palette + brushes, no people | Bridal category |
| `spa-still.jpg` | Towel, lotion bottle, candle, tulips, no people | Gallery |

Rejected during review (NOT used): a men's barbershop interior (wrong vibe
for a women's beauty salon) and a bare-shoulder hair-colour portrait (fails
the modesty rule).

## Project structure

```
src/
  App.jsx                  — view switching (home / booking / admin)
  main.jsx                 — entry point
  index.css                — Tailwind v4 + brand theme
  data/services.js         — services, prices, reviews
  lib/config.js            — salon name, address, WhatsApp number, hours, slots
  lib/bookings.js          — booking store (localStorage ↔ Firestore switch)
  lib/firebase.js          — Firestore config + implementation (disabled by default)
  assets/                  — local photos (see "Photos" above) + images.js
  components/
    Header.jsx  Hero.jsx  ServicesSection.jsx  Gallery.jsx  BookingFlow.jsx
    Reviews.jsx  AdminPanel.jsx  Footer.jsx
```

## Customising for a real client

- Salon details (name, address, phone, WhatsApp): `src/lib/config.js`
- Services/prices: `src/data/services.js` (add/remove objects in `SERVICES`)
- Reviews: `REVIEWS` in `src/data/services.js`
- Colours: brand palette in `src/index.css` (`@theme --color-brand-*`)

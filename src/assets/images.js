// ── Local photos — Glow Salon v4 ──────────────────────────────────────────
// Every photo was viewed and checked before use. Modesty rule applied:
// no glamour portraits, no bare shoulders, no figure shots. Used photos are
// salon interiors, products/tools, hands-only shots, back-of-head hair shots,
// or modest face-close-up treatment shots (mask / lipstick application).
// ZERO repeats: every service card, gallery tile, hero visual and about
// photo uses its own distinct file. Sources: Unsplash / Openverse (CC,
// commercial use). Full source list in README.md "Photos (v3)".
import heroSalon from "./hero-salon-v4.jpg";
import interiorBw from "./interior-bw.jpg";
import hairStylist from "./hair-stylist.jpg";
import hairWash from "./hair-wash.jpg";
import skinProducts from "./skin-products.jpg";
import spaStill from "./spa-still.jpg";
import svcHaircut from "./svc-haircut.jpg";
import svcHaircolor from "./svc-haircolor.jpg";
import svcFacialGlow from "./svc-facial-glow.jpg";
import svcThreading from "./svc-threading.jpg";
import svcManicure from "./svc-manicure.jpg";
import svcPedicure from "./svc-pedicure.jpg";
import svcAcrylic from "./svc-acrylic.jpg";
import svcBridalVeil from "./svc-bridal-veil.jpg";
import svcBridalBouquet from "./svc-bridal-bouquet.jpg";
import svcParty from "./svc-party.jpg";
import svcMehndi from "./svc-mehndi.jpg";
import galPinkSalon from "./gal-pink-salon.jpg";
import galChairs from "./gal-chairs.jpg";
import galScissors from "./gal-scissors.jpg";
import galBrushes from "./gal-brushes.jpg";
import galSpaStones from "./gal-spa-stones.jpg";
import galJewellery from "./gal-jewellery.jpg";
import aboutWash from "./about-wash.jpg";
import decorTulip from "./decor-tulip.jpg";

export const IMAGES = {
  heroSalon,
  interiorBw,
  hairStylist,
  hairWash,
  skinProducts,
  spaStill,
  svcHaircut,
  svcHaircolor,
  svcFacialGlow,
  svcThreading,
  svcManicure,
  svcPedicure,
  svcAcrylic,
  svcBridalVeil,
  svcBridalBouquet,
  svcParty,
  svcMehndi,
  galPinkSalon,
  galChairs,
  galScissors,
  galBrushes,
  galSpaStones,
  galJewellery,
  aboutWash,
  decorTulip,
};

// One DISTINCT photo per service — never shared between cards.
export const SERVICE_IMAGES = {
  "haircut-women": { src: svcHaircut, alt: "Blow-dry styling from behind — fresh cut, soft waves" },
  "hair-color": { src: svcHaircolor, alt: "Back of head with rose-pink coloured hair" },
  "keratin": { src: hairStylist, alt: "Stylist smoothing hair with a blow-dryer for a silky finish" },
  "hair-spa": { src: hairWash, alt: "Relaxing hair wash at the basin" },
  "facial-glow": { src: svcFacialGlow, alt: "Glow facial mask being brushed on" },
  "facial-hydra": { src: skinProducts, alt: "Hydrating skincare serums and creams" },
  "waxing-full": { src: spaStill, alt: "Fresh towels, lotion and candle — calm spa corner" },
  "threading": { src: svcThreading, alt: "Eyebrow threading in progress" },
  "manicure": { src: svcManicure, alt: "Red manicure with tiny heart details" },
  "pedicure": { src: svcPedicure, alt: "Fresh pedicure with pink toe separators" },
  "nails-acrylic": { src: svcAcrylic, alt: "Pink French acrylic nails" },
  "bridal-makeup": { src: svcBridalVeil, alt: "Bride from behind — veil over braided updo, holding a rose bouquet" },
  "party-makeup": { src: svcParty, alt: "Party lipstick applied in profile" },
  "mehndi": { src: svcMehndi, alt: "Bridal mehndi hands with bangles" },
};

// Gallery strip — all distinct from the service photos.
export const GALLERY = [
  { src: galPinkSalon, alt: "Pink salon wall with hair dryers and styling chairs" },
  { src: galChairs, alt: "Styling chairs and hood dryers" },
  { src: galScissors, alt: "Professional hairdressing scissors" },
  { src: galBrushes, alt: "Makeup brushes and eyeshadow palette" },
  { src: galSpaStones, alt: "Spa stones with pink orchids" },
  { src: galJewellery, alt: "Bridal jewellery close-up" },
];

// About / intro collage.
export const ABOUT_IMAGES = {
  main: { src: aboutWash, alt: "Wash stations and product shelves" },
  overlap: { src: interiorBw, alt: "Inside the salon — styling chairs and mirrors" },
  accent: { src: decorTulip, alt: "Pink tulip" },
};

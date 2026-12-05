// ── Firebase (Firestore) — OPTIONAL, disabled by default ──────────────────
// The live demo stores bookings in the browser (localStorage) so it works
// with zero setup. To switch to a real backend:
//
//   1. Create a Firebase project at https://console.firebase.google.com
//   2. Enable Firestore Database (production mode) + Authentication
//      (Anonymous or Email/Password for the admin panel).
//   3. `npm install firebase`
//   4. Paste your web app config below and set FIREBASE_ENABLED = true.
//   5. Replace the stub functions at the bottom of this file with the real
//      implementation (provided in the comment block). `src/lib/bookings.js`
//      will then read/write Firestore instead of localStorage — no other
//      code changes needed.
//
// Firestore data model:
//   collection "bookings" — one document per booking:
//     { serviceId, serviceName, price, date (YYYY-MM-DD), time ("HH:MM"),
//       name, phone, note, status: "confirmed" | "cancelled",
//       createdAt: serverTimestamp() }

export const FIREBASE_ENABLED = false;

// TODO: paste your Firebase web app config here (Project settings →
// "Your apps" → Web app). Keep these keys out of public repos for real
// client work — for a demo they are safe to ship, but prefer environment
// variables (VITE_FIREBASE_API_KEY etc.) in production.
export const FIREBASE_CONFIG = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID",
};

/*
 // ── Real implementation — uncomment after `npm install firebase` ─────────
 // (and delete the stub functions below)
 import { initializeApp } from "firebase/app";
 import {
   getFirestore, collection, addDoc, getDocs, query, orderBy,
   doc, updateDoc, serverTimestamp, where,
 } from "firebase/firestore";

 let db = null;
 export function getDb() {
   if (!db) db = getFirestore(initializeApp(FIREBASE_CONFIG));
   return db;
 }

 export async function saveBookingToFirestore(booking) {
   const ref = await addDoc(collection(getDb(), "bookings"), {
     ...booking,
     createdAt: serverTimestamp(),
   });
   return { ...booking, id: ref.id };
 }

 export async function fetchBookingsFromFirestore() {
   const snap = await getDocs(
     query(collection(getDb(), "bookings"), orderBy("createdAt", "desc"))
   );
   return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
 }

 export async function cancelBookingInFirestore(id) {
   await updateDoc(doc(getDb(), "bookings", id), { status: "cancelled" });
 }

 export async function fetchBookingsForDateFromFirestore(date) {
   const snap = await getDocs(
     query(
       collection(getDb(), "bookings"),
       where("date", "==", date),
       where("status", "==", "confirmed")
     )
   );
   return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
 }
*/

// ---- Stubs: these throw until Firebase is wired up (see above) -----------
function notConfigured() {
  throw new Error(
    "Firebase is not configured. Set FIREBASE_ENABLED = true in " +
      "src/lib/firebase.js, paste your config, run `npm install firebase`, " +
      "and uncomment the real implementation above."
  );
}

export async function saveBookingToFirestore() {
  notConfigured();
}

export async function fetchBookingsFromFirestore() {
  notConfigured();
}

export async function cancelBookingInFirestore() {
  notConfigured();
}

export async function fetchBookingsForDateFromFirestore() {
  notConfigured();
}

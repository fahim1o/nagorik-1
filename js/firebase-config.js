/* =========================================================
   FIREBASE CONFIGURATION (NagorikBondhu v5.0)
   Compat v10 setup for static HTML/JS + Vercel
   Project: nagorikbondhu-4d09e
   ========================================================= */
const firebaseConfig = {
  apiKey: "AIzaSyAzJ6s_CSpgPwUjT4QJzheyU8ybcvBcr4I",
  authDomain: "nagorikbondhu-4d09e.firebaseapp.com",
  projectId: "nagorikbondhu-4d09e",
  storageBucket: "nagorikbondhu-4d09e.firebasestorage.app",
  messagingSenderId: "934135338977",
  appId: "1:934135338977:web:af6d19c8f06e2bee4fa4a0",
  measurementId: "G-ZYZNC4T6R1"
};

window.IS_FIREBASE_CONFIGURED =
  Boolean(firebaseConfig.apiKey && !firebaseConfig.apiKey.startsWith("YOUR_"));

window.fbAuth = null;
window.fbDb = null;

if (window.IS_FIREBASE_CONFIGURED && typeof firebase !== "undefined") {
  try {
    firebase.initializeApp(firebaseConfig);
    window.fbAuth = firebase.auth();
    window.fbDb = firebase.firestore();
  } catch (err) {
    console.error("Firebase init error:", err);
    window.IS_FIREBASE_CONFIGURED = false;
  }
} else {
  console.warn("Firebase unavailable. Running in offline demo mode.");
}

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/**
 * FIREBASE SETUP INSTRUCTIONS:
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project or select an existing one.
 * 3. Go to Project Settings > General > Your apps and add a Web App.
 * 4. Copy the firebaseConfig object and replace the placeholders below.
 * 5. Go to Build > Authentication > Sign-in method and enable:
 *    - Google
 *    - Phone
 *    - Email/Password
 * 6. Go to Build > Firestore Database and create a database (Start in production or test mode).
 */

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

let app, auth, db;

try {
  // Only initialize if API key is replaced to prevent console errors
  if (firebaseConfig.apiKey !== "YOUR_API_KEY") {
    app = initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
    console.log("Firebase initialized successfully.");
  } else {
    console.warn("Firebase config is missing. Please update firebaseConfig in firebase.js.");
  }
} catch (error) {
  console.error("Firebase initialization error:", error);
}

export { auth, db };

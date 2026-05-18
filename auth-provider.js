import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { doc, getDoc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { auth, db } from "./firebase.js";

// Global state to hold the current user
export let currentUser = null;

// Listeners for UI updates
const authListeners = [];

export const onAuthChange = (callback) => {
  authListeners.push(callback);
};

const notifyListeners = (user) => {
  authListeners.forEach(callback => callback(user));
};

/**
 * Creates or retrieves a user profile in Firestore.
 */
export const syncUserProfile = async (user) => {
  if (!db) return;
  const userRef = doc(db, "users", user.uid);
  const docSnap = await getDoc(userRef);

  if (!docSnap.exists()) {
    // Create new user document
    try {
      await setDoc(userRef, {
        uid: user.uid,
        name: user.displayName || "VUrban User",
        email: user.email || "",
        phone: user.phoneNumber || "",
        photoURL: user.photoURL || "",
        provider: user.providerData[0]?.providerId || "unknown",
        createdAt: serverTimestamp(),
      });
      console.log("User profile created in Firestore.");
    } catch (error) {
      console.error("Error creating user profile in Firestore:", error);
    }
  } else {
    console.log("User profile already exists in Firestore.");
  }
};

/**
 * Persistent login session listener
 */
if (auth) {
  onAuthStateChanged(auth, async (user) => {
    if (user) {
      currentUser = user;
      await syncUserProfile(user);
      notifyListeners(user);
    } else {
      currentUser = null;
      notifyListeners(null);
    }
  });
}

/**
 * Logout functionality
 */
export const logoutUser = async () => {
  if (!auth) return;
  try {
    await signOut(auth);
    console.log("User signed out.");
  } catch (error) {
    console.error("Sign out error:", error);
  }
};

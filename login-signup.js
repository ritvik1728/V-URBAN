import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { auth } from "./firebase.js";

// Utility for toast messages (assumes a global showToast exists in script.js)
const toast = (msg) => {
  if (window.showToast) window.showToast(msg);
  else alert(msg);
};

// 1. Google Sign In
const googleLoginBtn = document.getElementById('btn-google-login');
if (googleLoginBtn) {
  googleLoginBtn.addEventListener('click', async () => {
    if (!auth) return toast("Firebase not configured.");
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      toast(`Welcome, ${result.user.displayName || 'User'}!`);
      document.getElementById('auth-close')?.click();
    } catch (error) {
      console.error("Google sign in error:", error);
      toast(error.message);
    }
  });
}

// 2. Email/Password Signup
const signupForm = document.getElementById('signup-form');
if (signupForm) {
  signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!auth) return toast("Firebase not configured.");
    
    const name = signupForm.querySelector('input[type="text"]').value;
    const email = signupForm.querySelector('input[type="email"]').value;
    const password = signupForm.querySelector('input[type="password"]').value;
    const btn = signupForm.querySelector('button[type="submit"]');
    
    try {
      btn.textContent = "CREATING...";
      btn.disabled = true;
      const result = await createUserWithEmailAndPassword(auth, email, password);
      // Can update profile with name here if desired
      toast("Account created successfully!");
      document.getElementById('auth-close')?.click();
    } catch (error) {
      console.error("Signup error:", error);
      toast(error.message);
    } finally {
      btn.textContent = "CREATE ACCOUNT";
      btn.disabled = false;
    }
  });
}

// 3. Email/Password Login
const loginForm = document.getElementById('login-form');
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!auth) return toast("Firebase not configured.");
    
    const email = loginForm.querySelector('input[type="email"]').value;
    const password = loginForm.querySelector('input[type="password"]').value;
    const btn = loginForm.querySelector('button[type="submit"]');
    
    try {
      btn.textContent = "SIGNING IN...";
      btn.disabled = true;
      await signInWithEmailAndPassword(auth, email, password);
      toast("Successfully logged in.");
      document.getElementById('auth-close')?.click();
    } catch (error) {
      console.error("Login error:", error);
      toast(error.message);
    } finally {
      btn.textContent = "SIGN IN";
      btn.disabled = false;
    }
  });
}

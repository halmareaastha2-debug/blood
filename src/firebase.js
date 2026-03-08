import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB4FzlhEnrXroBuZOWmAok6Avo_FyPjX5U",
  authDomain: "blood-bank-system-40fe7.firebaseapp.com",
  projectId: "blood-bank-system-40fe7",
  storageBucket: "blood-bank-system-40fe7.appspot.com",
  messagingSenderId: "640602799422",
  appId: "1:640602799422:web:8584d53093720db5fb806f",
  measurementId: "G-0PHHNL572Q"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Authentication
const auth = getAuth(app);

// Google provider
const provider = new GoogleAuthProvider();

// Firestore database
const db = getFirestore(app);

export { auth, provider, db };
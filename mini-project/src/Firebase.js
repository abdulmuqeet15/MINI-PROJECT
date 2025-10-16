// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore"; // <-- Added import for Firestore
import { getAuth } from "firebase/auth";       // <-- Added import for Auth

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBpPHwb25SCNurRSpGXdYU4epVPMc2ok9w",
  authDomain: "submission-platform-9bfcf.firebaseapp.com",
  projectId: "submission-platform-9bfcf",
  storageBucket: "submission-platform-9bfcf.firebasestorage.app",
  messagingSenderId: "38466085609",
  appId: "1:38466085609:web:7ec576570affc884584678",
  measurementId: "G-8R1BRPQNC0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services and export them for use in other files
export const db = getFirestore(app);
export const auth = getAuth(app);
export const analytics = getAnalytics(app); 

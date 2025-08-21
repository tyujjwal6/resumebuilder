// src/lib/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyAjlyeThjnNdF8yystYdleEeeksYseqjc8",
  authDomain: "resume-5cd1a.firebaseapp.com",
  projectId: "resume-5cd1a",
  storageBucket: "resume-5cd1a.firebasestorage.app",
  messagingSenderId: "266215123890",
  appId: "1:266215123890:web:ab69d4c7d067ae4b1fd2ab",
  measurementId: "G-FSWTLVDYQW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app); 
export const analytics = getAnalytics(app);
export const auth = getAuth(app);
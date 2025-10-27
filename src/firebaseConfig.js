// src/firebaseConfig.js

// استيراد وظائف Firebase التي سنحتاجها
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAnalytics } from "firebase/analytics";

// إعدادات مشروعك من Firebase
const firebaseConfig = {
  apiKey: "AIzaSyC-iwxfqEGFxZgpFVHRoOWcUlUXWw3Sk-Y",
  authDomain: "royal-training-app.firebaseapp.com",
  projectId: "royal-training-app",
  storageBucket: "royal-training-app.firebasestorage.app",
  messagingSenderId: "345017187935",
  appId: "1:345017187935:web:42e33ba3150a60d5a4a5ea",
  measurementId: "G-2FFHHVKKVK"
};

// تهيئة التطبيق
const app = initializeApp(firebaseConfig);

// وحدات Firebase التي سنستخدمها
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const analytics = getAnalytics(app);

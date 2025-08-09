// firebase-config.js

// Import modular functions with full CDN paths
import { initializeApp } from 'https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js';
import { getFirestore, collection, writeBatch, doc } from 'https://www.gstatic.com/firebasejs/9.23.0/firebase-firestore.js';

// Your Firebase project configuration
const firebaseConfig = {
  apiKey: "AIzaSyDahKyJcSRuBwpyxvEUFb7IZ8VVq4ggzPA",
  authDomain: "bibliotec-aedd7.firebaseapp.com",
  projectId: "bibliotec-aedd7",
  storageBucket: "bibliotec-aedd7.firebasestorage.app",
  messagingSenderId: "977824859875",
  appId: "1:977824859875:web:9b414b18eb9ec56d59e7d6",
  measurementId: "G-1RY50GZQE8"
};

// Initialize the Firebase app
const app = initializeApp(firebaseConfig);

// Get and export the service instances
export const auth = getAuth(app);
export const db = getFirestore(app);
export const booksCollection = collection(db, 'books');
export const loansCollection = collection(db, 'loans');
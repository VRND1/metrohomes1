import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

// 🔥 FIREBASE CONFIGURATION 🔥
// 
// ✅ CONFIGURATION UPDATED WITH REAL CREDENTIALS ✅

const firebaseConfig = {
  apiKey: "AIzaSyDBWVNn1IbGR1htrDHuo1UIBhuE5DdbdU0",
  authDomain: "metro-homes-19aa9.firebaseapp.com",
  projectId: "metro-homes-19aa9",
  storageBucket: "metro-homes-19aa9.firebasestorage.app",
  messagingSenderId: "816589037532",
  appId: "1:816589037532:web:e87833e8ecb6f66c387919"
};

// Initialize Firebase
let app;
try {
  app = initializeApp(firebaseConfig);
  console.log('✅ Firebase initialized successfully with real credentials!');
} catch (error) {
  console.error('❌ Firebase initialization failed:', error.message);
  throw error;
}

// Initialize Firebase services
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;

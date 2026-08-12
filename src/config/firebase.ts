import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  getAuth,
  getReactNativePersistence,
  initializeAuth
} from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Deine Config (lass diese so wie sie ist)
const firebaseConfig = {
  apiKey: "AIzaSyABVOgEMB_N0PcDTyh-mxYWJQu2HePrZG4",
  authDomain: "parlino-3c48a.firebaseapp.com",
  projectId: "parlino-3c48a",
  storageBucket: "parlino-3c48a.firebasestorage.app",
  messagingSenderId: "556814854344",
  appId: "1:556814854344:web:32ada0cb67ef7af8a8ddfd",
  measurementId: "G-5KNQM48T0H"
};

// 1. App initialisieren (Check, ob sie schon läuft, um Fehler zu vermeiden)
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// 2. Auth mit AsyncStorage initialisieren
const auth = (() => {
  try {
    // Wenn Auth schon existiert, gib es zurück
    const existingAuth = getAuth(app);
    return existingAuth;
  } catch (e) {
    // Wenn nicht, initialisiere es neu mit Persistenz
    return initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage)
    });
  }
})();

// 3. Firestore
const db = getFirestore(app);

export { auth, db };


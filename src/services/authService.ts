import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
  signOut
} from 'firebase/auth';
import { auth } from '../config/firebase';

export const authService = {
  async register(email: string, pass: string) {
    const userCred = await createUserWithEmailAndPassword(auth, email, pass);
    await sendEmailVerification(userCred.user);
    return userCred;
  },

  async login(email: string, pass: string) {
    // Firebase merkt sich den Login intern. Wir speichern nichts extra in AsyncStorage.
    const userCred = await signInWithEmailAndPassword(auth, email, pass);
    return userCred.user;
  },

  async logout() {
  try {
    console.log("Versuche AsyncStorage zu leeren...");
    // Wir nutzen removeItem statt clear, das ist weniger fehleranfällig
    await AsyncStorage.removeItem('user_credentials').catch(() => {}); 
    // Falls du .clear() behalten willst, setze ein leeres .catch() dahinter
    await AsyncStorage.clear().catch(err => console.log("Storage bereits leer"));
  } catch (error) {
    console.log("Speicher-Bereinigung übersprungen");
  }

  try {
    console.log("Melde Firebase ab...");
    await signOut(auth);
  } catch (error) {
    console.error("Firebase Logout Fehler:", error);
  }
}
};
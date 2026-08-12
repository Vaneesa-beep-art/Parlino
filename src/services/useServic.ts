import AsyncStorage from '@react-native-async-storage/async-storage';
import { signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from '../config/firebase';

export const userService = {
  async getUserProfile(uid: string) {
    const userRef = doc(db, 'users', uid);
    const snap = await getDoc(userRef);
    return snap.exists() ? snap.data() : null;
  },

  async updateFavoriteDino(uid: string, dinoId: string) {
    const userRef = doc(db, 'users', uid);
    return await setDoc(userRef, { favoriteDino: dinoId }, { merge: true });
  },

  async logoutUser() {
    try {
      console.log("Bereinige Speicher und melde ab...");
      await AsyncStorage.clear(); // Löscht alle lokalen Daten
      await signOut(auth);        // Meldet Firebase-Sitzung ab
    } catch (error) {
      console.error("Fehler beim Logout-Prozess:", error);
      throw error;
    }
  }
};
import { doc, onSnapshot, updateDoc } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { auth, db } from '../config/firebase';

export const useProfile = () => {
  const [selectedDino, setSelectedDino] = useState<string>('trex');
  const [loading, setLoading] = useState(true);
  const user = auth.currentUser;

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }

    // ON SNAPSHOT ist die Lösung! 
    // Es lauscht live auf Änderungen in der Datenbank.
    const userDocRef = doc(db, 'users', user.uid);
    
    const unsubscribe = onSnapshot(userDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        // Sobald im Profil 'changeDino' gerufen wird, 
        // kommt hier der neue Wert an und alle Screens aktualisieren sich!
        setSelectedDino(data.selectedDino || 'trex');
      }
      setLoading(false);
    }, (error) => {
      console.error("Fehler beim Live-Update:", error);
      setLoading(false);
    });

    // Verbindung trennen, wenn der Hook nicht mehr gebraucht wird
    return () => unsubscribe();
  }, [user]);

  const changeDino = async (dinoId: string) => {
    if (!user) return;
    try {
      const userDocRef = doc(db, 'users', user.uid);
      await updateDoc(userDocRef, { selectedDino: dinoId });
      // WICHTIG: Wir brauchen hier kein lokales setState mehr, 
      // da onSnapshot das für uns erledigt!
    } catch (error) {
      console.error("Fehler beim Speichern des Dinos:", error);
    }
  };

  const logout = async () => {
    await auth.signOut();
  };

  return { user, selectedDino, changeDino, logout, loading };
};
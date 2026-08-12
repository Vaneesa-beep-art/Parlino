import { getAuth } from 'firebase/auth';
import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { db } from '../config/firebase';
import { storyChaptersData } from '../data/story'; // Importiere deine Lektionsdaten

export const useUserStats = () => {
  const [stats, setStats] = useState({ 
    progress: 0, 
    wordsLearned: 0, 
    streak: 0,
    favoriteDino: 'trex' // Standardwert, falls nichts gewählt ist
  });
  const [loading, setLoading] = useState(true);
  
  const auth = getAuth();
  const user = auth.currentUser;

  useEffect(() => {
    // Falls kein User eingeloggt ist, brechen wir ab
    if (!user) {
      setLoading(false);
      return;
    }

    const userRef = doc(db, "users", user.uid);
    
    // Echtzeit-Listener (onSnapshot ist super für Live-Updates!)
    const unsubscribe = onSnapshot(userRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.data();
        
        // --- LOGIK FÜR FORTSCHRITT ---
        // Wir zählen, wie viele IDs im Array 'completedLessons' sind
        const completedCount = data.completedLessons?.length || 0;
        const totalLessons = storyChaptersData.length;
        
        // Prozent berechnen
        const calculatedProgress = totalLessons > 0 
          ? Math.round((completedCount / totalLessons) * 100) 
          : 0;

        setStats({
          progress: calculatedProgress,
          wordsLearned: data.wordsLearned ?? 0,
          streak: data.streak ?? 0,
          favoriteDino: data.favoriteDino ?? 'trex',
        });
      } else {
        // Falls das Dokument noch gar nicht existiert (neuer User)
        // Bleiben die Standardwerte aus dem Initial State erhalten
      }
      setLoading(false);
    }, (error) => {
      console.error("Firestore Error im useUserStats Hook:", error);
      setLoading(false);
    });

    // Cleanup: Listener beenden, wenn die Komponente verlassen wird
    return () => unsubscribe();
  }, [user]);

  return { stats, user, loading };
};
import { arrayUnion, doc, updateDoc } from 'firebase/firestore';
import { db } from '../config/firebase'; // Pfad anpassen

export const completeLesson = async (userId: string, lessonId: string) => {
  const userRef = doc(db, "users", userId);
  
  // Füge die lessonId zum Array 'completedLessons' hinzu
  await updateDoc(userRef, {
    completedLessons: arrayUnion(lessonId)
  });
};
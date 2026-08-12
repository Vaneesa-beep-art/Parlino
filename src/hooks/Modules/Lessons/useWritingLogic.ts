import { useEffect, useState } from 'react';
import { Lesson } from '../../../data/chapters';

export const useWritingLogic = (lesson: Lesson) => {
  const [input, setInput] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  // WICHTIG: Setzt die Felder zurück, wenn eine neue Lektion geladen wird
  useEffect(() => {
    setInput('');
    setIsSubmitted(false);
    setIsCorrect(false);
  }, [lesson.id]);

  const checkAnswer = () => {
    if (!input.trim()) return; // Nichts tun bei leerem Feld

    const userAnswer = input.trim().toLowerCase();
    const correctAnswer = lesson.correctAnswer?.trim().toLowerCase();

    // Bonus-Check: Falls die Antwort italienische Sonderzeichen hat (z.B. à, è, ì)
    // könnte man hier noch eine Ersetzung einbauen, falls die Tastatur des Nutzers das nicht kann.
    
    setIsCorrect(userAnswer === correctAnswer);
    setIsSubmitted(true);
  };

  return {
    input,
    setInput: (text: string) => {
      setInput(text);
      if (isSubmitted) setIsSubmitted(false); // Versteckt das Feedback, wenn man weiter tippt
    },
    isSubmitted,
    isCorrect,
    checkAnswer,
  };
};
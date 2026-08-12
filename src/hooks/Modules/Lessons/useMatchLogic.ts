import { useEffect, useState } from 'react';
import { Lesson } from '../../../data/chapters';

export const useMatchLogic = (lesson: Lesson) => {
  // Speichert Wort und Seite: { word: "ciao", side: "left" }
  const [selection, setSelection] = useState<{ word: string; side: 'left' | 'right' } | null>(null);
  const [matches, setMatches] = useState<string[]>([]);
  const [shuffledRight, setShuffledRight] = useState<string[]>([]);

  useEffect(() => {
    if (lesson.pairs) {
      const rightWords = lesson.pairs.map(p => p.right);
      const shuffled = [...rightWords].sort(() => Math.random() - 0.5);
      setShuffledRight(shuffled);
    }
    setMatches([]);
    setSelection(null);
  }, [lesson.id]);

  const handleWordPress = (word: string, side: 'left' | 'right') => {
    // 1. Prüfen, ob das Wort bereits gematcht wurde
    const isAlreadyMatched = side === 'left' 
      ? matches.includes(word)
      : matches.some(leftWord => lesson.pairs?.find(p => p.left === leftWord && p.right === word));
    
    if (isAlreadyMatched) return;

    // 2. Erste Auswahl oder Wechsel der gleichen Seite
    if (!selection || selection.side === side) {
      setSelection({ word, side });
      return;
    }

    // 3. Match prüfen (andere Seite wurde geklickt)
    const leftWord = side === 'left' ? word : selection.word;
    const rightWord = side === 'right' ? word : selection.word;

    const correctPair = lesson.pairs?.find(
      (p) => p.left === leftWord && p.right === rightWord
    );

    if (correctPair) {
      setMatches((prev) => [...prev, leftWord]);
      setSelection(null);
    } else {
      setSelection(null); // Reset bei Fehler
    }
  };

  return {
    selection,
    matches,
    shuffledRight,
    handleWordPress,
    isComplete: matches.length === (lesson.pairs?.length || 0),
  };
};
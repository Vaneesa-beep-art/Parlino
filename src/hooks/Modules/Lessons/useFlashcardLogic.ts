import { useState } from 'react';

export const useFlashcardLogic = () => {
  const [isFlipped, setIsFlipped] = useState(false);

  const flipCard = () => {
    setIsFlipped(!isFlipped);
  };

  return {
    isFlipped,
    flipCard,
    resetCard: () => setIsFlipped(false)
  };
};
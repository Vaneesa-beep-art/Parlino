import { useEffect, useState } from 'react'; // useEffect hinzugefügt
import { Lesson } from '../../../data/chapters';

export const useChoiceLogic = (lesson: Lesson) => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    setSelectedOption(null);
    setShowResult(false);
  }, [lesson.id]);

  const selectOption = (option: string) => {
    if (showResult) return; 

    setSelectedOption(option);
    setShowResult(true);
  };

  return {
    selectedOption,
    showResult,
    selectOption,
    correctAnswer: lesson.correctAnswer
  };
};
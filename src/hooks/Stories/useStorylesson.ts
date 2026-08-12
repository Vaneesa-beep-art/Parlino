import { useEffect, useState } from 'react';
import { StoryLesson } from '../../data/story';
import { getStoryLessons } from '../../services/storyService';

export const useStoryLessons = (chapterId: string) => {
  // State ist jetzt eine einzelne Lektion oder null
  const [lesson, setLesson] = useState<StoryLesson | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (chapterId) {
      getStoryLessons(chapterId).then((data) => {
        setLesson(data);
        setLoading(false);
      });
    }
  }, [chapterId]);

  // Wir geben 'lesson' zurück (Singular)
  return { lesson, loading };
};
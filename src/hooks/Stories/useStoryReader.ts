import { useEffect, useState } from 'react';
import { StoryChapter } from '../../data/story';
import { getStoryChapters } from '../../services/storyService';

export const useStoryChapters = () => {
  // Expliziter Typ für den State
  const [chapters, setChapters] = useState<StoryChapter[]>([]);

  useEffect(() => {
    getStoryChapters().then(setChapters);
  }, []);

  return { chapters };
};
import { StoryChapter, storyChaptersData, StoryLesson } from '../data/story';

export const getStoryChapters = async (): Promise<StoryChapter[]> => {
  return [...storyChaptersData].sort((a, b) => a.order - b.order);
};

export const getStoryLessons = async (chapterId: string): Promise<StoryLesson | null> => {
  const chapter = storyChaptersData.find(c => c.id === chapterId);
  return chapter ? chapter.lesson : null;
};

export const storyService = {
  getAllChapters: getStoryChapters,
  getLessonByChapter: getStoryLessons
};
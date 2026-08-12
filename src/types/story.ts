export type StoryLessonType = 'story';

export interface StoryLesson {
  id: string;
  title: string;
  type: StoryLessonType;
  order: number;
  question: string;
  content: string[];
}

export interface StoryChapter {
  id: string;
  title: string;
  desc: string;
  imageColor: string;
  order: number;
  lessons: StoryLesson[];
}
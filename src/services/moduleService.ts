import { Chapter, Lesson, chaptersData } from '../data/chapters';

export const moduleService = {
  // Gibt alle Kapitel zurück
  async getChapters(): Promise<Chapter[]> {
    return chaptersData;
  },

  async getLessons(chapterId: string): Promise<Lesson[]> {
    const chapter = chaptersData.find(c => c.id === chapterId);
    return chapter ? chapter.lessons : [];
  }
};
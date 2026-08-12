import { useEffect, useState } from 'react';
import { Lesson } from '../../../data/chapters';
import { moduleService } from '../../../services/moduleService';

export const useLessons = (chapterId: string) => {
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const data = await moduleService.getLessons(chapterId);
        setLessons(data);
      } catch (e) {
        console.error("Fehler beim Laden der Lektionen:", e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [chapterId]);

  return { lessons, loading };
};
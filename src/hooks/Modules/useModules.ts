import { useEffect, useState } from 'react';
import { Chapter } from '../../data/chapters';
import { moduleService } from '../../services/moduleService';

export const useModules = () => {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);

  const loadChapters = async () => {
    try {
      const data = await moduleService.getChapters();
      setChapters(data);
    } catch (error) {
      console.error("Fehler beim Laden der Module:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadChapters();
  }, []);

  return { chapters, loading, refresh: loadChapters };
};
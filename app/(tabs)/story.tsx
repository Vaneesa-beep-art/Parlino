import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ImageBackground, ScrollView, Text, View } from 'react-native';
import { StoryCard } from '../../src/components/Stories/StoryCard';
import { StoryChapter } from '../../src/data/story'; // Importiert dein Interface aus der .ts Datei
import { storyService } from '../../src/services/storyService';
import { storyCard as styles } from '../../src/styles/Stories/storyCard';

export default function StoryScreen() {
  const router = useRouter();
  const [chapters, setChapters] = useState<StoryChapter[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const data = await storyService.getAllChapters();
      setChapters(data);
    };
    loadData();
  }, []);

  const handlePress = (chapter: StoryChapter) => {
    router.push({
      pathname: "/StoryLessonScreen",
      params: { 
        lesson: JSON.stringify(chapter.lesson), 
        chapterTitle: chapter.title 
      }
    } as any);
  };

  return (
    <ImageBackground 
      source={require('../../assets/images/WelcomeScreen.png')}
      style={styles.backgroundImage}                   
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.title}>GESCHICHTEN</Text>
        
        {chapters.map((chapter) => (
          <StoryCard 
            key={chapter.id} 
            story={{
              id: chapter.id,
              title: chapter.title,
              description: chapter.desc,
              level: chapter.order,
              imageColor: chapter.imageColor
            }} 
            onPress={() => handlePress(chapter)} 
          />
        ))}
        <View style={{ height: 30 }} />
      </ScrollView>
    </ImageBackground>
  );
}
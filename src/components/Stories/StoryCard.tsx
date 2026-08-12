import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { storyCard as styles } from '../../styles/Stories/storyCard';

interface StoryCardProps {
  story: {
    id: string;
    title: string;
    description: string;
    level: number;
    imageColor: string;
  };
  onPress: () => void;
}

export const StoryCard = ({ story, onPress }: StoryCardProps) => {
  return (
    <TouchableOpacity 
      style={[styles.card, { borderLeftColor: story.imageColor }]} 
      onPress={onPress}
    >
      <View style={styles.content_card}>
        <Text style={styles.title_card}>{story.title}</Text>
        <Text style={styles.description}>{story.description}</Text>
      </View>
    </TouchableOpacity>
  );
};

export function StoryLessonScreen({ route }: any) {
  const { lesson } = route.params;

  return (
    <View style={styles.lessonContainer}>
      {lesson.content.map((line: string, index: number) => (
        <Text key={index} style={styles.line}>
          {line}
        </Text>
      ))}
    </View>
  );
}
import { flashcardStyles } from '@/src/styles/Module/Lessons/flashcardStyle';
import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Lesson } from '../../../data/chapters';
import { useFlashcardLogic } from '../../../hooks/Modules/Lessons/useFlashcardLogic';
import { lessonStyles as styles } from '../../../styles/Module/Lessons/lesson.styles';

export const FlashcardLesson = ({ lesson }: { lesson: Lesson }) => {
  const { isFlipped, flipCard } = useFlashcardLogic();

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{lesson.title}</Text>
      
      <TouchableOpacity 
        style={flashcardStyles.card} 
        onPress={flipCard}
        activeOpacity={0.9}
      >
        <Text style={flashcardStyles.flashcardText}>
          {/* Wir nutzen das question-Feld für die Front und correctAnswer für die Back */}
          {isFlipped ? lesson.correctAnswer : lesson.question}
        </Text>
        
        <Text style={flashcardStyles.hintText}>
          {isFlipped ? 'Deutsch' : 'Italienisch'}
        </Text>
      </TouchableOpacity>

      <Text style={{ textAlign: 'center', marginTop: 20, color: '#666' }}>
        Tippe auf die Karte, um sie umzudrehen
      </Text>
    </View>
  );
};
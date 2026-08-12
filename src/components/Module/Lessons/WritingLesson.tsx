import React from 'react';
import { Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Lesson } from '../../../data/chapters';
import { useWritingLogic } from '../../../hooks/Modules/Lessons/useWritingLogic';
import { lessonStyles as styles } from '../../../styles/Module/Lessons/lesson.styles';
import { writingStyles } from '../../../styles/Module/Lessons/writingLesson.styles';

export const WritingLesson = ({ lesson }: { lesson: Lesson }) => {
  const { input, setInput, isSubmitted, isCorrect, checkAnswer } = useWritingLogic(lesson);

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{lesson.question}</Text>

      <TextInput
        style={[
          writingStyles.input,
          isSubmitted && (isCorrect ? writingStyles.inputCorrect : writingStyles.inputWrong)
        ]}
        value={input}
        onChangeText={(text) => {
          setInput(text);
          // Optional: Feedback zurücksetzen, wenn der User weitertippt
        }}
        placeholder="Antwort hier tippen..."
        autoCapitalize="none"
        autoCorrect={false}
        editable={!isCorrect} // Sperren, wenn es richtig ist
      />

      {!isCorrect && (
        <TouchableOpacity style={writingStyles.submitButton} onPress={checkAnswer}>
          <Text style={writingStyles.buttonText}>Prüfen</Text>
        </TouchableOpacity>
      )}

      {isSubmitted && (
        <Text style={[
          writingStyles.feedback, 
          { color: isCorrect ? '#28A745' : '#F8D7DA' }
        ]}>
          {isCorrect ? 'Perfetto!' : `Nicht ganz. Richtig wäre: ${lesson.correctAnswer}`}
        </Text>
      )}
    </View>
  );
};
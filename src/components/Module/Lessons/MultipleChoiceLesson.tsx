import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Lesson } from '../../../data/chapters';
import { useChoiceLogic } from '../../../hooks/Modules/Lessons/useChoiceLogic';
import { lessonStyles as styles } from '../../../styles/Module/Lessons/lesson.styles';
import { multipleChoice } from '../../../styles/Module/Lessons/multipleChoice.style';

export const MultipleChoiceLesson = ({ lesson }: { lesson: Lesson }) => {
  const { selectedOption, showResult, selectOption, correctAnswer } = useChoiceLogic(lesson);

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{lesson.question}</Text>

      {lesson.options?.map((option) => {
        const isSelected = selectedOption === option;
        const isCorrect = option === correctAnswer;

        // Das Array für die Styles initialisieren
        const buttonStyles: any[] = [multipleChoice.choiceButton];

        if (showResult) {
          if (isCorrect) {
            // FIX: Runde Klammern für push und korrekte Variable
            buttonStyles.push(styles.correctChoice); 
          } else if (isSelected) {
            // FIX: Variable 'multipleChoice' statt 'styles' nutzen
            buttonStyles.push(styles.wrongChoice); 
          }
        }

        return (
          <TouchableOpacity
            key={option}
            style={buttonStyles}
            onPress={() => selectOption(option)}
            activeOpacity={0.8}
            disabled={showResult}
          >
            <Text style={multipleChoice.choiceText}>{option}</Text>
          </TouchableOpacity>
        );
      })}

      {showResult && (
        <Text style={{
          textAlign: 'center',
          marginTop: 15,
          fontSize: 16,
          fontWeight: 'bold',
          color: selectedOption === correctAnswer ? '#78c089' : '#e0848e'
        }}>
          {selectedOption === correctAnswer ? 'Brillan-Dino!' : 'Nicht ganz richtig...'}
        </Text>
      )}
    </View>
  );
};
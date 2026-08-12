import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { Lesson } from '../../../data/chapters';
import { useMatchLogic } from '../../../hooks/Modules/Lessons/useMatchLogic';
import { lessonStyles as styles } from '../../../styles/Module/Lessons/lesson.styles';

export const MatchLesson = ({ lesson }: { lesson: Lesson }) => {
  const { 
    selection, 
    matches, 
    shuffledRight, 
    handleWordPress, 
    isComplete 
  } = useMatchLogic(lesson);

  return (
    <View style={styles.container}>
      <Text style={styles.question}>{lesson.question}</Text>
      
      <View style={styles.row}>
        {/* Linke Spalte (Italienisch) */}
        <View style={styles.column}>
          {lesson.pairs?.map((p) => (
            <TouchableOpacity
              key={p.left}
              style={[
                styles.button,
                selection?.word === p.left && styles.selected,
                matches.includes(p.left) && styles.matched
              ]}
              onPress={() => handleWordPress(p.left, 'left')}
            >
              <Text style={styles.text}>{p.left}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Rechte Spalte (Deutsch) */}
        <View style={styles.column}>
          {shuffledRight.map((rightWord) => {
            // Prüfen, ob dieses rechte Wort bereits gematcht wurde
            const isMatched = matches.some(leftWord => 
                lesson.pairs?.find(pair => pair.left === leftWord && pair.right === rightWord)
            );

            return (
              <TouchableOpacity
                key={rightWord}
                style={[
                  styles.button,
                  selection?.word === rightWord && styles.selected,
                  isMatched && styles.matched
                ]}
                onPress={() => handleWordPress(rightWord, 'right')}
              >
                <Text style={styles.text}>{rightWord}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {isComplete && (
        <View style={{ marginTop: 20, alignItems: 'center' }}>
          <Text style={{ color: 'green', fontSize: 18, fontWeight: 'bold' }}>
            Perfekt zugeordnet!
          </Text>
        </View>
      )}
    </View>
  );
};
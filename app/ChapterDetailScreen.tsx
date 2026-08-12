import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { getAuth } from 'firebase/auth';
import { arrayUnion, doc, updateDoc } from 'firebase/firestore';
import React, { useState } from 'react';
import { ActivityIndicator, ImageBackground, Text, TouchableOpacity, View } from 'react-native';
import { db } from '../src/config/firebase'; // Pfad ggf. anpassen

// Hooks & Services
import { useLessons } from '../src/hooks/Modules/Lessons/useLessons';

// Komponenten
import { FlashcardLesson } from '../src/components/Module/Lessons/FlashcardLesson';
import { MatchLesson } from '../src/components/Module/Lessons/MatchLesson';
import { MultipleChoiceLesson } from '../src/components/Module/Lessons/MultipleChoiceLesson';
import { WritingLesson } from '../src/components/Module/Lessons/WritingLesson';

import { colors } from '../src/styles/colors';
import { chapterDetailStyles as styles } from '../src/styles/Module/chapterDetailScreen.styles';

export default function ChapterDetailScreen() {
  const { chapterId, title } = useLocalSearchParams<{ chapterId: string; title: string }>();
  const { lessons, loading } = useLessons(chapterId);
  const router = useRouter();
  const auth = getAuth();

  const [currentIndex, setCurrentIndex] = useState(0);

  // Funktion zum Speichern des Fortschritts
  const handleFinishChapter = async () => {
    const user = auth.currentUser;
    if (user) {
      try {
        const userRef = doc(db, "users", user.uid);
        // Speichert die chapterId im Array der abgeschlossenen Lektionen/Kapitel
        await updateDoc(userRef, {
          completedLessons: arrayUnion(chapterId)
        });
      } catch (error) {
        console.error("Fehler beim Speichern des Fortschritts:", error);
      }
    }
    router.replace('/modules');
  };

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (!lessons || lessons.length === 0) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Keine Lektionen gefunden.</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={{ color: colors.primary, marginTop: 10 }}>Zurück</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentLesson = lessons[currentIndex];
  const isLastLesson = currentIndex === lessons.length - 1;
  const isFirstLesson = currentIndex === 0;

  const handleNext = () => {
    if (!isLastLesson) {
      setCurrentIndex(prev => prev + 1);
    } else {
      handleFinishChapter();
    }
  };

  const handleBack = () => {
    if (!isFirstLesson) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const renderLessonContent = (lesson: any) => {
    if (!lesson) return null;
    switch (lesson.type) {
      case 'info': return <FlashcardLesson key={lesson.id || currentIndex} lesson={lesson} />;
      case 'match': return <MatchLesson key={lesson.id || currentIndex} lesson={lesson} />;
      case 'answer': return <MultipleChoiceLesson key={lesson.id || currentIndex} lesson={lesson} />;
      case 'write': return <WritingLesson key={lesson.id || currentIndex} lesson={lesson} />;
      default: return <Text>Typ: {lesson.type}</Text>;
    }
  };

  return (
    <ImageBackground 
      source={require('../assets/images/WelcomeScreen.png')}
      style={styles.backgroundImage}                  
    >
      <Stack.Screen options={{ headerTitle: title || "Lektion", headerShown: true }} />

      <View style={{ padding: 10, alignItems: 'center', marginTop: 50 }}>
        <Text style={{ color: colors.primary, fontWeight: 'bold', fontSize: 18 }}>
          {currentIndex + 1} / {lessons.length}
        </Text>
      </View>

      <View style={{ flex: 1, padding: 20 }}>
        {renderLessonContent(currentLesson)}
      </View>

      <View style={{ flexDirection: 'row', padding: 20, gap: 10, marginBottom: 20 }}>
        {!isFirstLesson && (
          <TouchableOpacity 
            onPress={handleBack}
            style={[styles.button, { backgroundColor: colors.secondary, flex: 1 }]}
          >
            <Text style={styles.buttonText}>ZURÜCK</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity 
          onPress={handleNext}
          style={[
            styles.button, 
            { backgroundColor: isLastLesson ? '#4c8baf' : colors.primary, flex: 2 }
          ]}
        >
          <Text style={styles.buttonText}>
            {isLastLesson ? "FERTIG" : "WEITER"}
          </Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}
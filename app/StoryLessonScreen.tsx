import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ImageBackground, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { storystyle as styles } from '../src/styles/Stories/storystyle';

export default function StoryLessonScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  
  let lesson = null;
  try {
    lesson = params.lesson ? JSON.parse(params.lesson as string) : null;
  } catch (e) {
    console.error("Fehler beim Parsen der Lektion:", e);
  }

  const handleFinish = () => {
    router.replace("/(tabs)/story" as any); 
  };

  if (!lesson) {
    return (
      <View style={styles.center}>
        <Text>Geschichte konnte nicht geladen werden.</Text>
        <TouchableOpacity onPress={() => router.replace("/(tabs)/story" as any)}>
          <Text style={{color: 'blue', marginTop: 10}}>Zurück zur Übersicht</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ImageBackground 
      source={require('../assets/images/WelcomeScreen.png')}
      style={styles.backgroundImage}                   
    >
      <View style={styles.container}>
        <Stack.Screen options={{ 
          title: (params.chapterTitle as string) || "Geschichte",
          headerLeft: () => null, 
        }} />
        
        <ScrollView contentContainerStyle={styles.scrollContent}>
          <Text style={styles.lessonTitle}>{lesson.title}</Text>
          
          <View style={styles.storyBox}>
            {lesson.content.map((line: string, index: number) => (
              <Text key={index} style={styles.textLine}>{line}</Text>
            ))}
          </View>

          <TouchableOpacity 
            style={styles.doneButton} 
            onPress={handleFinish} 
            activeOpacity={0.7}
          >
            <Text style={styles.doneButtonText}>Fertig</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}
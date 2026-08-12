import { Image } from 'expo-image';
import React from 'react';
import {
  ActivityIndicator,
  Dimensions,
  ImageBackground,
  SafeAreaView,
  Text,
  View
} from 'react-native';
import { useUserStats } from '../../src/hooks/useUserStats';
import { homeStyle as styles } from '../../src/styles/Home/homestyle';

// NEU: Dino-Logik
import { DINO_ASSETS } from '../../src/data/dinoData';
import { useProfile } from '../../src/hooks/useProfile';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const { stats, user, loading: statsLoading } = useUserStats();
  const { selectedDino, loading: profileLoading } = useProfile();
  
  const currentDinoAsset = DINO_ASSETS[selectedDino as keyof typeof DINO_ASSETS] || DINO_ASSETS.trex;

  if (statsLoading || profileLoading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2872a1" />
      </View>
    );
  }

  // Logik für den Text in der Sprechblase
  const getDinoMessage = () => {
    if (stats.progress >= 80) return "Fantastico! Du bist fast ein Profi!";
    if (stats.progress >= 50) return "Super! Die Hälfte hast du schon geschafft!";
    return "Ciao! Bereit für eine Runde Italienisch?";
  };

  return (
    <ImageBackground 
      source={require('../../assets/images/WelcomeScreen.png')} 
      style={styles.backgroundImage}
    >
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.container}>
          
          {/* Header Section */}
          <View style={styles.header}>
            <Text style={styles.welcomeText}>
              Ciao, {user?.displayName || 'Entdecker'}!
            </Text>
          </View>

          {/* Progress Card */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Dein Fortschritt</Text>
            <View style={styles.progressTrack}>
              <View 
                style={[
                  styles.progressFill, 
                  { width: `${Math.min(stats.progress, 100)}%` }
                ]} 
              />
              <Text style={styles.progressText}>{stats.progress}%</Text>
            </View>
          </View>

          {/* DINO MIT SPRECHBLASE UNTER DEN STATS */}
          <View style={styles.dinoTeacherSection}>
            {/* Sprechblase */}
            <View style={styles.speechBubble}>
              <Text style={styles.speechText}>{getDinoMessage()}</Text>
              {/* Kleines Dreieck für die Sprechblase */}
              <View style={styles.bubbleTriangle} />
            </View>
            
            {/* Dino Bild */}
            <Image 
              source={currentDinoAsset.image} 
              style={styles.homeDinoImage}
              contentFit="contain"
            />
          </View>

        </View>
      </SafeAreaView>
    </ImageBackground>
  );
}

const StatCard = ({ value, label }: { value: number; label: string }) => (
  <View style={styles.smallCard}>
    <Text style={styles.statNum}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);
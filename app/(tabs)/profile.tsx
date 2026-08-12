import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ImageBackground,
  ScrollView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';

// Import der zentralen Daten und des Hooks
import { DINO_ASSETS, DINO_LIST } from '../../src/data/dinoData';
import { useProfile } from '../../src/hooks/useProfile';
import { profilstyle as styles } from '../../src/styles/Profil/profil.style';

export default function ProfileScreen() {
  const { user, selectedDino, changeDino, logout, loading } = useProfile();
  const router = useRouter();

  // Sicherheitscheck: Fallback auf T-Rex, falls die ID ungültig ist
  const currentDino = DINO_ASSETS[selectedDino as keyof typeof DINO_ASSETS] || DINO_ASSETS.trex;

  /**
   * Behandelt den Abmeldevorgang mit Bestätigungs-Dialog
   */
  const handleLogout = () => {
    Alert.alert(
      "Abmelden", 
      "Möchtest du dich wirklich ausloggen?", 
      [
        { text: "Abbrechen", style: "cancel" },
        { 
          text: "Ja", 
          style: "destructive",
          onPress: async () => {
            try {
              // 1. Firebase Logout abwarten
              await logout();
              // 2. Zur Login-Seite navigieren und Verlauf löschen
              router.replace('/login'); 
            } catch (e) {
              console.error("Logout Fehler:", e);
              Alert.alert("Fehler", "Abmelden fehlgeschlagen. Bitte versuche es erneut.");
            }
          } 
        }
      ]
    );
  };

  // Ladezustand anzeigen
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2872a1" />
      </View>
    );
  }

  return (
    <ImageBackground 
      source={require('../../assets/images/WelcomeScreen.png')}
      style={styles.backgroundImage}                   
    >
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <Text style={styles.headerTitle}>MEIN PROFIL</Text>

        {/* User Info Karte */}
        <View style={styles.userCard}>
          <View style={[styles.avatarContainer, { backgroundColor: currentDino.color + '20' }]}>
            <Image 
              source={currentDino.image} 
              style={styles.avatarImage} 
              resizeMode="contain" 
            />
          </View>
          <Text style={styles.userName}>{user?.displayName || 'Entdecker'}</Text>
          <Text style={styles.userEmail}>{user?.email}</Text>
        </View>

        {/* Dino Auswahl Bereich */}
        <Text style={styles.sectionTitle}>Wähle deinen Begleiter</Text>
        <View style={styles.dinoGrid}>
          {DINO_LIST.map((dino) => (
            <TouchableOpacity 
              key={dino.id}
              onPress={() => changeDino(dino.id)}
              style={[
                styles.dinoButton, 
                selectedDino === dino.id && { borderColor: dino.color, borderWidth: 3 }
              ]}
            >
              <Image source={dino.image} style={styles.dinoThumb} resizeMode="contain" />
              <Text style={styles.dinoLabel}>{dino.name}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Logout Button */}
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutText}>Abmelden</Text>
          <Ionicons name="log-out-outline" size={24} color="#FF7675" />
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}
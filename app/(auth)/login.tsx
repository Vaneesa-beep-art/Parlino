import { Image } from 'expo-image';
import React from 'react';
import { ActivityIndicator, ImageBackground, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useAuthLogic } from '../../src/hooks/useAuthLogic';
import { authStyles as styles } from '../../src/styles/auth.styles';
import { colors } from '../../src/styles/colors';

export default function AuthScreen() {

  const { 
    email, setEmail, 
    password, setPassword, 
    isRegistering, setIsRegistering, 
    loading, 
    handleAuth 
  } = useAuthLogic();

  return (
  <ImageBackground 
      source={require('../../assets/images/WelcomeScreen.png')}
      style={styles.backgroundImage}
      resizeMode="cover"                   
  >
        
    <View style={styles.container}>
      <Text style={styles.logo}>Parlino</Text>
      
        <Text style={styles.subtitle}>
          {isRegistering ? "Erstelle dein Konto" : "Willkommen zurück"}
        </Text>

        <Text style={styles.inputLabel}>E-Mail</Text>
        <TextInput 
          style={styles.input} 
          placeholder="E-Mail" 
          value={email} 
          onChangeText={setEmail}
          autoCapitalize="none"
        />
        <Text style={styles.inputLabel}>Passwort</Text>
        <TextInput 
          style={styles.input} 
          placeholder="Passwort" 
          secureTextEntry 
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity style={styles.button} onPress={handleAuth} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.buttonText}>
              {isRegistering ? "Registrieren" : "Einloggen"}
            </Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setIsRegistering(!isRegistering)}>
          <Text style={styles.linkText}>
            {isRegistering ? "Bereits ein Konto? Zum Login" : "Neu hier? Account erstellen"}
          </Text>
        </TouchableOpacity>
        <Image source={require('../../assets/images/dino_blau.png')} style={styles.image} />
      </View>
    </ImageBackground>
  );
}
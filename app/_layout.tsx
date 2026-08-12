import { useFonts } from 'expo-font';
import { Stack, useRootNavigationState, useRouter, useSegments } from 'expo-router';
import { browserSessionPersistence, onAuthStateChanged, setPersistence, User } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { auth } from '../src/config/firebase';

export default function RootLayout() {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  
  const segments = useSegments();
  const router = useRouter();
  const navigationState = useRootNavigationState();

  const [fontsLoaded] = useFonts({
    'Kindergarten': require('../assets/fonts/kindergarten.ttf'),
  });

  useEffect(() => {
    // Zwingt Firebase im Web dazu, den Login NUR für die Session zu behalten
    // Das verhindert das "Geister-Remember-Me" im Browser
    setPersistence(auth, browserSessionPersistence).catch(() => {});

    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      console.log("Auth-Status:", authUser ? "Eingeloggt" : "Ausgeloggt");
      setUser(authUser);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    // WICHTIG: Wenn der NavigationState noch nicht da ist, können wir nicht routen
    if (loading || !fontsLoaded || !navigationState?.key) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!user && !inAuthGroup) {
      // Wenn ausgeloggt: Sofort zum Login
      router.replace('/login');
    } else if (user && inAuthGroup) {
      // Wenn eingeloggt: Sofort zu den Tabs
      router.replace('/(tabs)');
    }
  }, [user, loading, segments, fontsLoaded, navigationState?.key]);

  if (loading || !fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#F5F7FB' }}>
        <ActivityIndicator size="large" color="#2872a1" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Wir lassen die Screens weg, damit Expo Router die Ordnerstruktur (auth)/(tabs) 
          selbstständig auflöst – das reduziert Routing-Konflikte */}
    </Stack>
  );
}
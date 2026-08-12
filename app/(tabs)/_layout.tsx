import { Ionicons } from '@expo/vector-icons';
import { ImageBackground } from 'expo-image';
import { Tabs } from 'expo-router';
import { styleback as styles } from '../../src/styles/styleback';

export default function TabLayout() {
  return (
    <ImageBackground 
          source={require('../../assets/images/WelcomeScreen.png')}
          style={styles.backgroundImage}
          resizeMode="cover"                   
      >
    <Tabs screenOptions={{ 
      headerShown: false, 
      tabBarActiveTintColor: '#2872a1',
      tabBarStyle: { height: 60, paddingBottom: 10 }
    }}>
      <Tabs.Screen name="index" options={{ title: 'Home', tabBarIcon: ({color}) => <Ionicons name="home" size={24} color={color} /> }} />
      <Tabs.Screen name="modules" options={{ title: 'Lernen', tabBarIcon: ({color}) => <Ionicons name="rocket" size={24} color={color} /> }} />
      <Tabs.Screen name="ChatScreen" options={{ title: 'Parlino', tabBarIcon: ({color}) => <Ionicons name="chatbubbles" size={24} color={color} /> }} />
      <Tabs.Screen name="story" options={{ title: 'Story', tabBarIcon: ({color}) => <Ionicons name="book" size={24} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil', tabBarIcon: ({color}) => <Ionicons name="person" size={24} color={color} /> }} />
    </Tabs>
    </ImageBackground>
  );
}
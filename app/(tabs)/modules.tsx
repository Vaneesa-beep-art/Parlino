import { useNavigation } from '@react-navigation/native'; // NEU: Für den Wechsel zum Detail-Screen
import React from 'react';
import { ActivityIndicator, FlatList, ImageBackground, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ModuleCard } from '../../src/components/Module/ModuleCard';
import { useModules } from '../../src/hooks/Modules/useModules';
import { colors } from '../../src/styles/colors';
import { moduleStyles as styles } from '../../src/styles/Module/modules.styles';

export default function ModulesScreen() {
  const { chapters, loading } = useModules();
  const navigation = useNavigation<any>(); 

  return (
    <ImageBackground 
          source={require('../../assets/images/WelcomeScreen.png')}
          style={styles.backgroundImage}                   
      >
      <SafeAreaView style={styles.container}>
        <Text style={styles.header}>LERNABENTEUER</Text>
        
      {loading ? (
        <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={chapters}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ padding: 20 }}
          renderItem={({ item }) => (
            <ModuleCard 
              chapter={item} 
              
              
              onPress={() => navigation.navigate('ChapterDetailScreen', { 
                chapterId: item.id, 
                title: item.title 
              })} 
            />
          )}
          // Verhindert das "Kleben" am unteren Rand
          ListFooterComponent={<View style={{ height: 20 }} />}
        />
      )}
      </SafeAreaView>
    </ImageBackground>
  );
}
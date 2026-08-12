import { Ionicons } from '@expo/vector-icons'; // Standard bei Expo
import React from 'react';
import {
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { Chapter } from '../../data/chapters';
import { colors } from '../../styles/colors';
import { modulCardStyles as styles } from '../../styles/Module/modulCard.style';

interface ModuleCardProps {
  chapter: Chapter;
  onPress: () => void;
}

export const ModuleCard: React.FC<ModuleCardProps> = ({ chapter, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress} 
      activeOpacity={0.8}
    >
      <View style={styles.iconContainer}>
        {/* Das Icon-Feld kommt direkt aus deiner Firestore-DB */}
        <Ionicons 
          name={chapter.icon as any || 'book-outline'} 
          size={30} 
          color={colors.primary} 
        />
      </View>

      <View style={styles.textContainer}>
        <Text style={styles.title}>{chapter.title}</Text>
        <Text style={styles.description} numberOfLines={2}>
          {chapter.desc}
        </Text>
      </View>

      <View style={styles.arrowContainer}>
        <Ionicons name="chevron-forward" size={20} color="#C7C7CC" />
      </View>
    </TouchableOpacity>
  );
};

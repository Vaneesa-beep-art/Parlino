import { Image } from 'expo-image'; // Wichtig für Performance und contentFit
import React from 'react';
import { Text, View } from 'react-native';
import styles from '../../styles/Chatbot/chatStyles';
import { Message } from '../../types/chat';

interface ChatBubbleProps {
  message: Message;
  botImage: any; // Hier kommt das dynamische Bild rein
}

export const ChatBubble = ({ message, botImage }: ChatBubbleProps) => {
  const isBot = message.sender === 'bot';

  return (
    <View style={[styles.bubbleContainer, isBot ? styles.botContainer : styles.userContainer]}>

      {/* Bot-Profilbild: Ändert sich jetzt dynamisch */}
      {isBot && (
        <Image 
          style={styles.avatar} 
          source={botImage} // Nutzt das Bild vom Prop statt require
          contentFit="contain"
        />
      )}

      <View style={[styles.bubble, isBot ? styles.botBubble : styles.userBubble]}>
        <Text style={isBot ? styles.botText : styles.userText}>
          {message.text}
        </Text>
      </View>
    </View>
  );
};
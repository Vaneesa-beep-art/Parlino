import { Image, ImageBackground } from 'expo-image';
import React, { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Komponenten & Services
import { ChatBubble } from '../../src/components/Chatbot/ChatBubble';
import { ChatInput } from '../../src/components/Chatbot/ChatInput';
import { getBotReply } from '../../src/services/chatbotService';
import styles from '../../src/styles/Chatbot/chatStyles';
import { Message } from '../../src/types/chat';

// Daten & Hooks
import { DINO_ASSETS } from '../../src/data/dinoData';
import { useProfile } from '../../src/hooks/useProfile';

export default function ChatScreen() {
  // 1. Profil-Daten abrufen (selectedDino ändert sich hier live)
  const { selectedDino } = useProfile();
  
  // 2. Das richtige Asset auswählen. 
  const currentDinoAsset = DINO_ASSETS[selectedDino as keyof typeof DINO_ASSETS] || DINO_ASSETS.trex;

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Ciao! Sono Parlino. Möchtest du Italienisch lernen?',
      sender: 'bot',
    },
  ]);

  const [input, setInput] = useState('');
  const [chatState, setChatState] = useState({});

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');

    // Simuliere Antwort vom Bot
    setTimeout(() => {
      const botResult = getBotReply(input, chatState);
      const botMessage: Message = {
        id: `${Date.now()}-bot`,
        text: botResult.reply,
        sender: 'bot',
      };
      setMessages(prev => [...prev, botMessage]);
      setChatState(botResult.newState);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* HEADER BEREICH */}
        <View style={styles.header}>
          <Image 
            style={styles.headerImage} 
            source={currentDinoAsset.chatHeaderImage} 
            contentFit="contain"
            transition={200}
          />
          <View>
            <Text style={styles.headerText}>Parlino</Text>
            <Text style={{ color: '#4CAF50', fontSize: 12, marginLeft: 12, fontWeight: '500' }}>
              online
            </Text>
          </View>
        </View>

        {/* CHAT BEREICH */}
        <ImageBackground 
          source={require('../../assets/images/background.png')}
          style={styles.backgroundImage}
        >
          <FlatList
            data={messages}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            // GEÄNDERT: Hier wird jetzt das botImage an die ChatBubble übergeben
            renderItem={({ item }) => (
              <ChatBubble 
                message={item} 
                botImage={currentDinoAsset.chatHeaderImage} 
              />
            )}
            maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
          />
        </ImageBackground>

        {/* EINGABE BEREICH */}
        <ChatInput
          value={input}
          onChange={setInput}
          onSend={handleSend}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
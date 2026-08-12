import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { TextInput, TouchableOpacity, View } from 'react-native';
import styles from '../../styles/Chatbot/chatStyles.ts';

interface Props {
  value: string;
  onChange: (text: string) => void;
  onSend: () => void;
}

export const ChatInput = ({ value, onChange, onSend }: Props) => {
  return (
    <View style={styles.inputRow}>
      <TextInput
        style={styles.input}
        placeholder="Schreib etwas..."
        value={value}
        onChangeText={onChange}
      />
      <TouchableOpacity onPress={onSend} style={styles.sendBtn}>
        <Ionicons name="send" size={22} color="#fff" />
      </TouchableOpacity>
    </View>
  );
};
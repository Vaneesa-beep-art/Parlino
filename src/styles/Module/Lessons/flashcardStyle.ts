import { StyleSheet } from 'react-native';

export const flashcardStyles = StyleSheet.create({
  card: {
  width: '100%',
  height: 300,
  backgroundColor: '#FFFFFF',
  borderRadius: 20,
  justifyContent: 'center',
  alignItems: 'center',
  padding: 20,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 10 },
  shadowOpacity: 0.1,
  shadowRadius: 15,
  elevation: 5,
  borderWidth: 1,
  borderColor: '#EFEFEF',
},
flashcardText: {
  fontSize: 32,
  fontWeight: 'bold',
  textAlign: 'center',
  color: '#333',
},
hintText: {
  marginTop: 20,
  fontSize: 14,
  color: '#AAA',
  textTransform: 'uppercase',
  letterSpacing: 1,
}
});
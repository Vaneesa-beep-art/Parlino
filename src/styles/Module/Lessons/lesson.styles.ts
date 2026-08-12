import { StyleSheet } from 'react-native';
import { colors } from '../../colors';

export const lessonStyles = StyleSheet.create({
  container: { padding: 20 },
  question: { fontSize: 20, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
  column: { width: '48%' },
  button: { 
    backgroundColor: '#F0F0F0', 
    padding: 15, 
    borderRadius: 12, 
    marginBottom: 12, 
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent'
  },
  selected: { borderColor: colors.primary, backgroundColor: '#E0EBFF' },
  matched: { opacity: 0, pointerEvents: 'none' }, // Verschwindet, wenn gelöst
  text: { fontSize: 16, fontWeight: '500' },

  correctChoice: {
  backgroundColor: '#D4EDDA',
  borderColor: '#28A745',
},
wrongChoice: {
  backgroundColor: '#F8D7DA',
  borderColor: '#DC3545',

}});

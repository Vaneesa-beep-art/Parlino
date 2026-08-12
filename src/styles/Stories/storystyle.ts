import { StyleSheet } from 'react-native';
import { colors } from '../colors';

export const storystyle = StyleSheet.create({
  container: { 
    flex: 1,
    justifyContent: 'center',
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  scrollContent: { 
    padding: 24, 
    flexGrow: 1, 
    justifyContent: 'center'
  },
  lessonTitle: { 
    fontSize: 28, 
    fontWeight: 'bold',
    fontFamily: 'Kindergarten', 
    color: '#1E2A37', 
    marginBottom: 24 
  },
  storyBox: {
    backgroundColor: '#F8F9FA',
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    marginBottom: 30
  },
  textLine: { 
    fontSize: 19, 
    lineHeight: 32, 
    color: '#2D3436', 
    marginBottom: 16 
  },
  doneButton: {
    backgroundColor: colors.primary,
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 4,
  },
  doneButtonText: { 
    color: '#fff', 
    fontWeight: 'bold', 
    fontSize: 18 
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  }
});
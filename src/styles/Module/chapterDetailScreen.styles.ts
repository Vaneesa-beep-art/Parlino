import { StyleSheet } from 'react-native';

export const chapterDetailStyles = StyleSheet.create({
  container: { 
    flex: 1, 
    padding: 20, 
    backgroundColor: '#fff' 
  },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  lessonCard: { 
    padding: 15, 
    backgroundColor: '#f9f9f9', 
    borderRadius: 10, 
    marginBottom: 15 
  },
  lessonTitle: { 
    fontSize: 18, 
    fontWeight: '600' 
  },
  lessonContent: { 
    fontSize: 16, 
    marginTop: 8, 
    color: '#444' 
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  button: {
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 60
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  }
});
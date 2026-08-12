import { StyleSheet } from 'react-native';

export const storyCard = StyleSheet.create({
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  container: { 
    flex: 1, 
  },
  content: { 
    padding: 20, 
  },
  title: { 
    fontSize: 32, 
    fontWeight: 'bold',
    fontFamily: 'Kindergarten',
    textAlign: 'center', 
    marginBottom: 20, 
    color: '#1e2a37',
    marginTop: 10 
  },
  card: {
    backgroundColor: '#f1f7fcb4',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 6,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  content_card: { flex: 1 },
  title_card: { fontSize: 18, fontWeight: 'bold', color: '#1E2A37' },
  description: { fontSize: 14, color: '#636E72', marginTop: 4 },
  lessonContainer: { padding: 20 },
  line: { fontSize: 18, marginBottom: 10 },
});
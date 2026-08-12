import { StyleSheet } from 'react-native';
import { colors } from '../colors';

export const homeStyle = StyleSheet.create({
  backgroundImage: { 
    ...StyleSheet.absoluteFillObject, 
    width: '100%', 
    height: '100%' 
  },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', },
  safeArea: { flex: 1 },
  container: { flex: 1, padding: 20, marginTop: 180 },
  header: { marginBottom: 30, alignItems: 'center' },
  welcomeText: { 
    fontSize: 32, 
    fontWeight: '900',
    fontFamily: 'Kindergarten', 
    color: colors.primary, 
    textShadowColor: 'rgba(136, 162, 182, 0.4)', 
    textShadowRadius: 10,
    textAlign: 'center'
  },
  card: { 
    backgroundColor: 'white', 
    padding: 20, 
    borderRadius: 25, 
    elevation: 8, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15, 
    shadowRadius: 12 
  },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E2A37', marginBottom: 15 },
  progressTrack: { 
    height: 40, 
    backgroundColor: '#EAF0FF', 
    borderRadius: 20, 
    justifyContent: 'center', 
    overflow: 'hidden',
    position: 'relative'
  },
  progressFill: { position: 'absolute', left: 0, height: '100%', backgroundColor: '#2872a1' },
  progressText: { textAlign: 'center', fontWeight: 'bold', color: '#1E2A37', zIndex: 1 },
  statsRow: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 20 },
  smallCard: { 
    backgroundColor: 'white', 
    width: '47%', 
    padding: 20, 
    borderRadius: 20, 
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5
  },
  statNum: { fontSize: 26, fontWeight: 'bold', color: '#2872a1' },
  statLabel: { fontSize: 13, color: '#6E7380', marginTop: 4 },

  /* NEUE STYLES FÜR DINO & SPRECHBLASE */
  dinoTeacherSection: {
    alignItems: 'center',
    marginTop: 150,
  },
  speechBubble: {
    backgroundColor: '#b2acbd',
    padding: 15,
    borderRadius: 20,
    borderWidth: 0,
    marginBottom: 10,
    maxWidth: '80%',
    elevation: 5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    position: 'relative',
  },
  speechText: {
    color: '#1E2A37',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  bubbleTriangle: {
    position: 'absolute',
    bottom: -10,
    left: '50%',
    marginLeft: -10,
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderStyle: 'solid',
    backgroundColor: 'transparent',
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderTopColor: '#b2acbd',
  },
  homeDinoImage: {
    width: 150,
    height: 150,
  },
});
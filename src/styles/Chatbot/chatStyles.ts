import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#C8D9E6',
  },
  header: {
    padding: 16,
    flexDirection: 'row', 
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  headerText: {
    color: '#2F4156',
    fontSize: 18,
    fontWeight: '700',
    marginLeft: 10, 
  },
  headerImage: {
    width: 40,          
    height: 40,
    borderRadius: 20,    
  },
  backgroundImage: {
    flex: 1,
  },
  listContent: {
    padding: 20,
  },
  botBubble: {
    backgroundColor: '#fff',
    alignSelf: 'flex-start',
  },
  userBubble: {
    backgroundColor: '#1E2A37',
    alignSelf: 'flex-end',
  },
  botText: {
    color: '#1E2A37',
  },
  userText: {
    color: '#fff',
  },
  inputRow: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    backgroundColor: '#F0F2F5',
    borderRadius: 20,
    paddingHorizontal: 15,
    height: 45,
  },
  sendBtn: {
    marginLeft: 10,
    backgroundColor: '#1E2A37',
    width: 45,
    height: 45,
    borderRadius: 22.5,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bubbleContainer: {
    flexDirection: 'row', 
    alignItems: 'flex-end', 
    marginBottom: 12,
    maxWidth: '90%',
  },
  botContainer: {
    alignSelf: 'flex-start',
  },
  userContainer: {
    alignSelf: 'flex-end',
    flexDirection: 'row-reverse',
  },
  avatar: {
    width: 35,
    height: 35,
    borderRadius: 17.5,
    marginRight: 8, 
    marginLeft: 0,
    backgroundColor: '#fff',
  },
  bubble: {
    padding: 12,
    borderRadius: 16,
    maxWidth: '100%',
  },
  headerStatus: {
  color: '#4CAF50', // Ein schönes Grün für "online"
  fontSize: 12,
  marginLeft: 10,
  fontWeight: '500',
},
});
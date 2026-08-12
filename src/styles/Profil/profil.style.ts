import { StyleSheet } from 'react-native';

export const profilstyle = StyleSheet.create({
  container: { 
    flex: 1,  
  },
  content: { 
    padding: 24, 
    alignItems: 'center',
    flexGrow: 1,
    justifyContent: 'center'
  },
  backgroundImage: { 
    ...StyleSheet.absoluteFillObject, 
    width: '100%', 
    height: '100%' 
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  headerTitle: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    fontFamily: 'Kindergarten',
    color: '#1E2A37', 
    marginBottom: 25 
  },
  userCard: { 
    backgroundColor: '#fff', 
    width: '100%', 
    padding: 20, 
    borderRadius: 25, 
    alignItems: 'center', 
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  avatarContainer: { 
    width: 120, 
    height: 120, 
    borderRadius: 60, 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: 15, 
    overflow: 'hidden' 
  },
  avatarImage: { 
    width: 90, 
    height: 90 
  },
  userName: { 
    fontSize: 20, 
    fontWeight: 'bold', 
    fontFamily: 'Kindergarten',
    color: '#1E2A37' 
  },
  userEmail: { 
    fontSize: 14, 
    color: '#6E7380' 
  },
  sectionTitle: {  
    marginTop: 30, 
    marginBottom: 15, 
    fontWeight: '600', 
    color: '#6E7380' 
  },
  dinoGrid: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    width: '100%' 
  },
  dinoButton: { 
    backgroundColor: '#fff', 
    width: '47%', 
    padding: 15, 
    borderRadius: 20, 
    alignItems: 'center', 
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  dinoThumb: { 
    width: 60, 
    height: 60, 
    marginBottom: 5 
  },
  dinoLabel: { 
    fontWeight: '600', 
    fontFamily: 'Kindergarten',
    color: '#1E2A37' 
  },
  logoutBtn: { 
    flexDirection: 'row', 
    marginTop: 10, 
    alignItems: 'center', 
    padding: 10 
  },
  logoutText: { 
    color: '#ff5f5f', 
    marginLeft: 10, 
    fontWeight: 'bold', 
    fontSize: 16 
  }
});
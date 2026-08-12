import { Dimensions, StyleSheet } from 'react-native';
import { colors } from './colors';

const { width, height } = Dimensions.get('window');

export const authStyles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 25, 
    paddingBottom: 80,
  },
  logo: { 
    fontSize: 50, 
    fontWeight: '900', 
    textAlign: 'center',
    fontFamily: 'Kindergarten',
    color: colors.primary 
  },
  image: {
    position: 'absolute',
    bottom: '3%',
    alignSelf: 'center',
    width: width * 0.6,
    height: 200,
    resizeMode: 'contain',
    zIndex: 10
  },
  backgroundImage: {
    ...StyleSheet.absoluteFillObject,
    width: '100%',
    height: '100%',
  },
  subtitle: { 
    textAlign: 'center', 
    marginBottom: 40, 
    opacity: 0.8, 
    fontSize: 18, 
    color: colors.primary 
  },
  inputLabel: {
    marginLeft: 10,
    marginBottom: 5,
    fontWeight: '600',
    color: colors.primary
  },
  input: { 
    backgroundColor: colors.white, 
    padding: 18, 
    borderRadius: 15, 
    marginBottom: 15,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.05)'
  },
  button: { 
    padding: 20, 
    borderRadius: 15, 
    alignItems: 'center', 
    marginTop: 10,
    backgroundColor: colors.primary 
  },
  buttonText: { 
    color: colors.white, 
    fontWeight: 'bold', 
    fontSize: 18 
  },
  linkText: { 
    textAlign: 'center', 
    marginTop: 25, 
    textDecorationLine: 'underline', 
    color: colors.primary 
  }
});
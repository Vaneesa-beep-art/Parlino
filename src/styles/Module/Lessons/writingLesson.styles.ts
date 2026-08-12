import { StyleSheet } from 'react-native';

export const writingStyles = StyleSheet.create({
  input: {
    borderBottomWidth: 2,
    borderColor: '#E5E5E5',
    padding: 15,
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  inputCorrect: {
    borderColor: '#28A745',
    color: '#28A745',
  },
  inputWrong: {
    borderColor: '#F8D7DA',
    color: '#F8D7DA',
  },
  submitButton: {
    backgroundColor: '#4c8aad',
    padding: 16,
    borderRadius: 15,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  feedback: {
    textAlign: 'center',
    marginTop: 15,
    fontWeight: 'bold',
    fontSize: 16,
  }
});
import { Alert } from 'react-native';

export const handleAuthError = (error: any) => {
  let message = "Ein unbekannter Fehler ist aufgetreten.";

  switch (error.code) {
    case 'auth/invalid-email':
      message = "Die E-Mail-Adresse ist nicht korrekt formatiert.";
      break;
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      message = "E-Mail oder Passwort ist falsch.";
      break;
    case 'auth/email-already-in-use':
      message = "Diese E-Mail wird bereits verwendet.";
      break;
    case 'auth/weak-password':
      message = "Das Passwort ist zu schwach (min. 6 Zeichen).";
      break;
  }

  Alert.alert("Hoppla!", message);
};
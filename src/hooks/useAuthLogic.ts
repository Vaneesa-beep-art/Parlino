import { useState } from 'react';
import { authService } from '../services/authService';
import { handleAuthError } from '../services/errorService';

export const useAuthLogic = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleAuth = async () => {
    if (!email || !password) {
      handleAuthError({ code: 'custom/empty-fields' });
      return;
    }

    setLoading(true);
    try {
      if (isRegistering) {
        await authService.register(email, password);
        // Wir bleiben hier, damit der User sich einloggen kann/muss
        setIsRegistering(false);
      } else {
        const user = await authService.login(email, password);
        
        // EMAIL VERIFICATION CHECK
        if (!user.emailVerified) {
          handleAuthError({ code: 'custom/not-verified' });
          await authService.logout();
          return;
        }

        // HIER KEIN router.replace! 
        // Das RootLayout übernimmt das, sobald Firebase "OK" sagt.
      }
    } catch (error: any) {
      handleAuthError(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    email, setEmail,
    password, setPassword,
    isRegistering, setIsRegistering,
    loading,
    handleAuth
  };
};
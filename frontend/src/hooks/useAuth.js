import { useEffect, useMemo, useState } from 'react';
import { apiRequest } from '../api/client';

const KEY = 'gestor_tareas_token';

export function useAuth() {
  const [token, setToken] = useState(localStorage.getItem(KEY));
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (!token) {
      setUser(null);
      return;
    }

    const payload = JSON.parse(atob(token.split('.')[1] || 'e30='));
    setUser({ email: payload.email, id: payload.sub });
  }, [token]);

  const authApi = useMemo(
    () => ({
      async login(email, password) {
        const data = await apiRequest('/auth/login', {
          method: 'POST',
          body: { email, password }
        });
        localStorage.setItem(KEY, data.accessToken);
        setToken(data.accessToken);
      },
      async register(email, password) {
        const data = await apiRequest('/auth/register', {
          method: 'POST',
          body: { email, password }
        });
        localStorage.setItem(KEY, data.accessToken);
        setToken(data.accessToken);
      },
      logout() {
        localStorage.removeItem(KEY);
        setToken(null);
      }
    }),
    []
  );

  return { token, user, ...authApi };
}

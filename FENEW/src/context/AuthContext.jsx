import { createContext, useEffect, useState } from 'react';
import { loginUser, registerUser } from '../api/authApi';

export const AuthContext = createContext(null);

const STORAGE_KEY = 'odworldshop_auth';

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (auth) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [auth]);

  const login = async (payload) => {
    const data = await loginUser(payload);
    setAuth(data);
    return data;
  };

  const register = async (payload) => {
    const data = await registerUser(payload);
    setAuth(data);
    return data;
  };

  const logout = () => setAuth(null);

  return (
    <AuthContext.Provider
      value={{
        auth,
        user: auth,
        isAuthenticated: Boolean(auth?.token),
        isAdmin: auth?.roles?.includes?.('ROLE_ADMIN'),
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

import { createContext, useEffect, useMemo, useState } from 'react';

import { loginUser, registerUser } from '../services/authService';
import { getProfile, updateProfile } from '../services/profileService';

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!token) {
      setUser(null);
      localStorage.removeItem('token');
      return;
    }

    localStorage.setItem('token', token);

    getProfile()
      .then((profile) => setUser(profile))
      .catch(() => {
        setToken('');
        setUser(null);
        localStorage.removeItem('token');
      });
  }, [token]);

  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const response = await loginUser(credentials);
      setToken(response.token);
      setUser(response.user);
      return response;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (payload) => {
    setIsLoading(true);
    try {
      const response = await registerUser(payload);
      setToken(response.token);
      setUser(response.user);
      return response;
    } finally {
      setIsLoading(false);
    }
  };

  const saveProfile = async (payload) => {
    const updated = await updateProfile(payload);
    setUser(updated);
    return updated;
  };

  const logout = () => {
    setToken('');
    setUser(null);
    localStorage.removeItem('token');
  };

  const value = useMemo(
    () => ({ token, user, isLoading, login, register, logout, saveProfile }),
    [token, user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

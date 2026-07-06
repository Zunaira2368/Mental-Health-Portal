import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('mhcp_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('mhcp_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('mhcp_user');
    }
  }, [user]);

  const login = (userData) => setUser(userData);
  const logout = () => setUser(null);
  const updateUser = (data) =>
    setUser(prev => prev ? { ...prev, ...data } : null);
  const clearMustChangePassword = () =>
    setUser(prev => prev ? { ...prev, mustChangePassword: false } : null);
  const refreshUser = async () => {
    // Refresh user data from API if needed
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser, clearMustChangePassword, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

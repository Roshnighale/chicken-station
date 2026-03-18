// client/src/context/AuthContext.js
// Global authentication state management

import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('cs_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  // Login: store user + JWT in state and localStorage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('cs_user', JSON.stringify(userData));
  };

  // Logout: clear everything
  const logout = () => {
    setUser(null);
    localStorage.removeItem('cs_user');
  };

  // Helper: get auth header for API requests
  const getAuthHeader = () => ({
    Authorization: user?.token ? `Bearer ${user.token}` : '',
    'Content-Type': 'application/json',
  });

  return (
    <AuthContext.Provider value={{ user, login, logout, getAuthHeader }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check localStorage on app load
    const storedUser = localStorage.getItem('househunt_user');
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        if (parsed && parsed.token) {
          setUser(parsed);
        } else {
          localStorage.removeItem('househunt_user');
        }
      } catch (err) {
        console.error('Error parsing user session from localStorage:', err);
        localStorage.removeItem('househunt_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    if (res.data && res.data.success) {
      setUser(res.data.data);
      localStorage.setItem('househunt_user', JSON.stringify(res.data.data));
    }
    return res.data;
  };

  const register = async (userData) => {
    const res = await API.post('/auth/register', userData);
    if (res.data && res.data.success) {
      setUser(res.data.data);
      localStorage.setItem('househunt_user', JSON.stringify(res.data.data));
    }
    return res.data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('househunt_user');
  };

  const updateUser = (updatedData) => {
    const newUserState = { ...user, ...updatedData };
    setUser(newUserState);
    localStorage.setItem('househunt_user', JSON.stringify(newUserState));
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
        isAuthenticated: !!user,
        role: user ? user.role : null
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('techyatra_token');

        if (!token) {
          setUser(null);
          return;
        }

        const { data } = await api.get('/auth/me');
        setUser(data.user);
      } catch (error) {
        localStorage.removeItem('techyatra_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password });

    localStorage.setItem('techyatra_token', data.token);
    setUser(data.user);

    return data.user;
  };

  const register = async (fullName, email, password) => {
    const { data } = await api.post('/auth/register', { fullName, email, password });

    localStorage.setItem('techyatra_token', data.token);
    setUser(data.user);

    return data.user;
  };

  const completeOnboarding = async (onboardingData) => {
    const { data } = await api.put('/auth/onboarding', { onboardingData });

    localStorage.setItem(`techyatra_onboarding_${data.user._id}`, JSON.stringify(onboardingData));
    setUser(data.user);

    return data.user;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('techyatra_token');
      setUser(null);
    }
  };

  const forgotPassword = async (email) => {
    const { data } = await api.post('/auth/forgot-password', { email });
    return data;
  };

  const resetPassword = async (token, password) => {
    const { data } = await api.put(`/auth/reset-password/${token}`, { password });
    if (data.token && data.user) {
      localStorage.setItem('techyatra_token', data.token);
      setUser(data.user);
    }
    return data;
  };

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    forgotPassword,
    resetPassword,
    completeOnboarding,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

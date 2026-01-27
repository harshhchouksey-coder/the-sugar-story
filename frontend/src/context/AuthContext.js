import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Check for existing token
    const token = localStorage.getItem('admin_token');
    const email = localStorage.getItem('admin_email');
    
    if (token && email) {
      setAdmin({ token, email });
    }
    setLoading(false);
  }, []);
  
  const login = async (email, password) => {
    try {
      const response = await axios.post(`${API}/admin/login`, {
        email,
        password
      });
      
      if (response.data.success) {
        const { token, email: adminEmail } = response.data;
        localStorage.setItem('admin_token', token);
        localStorage.setItem('admin_email', adminEmail);
        setAdmin({ token, email: adminEmail });
        return { success: true };
      }
    } catch (error) {
      return { 
        success: false, 
        error: error.response?.data?.detail || 'Login failed' 
      };
    }
  };
  
  const logout = () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_email');
    setAdmin(null);
  };
  
  const getAuthHeader = () => {
    const token = localStorage.getItem('admin_token');
    return token ? { Authorization: `Bearer ${token}` } : {};
  };
  
  const value = {
    admin,
    loading,
    isAuthenticated: !!admin,
    login,
    logout,
    getAuthHeader
  };
  
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

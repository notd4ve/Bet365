import React, { createContext, useState, useEffect } from 'react';
import { seedLocalStorage } from '../Data/MockData';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedLocalStorage();
    const auth = JSON.parse(localStorage.getItem('epl_app_auth') || '{}');
    if (auth.user && auth.token) {
      setUser(auth.user);
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    const foundUser = data.users?.find(u => u.email === email && u.password === password);
    
    if (!foundUser) {
      throw new Error('Invalid credentials');
    }
    
    const { password: _, ...userWithoutPassword } = foundUser;
    const token = btoa(JSON.stringify({ userId: foundUser.id, email: foundUser.email }));
    
    localStorage.setItem('epl_app_auth', JSON.stringify({ user: userWithoutPassword, token }));
    setUser(userWithoutPassword);
    return userWithoutPassword;
  };

  const register = async (username, email, password) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const data = JSON.parse(localStorage.getItem('epl_app_data') || '{}');
    
    if (data.users?.some(u => u.email === email)) {
      throw new Error('Email already exists');
    }
    if (data.users?.some(u => u.username === username)) {
      throw new Error('Username already taken');
    }
    
    const newUser = {
      id: Date.now(),
      username,
      email,
      password,
      totalPoints: 0
    };
    
    data.users = [...(data.users || []), newUser];
    localStorage.setItem('epl_app_data', JSON.stringify(data));
    
    const { password: _, ...userWithoutPassword } = newUser;
    const token = btoa(JSON.stringify({ userId: newUser.id, email: newUser.email }));
    
    localStorage.setItem('epl_app_auth', JSON.stringify({ user: userWithoutPassword, token }));
    setUser(userWithoutPassword);
    return userWithoutPassword;
  };

  const logout = () => {
    localStorage.removeItem('epl_app_auth');
    setUser(null);
  };

  const updateUserPoints = (newPoints) => {
    if (user) {
      const updatedUser = { ...user, totalPoints: newPoints };
      setUser(updatedUser);
      const auth = JSON.parse(localStorage.getItem('epl_app_auth') || '{}');
      localStorage.setItem('epl_app_auth', JSON.stringify({ ...auth, user: updatedUser }));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateUserPoints, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
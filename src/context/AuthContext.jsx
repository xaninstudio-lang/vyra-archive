import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Check if user was already logged in when the app starts
  useEffect(() => {
    const savedUser = localStorage.getItem('vyra_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const login = (email) => {
    // OWNER: Add your authorized emails here
    const authorized = ['serika@vyra.com', 'admin@vyra.com'];
    
    if (authorized.includes(email.toLowerCase())) {
      const userData = { email, accessLevel: 'ELITE', joined: '2026' };
      setUser(userData);
      localStorage.setItem('vyra_user', JSON.stringify(userData));
      return { success: true };
    }
    return { success: false, message: "IDENTITY NOT RECOGNIZED." };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('vyra_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
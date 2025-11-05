import { createContext, useContext, useEffect, useState } from 'react';
import { getAuthToken, getCurrentUser, setAuthToken, setCurrentUser } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getCurrentUser());
  const [token, setToken] = useState(getAuthToken());

  useEffect(() => {
    if (token) setAuthToken(token);
  }, [token]);

  const login = (newToken, newUser) => {
    setToken(newToken);
    setAuthToken(newToken);
    setUser(newUser);
    setCurrentUser(newUser);
  };

  const logout = () => {
    setToken(null);
    setAuthToken(null);
    setUser(null);
    setCurrentUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, setUser, setToken, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

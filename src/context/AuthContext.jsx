import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('bv_user')) || null;
    } catch { return null; }
  });

  useEffect(() => {
    if(user) localStorage.setItem('bv_user', JSON.stringify(user));
    else localStorage.removeItem('bv_user');
  }, [user]);

  const login = (email, password) => {
    // demo auth: accept any non-empty
    if(!email) return false;
    const stored = JSON.parse(localStorage.getItem('bv_users') || '[]');
    const found = stored.find(u => u.email === email && u.password === password);
    if(found){
      setUser(found);
      return true;
    }
    return false;
  };

  const signup = (name, email, password, avatarDataUrl=null) => {
    const stored = JSON.parse(localStorage.getItem('bv_users') || '[]');
    if(stored.find(u => u.email === email)) return false;
    const newUser = { name, email, password, avatar: avatarDataUrl };
    stored.push(newUser);
    localStorage.setItem('bv_users', JSON.stringify(stored));
    setUser(newUser);
    return true;
  };

  const updateProfile = (patch) => {
    const stored = JSON.parse(localStorage.getItem('bv_users') || '[]');
    const updated = stored.map(u => u.email === user.email ? { ...u, ...patch } : u);
    localStorage.setItem('bv_users', JSON.stringify(updated));
    const newUser = { ...user, ...patch };
    setUser(newUser);
  };

  const logout = () => setUser(null);

  return <AuthContext.Provider value={{ user, login, signup, logout, updateProfile }}>{children}</AuthContext.Provider>
}

export function useAuth(){ return useContext(AuthContext) }

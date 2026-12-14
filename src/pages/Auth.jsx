import { createContext, useContext, useState } from "react";

// יצירת Context
const AuthContext = createContext();

// יצירת Provider
export function AuthProvider({ children }) {

  const [user, setUser] = useState(null);

  // התחברות
  function login(name) {
    setUser({ name });
  }

  // התנתקות
  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// יצירת Hook לשימוש נוח ב-Context
export function useAuth() {
  return useContext(AuthContext);
}

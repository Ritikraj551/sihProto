import React, { createContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user"));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  function login(email, password) {
    // Dummy authentication — replace with real backend
    const fakeUser = { name: "Demo User", email };
    setUser(fakeUser);
    return true;
  }

  function signup(name, email, password) {
    const fakeUser = { name, email };
    setUser(fakeUser);
    return true;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthContext;

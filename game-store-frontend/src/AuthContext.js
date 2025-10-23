import React, { createContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [role, setRole] = useState("Unregistered");
  const [username, setUsername] = useState("");

  // ✅ Logout funkcija
  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("username");
  localStorage.removeItem("userId"); // DODAJ OVO
  setUsername("");
  setRole("Unregistered");
};

  // ✅ Login funkcija
  const login = (token) => {
  try {
    const decoded = jwtDecode(token);
    localStorage.setItem("token", token);
    localStorage.setItem("role", decoded.role);
    localStorage.setItem("username", decoded.username);
    localStorage.setItem("userId", decoded["http://schemas.xmlsoap.org/ws/2005/05/identity/claims/nameidentifier"]); // DODAJ OVO
    setUsername(decoded.username);
    setRole(decoded.role);
  } catch (err) {
    console.error("Greška pri dekodiranju tokena:", err);
  }
};

  // ✅ Kad se aplikacija pokrene — proveri da li postoji token
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      try {
        const decoded = jwtDecode(token);
        setUsername(decoded.username);
        setRole(decoded.role);
      } catch (err) {
        console.error("❌ Nevažeći token:", err);
        logout(); // 🔧 sada zovemo ispravno definisani logout
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ username, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

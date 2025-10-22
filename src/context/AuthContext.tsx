"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { useNavigate } from "react-router-dom";
import { showSuccess, showError } from "@/utils/toast"; // Corrected import

interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("isAuthenticated") === "true";
    }
    return false;
  });
  const navigate = useNavigate();

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("isAuthenticated", String(isAuthenticated));
    }
  }, [isAuthenticated]);

  const login = (username: string) => {
    // In a real app, you'd validate credentials against a backend
    if (username === "admin") {
      setIsAuthenticated(true);
      navigate("/dashboard");
      showSuccess("Logged in successfully!"); // Using showSuccess
    } else {
      showError("Invalid username. Try 'admin'."); // Using showError
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    navigate("/");
    showSuccess("Logged out successfully!"); // Using showSuccess
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
import React, { createContext, useContext, useState, useEffect } from "react";
import { authService } from "../../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const verifyUser = async () => {
      // Skip verification if not on admin route
      if (!window.location.pathname.startsWith("/admin")) {
        setLoading(false);
        return;
      }

      const token = localStorage.getItem("authToken");
      const storedUser = localStorage.getItem("adminUser");

      if (token && storedUser) {
        try {
          // Verify token with backend
          const response = await authService.verifyToken();
          if (response.success) {
            setUser(response.user);
          } else {
            // Token invalid, clear storage
            localStorage.removeItem("authToken");
            localStorage.removeItem("adminUser");
          }
        } catch (error) {
          console.error("Token verification failed:", error);
          // Token invalid, clear storage
          localStorage.removeItem("authToken");
          localStorage.removeItem("adminUser");
        }
      }
      setLoading(false);
    };

    verifyUser();
  }, []);

  const login = async (email, password) => {
    try {
      const response = await authService.login(email, password);

      if (response.success && response.user) {
        setUser(response.user);
        return { success: true };
      }

      return { success: false, error: "Login failed" };
    } catch (error) {
      console.error("Login error:", error);
      return {
        success: false,
        error: typeof error === "string" ? error : "Invalid credentials",
      };
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      setUser(null);
    }
  };

  const isAuthenticated = () => {
    return user !== null;
  };

  return (
    <AuthContext.Provider
      value={{ user, login, logout, isAuthenticated, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

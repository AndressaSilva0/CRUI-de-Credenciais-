import React, { useState, type ReactNode } from "react";
import {
  login as apiLogin,
  logout as apiLogout,
  type LoginCredentials,
} from "../services/api";
import { AuthContext } from "./AuthContext";

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const hasStoredToken = !!localStorage.getItem("token");

  const [isAuthenticated, setIsAuthenticated] =
    useState<boolean>(hasStoredToken);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    setIsLoading(true);
    setError(null);

    try {
      await apiLogin(credentials);
      setIsAuthenticated(true);
    } catch (err: unknown) {
      const errorMessage =
        err instanceof Error ? err.message : "Falha ao realizar login";
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    apiLogout();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isLoading,
        error,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

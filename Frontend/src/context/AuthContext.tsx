import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import type {
  LoginResponseDto,
  UserRole,
} from "../types/Auth";

import {
  setAccessToken,
} from "../api/axiosClient";
import { authApi } from "../api/authApi";
import axiosClient from "../api/axiosClient";

interface AuthUser {
  userId: string;
  societyId: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  login: (data: LoginResponseDto) => void;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  isLoading: boolean;
}

const AuthContext =
  createContext<AuthContextType | undefined>(
    undefined
  );

export function AuthProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [user, setUser] =
    useState<AuthUser | null>(null);

  const [token, setToken] =
    useState<string | null>(null);

  const [isLoading, setIsLoading] =
    useState(true);

  // --------------------------------------------------
  // Login
  // --------------------------------------------------

  const login = (
    data: LoginResponseDto
  ) => {
    const authUser: AuthUser = {
      userId: data.userId,
      societyId: data.societyId,
      name: data.name,
      email: data.email,
      role: data.role,
    };

    setToken(data.accessToken);
    setUser(authUser);

    setAccessToken(data.accessToken);
  };

  // --------------------------------------------------
  // Logout
  // --------------------------------------------------

  const logout = async (): Promise<void> => {
  try {
    await authApi.logout();
  } catch (error) {
    console.error("Logout request failed:", error);
  } finally {
    setToken(null);
    setUser(null);
    setAccessToken(null);
  }
};

  // --------------------------------------------------
  // Restore session when application starts
  // --------------------------------------------------

  useEffect(() => {
  const restoreSession = async () => {
    try {
      const response =
        await axiosClient.post<LoginResponseDto>(
          "auth/refresh"
        );

      const data = response.data;
      const authUser: AuthUser = {
        userId: data.userId,
        societyId: data.societyId,
        name: data.name,
        email: data.email,
        role: data.role,
      };

      setToken(data.accessToken);
      setAccessToken(data.accessToken);
      setUser(authUser);

    } catch {
      setToken(null);
      setUser(null);
      setAccessToken(null);

    } finally {
      setIsLoading(false);
    }
  };

  restoreSession();
}, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        login,
        logout,
        isAuthenticated: !!token,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context =
    useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
}
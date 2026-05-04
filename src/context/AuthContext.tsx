import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

type AuthCtx = {
  isAuthenticated: boolean;
  userEmail: string | null;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string) => { ok: boolean; message?: string };
  logout: () => void;
};

const AUTH_KEY = "miki-auth";
const AUTH_USER_KEY = "miki-auth-user";
const USERS_KEY = "miki-users";
const Ctx = createContext<AuthCtx | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => localStorage.getItem(AUTH_KEY) === "1");
  const [userEmail, setUserEmail] = useState<string | null>(() => localStorage.getItem(AUTH_USER_KEY));

  const readUsers = (): Record<string, string> => {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return {};
    try {
      return JSON.parse(raw) as Record<string, string>;
    } catch {
      return {};
    }
  };

  const login = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) return false;
    const users = readUsers();
    if (users[cleanEmail] !== password) return false;
    localStorage.setItem(AUTH_KEY, "1");
    localStorage.setItem(AUTH_USER_KEY, cleanEmail);
    setIsAuthenticated(true);
    setUserEmail(cleanEmail);
    return true;
  };

  const register = (email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      return { ok: false, message: "E-poçt və şifrəni daxil edin." };
    }
    const users = readUsers();
    if (users[cleanEmail]) {
      return { ok: false, message: "Bu e-poçt artıq qeydiyyatdan keçib." };
    }
    users[cleanEmail] = password;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    return { ok: true };
  };

  const logout = () => {
    localStorage.removeItem(AUTH_KEY);
    localStorage.removeItem(AUTH_USER_KEY);
    setIsAuthenticated(false);
    setUserEmail(null);
  };

  const value = useMemo(
    () => ({ isAuthenticated, userEmail, login, register, logout }),
    [isAuthenticated, userEmail],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useAuth = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useAuth must be used within AuthProvider");
  return c;
};

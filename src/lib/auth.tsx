import { createContext, useContext, useMemo, useState } from "react";
import { ApiClient, loadToken, saveToken } from "../api";
import { getApiBaseUrl } from "./env";

export type AuthUser = { id: number; name: string; email: string };

export type AuthContextValue = {
  client: ApiClient;
  token: string | null;
  user: AuthUser | null;
  setToken: (t: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(loadToken());
  const [user, setUser] = useState<AuthUser | null>(null);
  const client = useMemo(() => new ApiClient(getApiBaseUrl(), token), [token]);

  const login = async (email: string, password: string) => {
    const res = await client.login(email, password);
    setToken(res.token);
    saveToken(res.token);
    if (res.user) setUser({ id: res.user.id, name: res.user.name, email: res.user.email });
  };
  const logout = () => {
    setToken(null);
    saveToken(null);
    setUser(null);
  };

  const value: AuthContextValue = { client, token, user, setToken, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthProvider is missing in tree");
  return ctx;
}

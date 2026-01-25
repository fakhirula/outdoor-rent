import { createContext, useContext, useMemo, useState, useEffect } from "react";
import { ApiClient, loadToken, saveToken } from "../api";
import { getApiBaseUrl } from "./env";

export type AuthUser = { id: number; name: string; email: string; role?: string };

export type AuthContextValue = {
  client: ApiClient;
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  setToken: (t: string | null) => void;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(loadToken());
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(!!token);
  const client = useMemo(() => new ApiClient(getApiBaseUrl(), token), [token]);

  // Load user info when token changes
  useEffect(() => {
    if (token) {
      setLoading(true);
      client.me()
        .then((res) => {
          if (res.user) {
            setUser({
              id: res.user.id,
              name: res.user.name,
              email: res.user.email,
              role: res.user.role,
            });
          }
        })
        .catch((err) => {
          console.error("Failed to load user info:", err);
          if (err.message.includes('401')) {
            setToken(null);
            saveToken(null);
            setUser(null);
          }
        })
        .finally(() => setLoading(false));
    } else {
      setUser(null);
      setLoading(false);
    }
  }, [token, client]);

  const login = async (email: string, password: string) => {
    const res = await client.login(email, password);
    setToken(res.token);
    saveToken(res.token);
    if (res.user) setUser({ id: res.user.id, name: res.user.name, email: res.user.email, role: res.user.role });
    setLoading(false);
  };
  const logout = () => {
    setToken(null);
    saveToken(null);
    setUser(null);
    setLoading(false);
  };

  const value: AuthContextValue = { client, token, user, loading, setToken, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("AuthProvider is missing in tree");
  return ctx;
}

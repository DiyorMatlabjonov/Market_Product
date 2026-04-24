import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../api/api";

const AdminAuthContext = createContext(null);

const getStoredAdminUser = () => {
  const raw = localStorage.getItem("admin_user");

  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    localStorage.removeItem("admin_user");
    return null;
  }
};

export const AdminAuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("admin_token") || "");
  const [user, setUser] = useState(() => getStoredAdminUser());
  const [loading, setLoading] = useState(false);

  const clearSession = () => {
    setToken("");
    setUser(null);
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
  };

  useEffect(() => {
    if (!token) {
      return;
    }

    const bootstrap = async () => {
      try {
        const { data } = await api.get("/auth/me");
        if (data.user.role !== "admin") {
          clearSession();
          return;
        }
        setUser(data.user);
        localStorage.setItem("admin_user", JSON.stringify(data.user));
      } catch (error) {
        clearSession();
      }
    };

    bootstrap();
  }, [token]);

  const login = async ({ email, password }) => {
    setLoading(true);

    try {
      const { data } = await api.post("/admin/login", { email, password });
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("admin_token", data.token);
      localStorage.setItem("admin_user", JSON.stringify(data.user));
      return { ok: true };
    } catch (error) {
      clearSession();
      return {
        ok: false,
        message: error.response?.data?.message || "Admin login failed. Check email and password."
      };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => clearSession();

  const value = useMemo(
    () => ({ token, user, loading, login, logout, isAuthenticated: Boolean(token) }),
    [token, user, loading]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
};

export const useAdminAuth = () => useContext(AdminAuthContext);

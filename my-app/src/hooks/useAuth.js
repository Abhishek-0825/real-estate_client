import { useState } from "react";
import api from "../api/axios";
import { jwtDecode } from "jwt-decode";

export function useAuth() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Save token & user role
  const saveAuthData = (token) => {
    const decoded = jwtDecode(token);
    localStorage.setItem("token", token);
    localStorage.setItem("role", decoded.role);
    localStorage.setItem("user", JSON.stringify(decoded));
  };

  // 🔑 Login
  const login = async (emailOrMobile, password) => {
    try {
      setLoading(true);
      setError("");
      const res = await api.post("/auth/login", { emailOrMobile, password });
      saveAuthData(res.data.token);
      return { success: true, role: res.data.user.role };
    } catch (err) {
      setError(err.response?.data?.error || "Login failed");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  // 📝 Register
  const register = async (form) => {
    try {
      setLoading(true);
      setError("");
      const res = await api.post("/auth/register", form);
      saveAuthData(res.data.token);
      return { success: true, role: res.data.role };
    } catch (err) {
      setError(err.response?.data?.error || "Registration failed");
      return { success: false };
    } finally {
      setLoading(false);
    }
  };

  // 🚪 Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  // ✅ Check Auth
  const isAuthenticated = () => !!localStorage.getItem("token");

  // 👤 Get User
  const getUser = () => {
    try {
      const token = localStorage.getItem("token");
      return token ? jwtDecode(token) : null;
    } catch {
      return null;
    }
  };

  return { login, register, logout, isAuthenticated, getUser, loading, error };
}

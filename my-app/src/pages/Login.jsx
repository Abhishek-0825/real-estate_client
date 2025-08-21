import { useState } from "react";
import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/AuthInput";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const [emailOrMobile, setEmailOrMobile] = useState("");
  const [password, setPassword] = useState("");
  const { login, loading, error } = useAuth();

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await login(emailOrMobile, password);
    if (res.success) {
      // Redirect based on role
      if (res.role.toLowerCase() === "admin") {
        window.location.href = "/admin/dashboard";
      } else {
        window.location.href = "/buyer/dashboard";
      }
    }
  };

  return (
    <AuthLayout title="Welcome Back" subtitle="Login to manage your dream properties 🏠">
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <form onSubmit={handleLogin} className="space-y-5">
        <AuthInput
          placeholder="Email or Mobile"
          value={emailOrMobile}
          onChange={(e) => setEmailOrMobile(e.target.value)}
        />
        <AuthInput
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
      <p className="mt-6 text-center text-gray-600">
        Don’t have an account?{" "}
        <a href="/register" className="text-emerald-600 font-semibold hover:underline">
          Register
        </a>
      </p>
    </AuthLayout>
  );
}

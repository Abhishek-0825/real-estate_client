import { useState } from "react";
import AuthLayout from "../layouts/AuthLayout";
import AuthInput from "../components/AuthInput";
import AuthSelect from "../components/AuthSelect";
import { useAuth } from "../hooks/useAuth";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    role: "buyer",
  });
  const { register, loading, error } = useAuth();

  const handleRegister = async (e) => {
    e.preventDefault();
    const res = await register(form);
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
    <AuthLayout title="Create Account" subtitle="Join us today and start your real-estate journey 🏡">
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <form onSubmit={handleRegister} className="space-y-5">
        <AuthInput
          placeholder="Full Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <AuthInput
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <AuthInput
          placeholder="Mobile"
          value={form.mobile}
          onChange={(e) => setForm({ ...form, mobile: e.target.value })}
        />
        <AuthInput
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <AuthSelect
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value })}
          options={[
            { value: "buyer", label: "Buyer" },
            { value: "admin", label: "Admin" },
          ]}
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition disabled:opacity-50"
        >
          {loading ? "Registering..." : "Register"}
        </button>
      </form>
      <p className="mt-6 text-center text-gray-600">
        Already have an account?{" "}
        <a href="/login" className="text-emerald-600 font-semibold hover:underline">
          Login
        </a>
      </p>
    </AuthLayout>
  );
}

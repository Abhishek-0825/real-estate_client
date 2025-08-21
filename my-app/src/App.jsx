import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

function BuyerDashboard() {
  return <h1 className="text-center mt-20 text-3xl font-bold">👤 Buyer Dashboard</h1>;
}

function AdminDashboard() {
  return <h1 className="text-center mt-20 text-3xl font-bold">🛠 Admin Dashboard</h1>;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/buyer/dashboard"
          element={
            <ProtectedRoute role={["Buyer"]}>
              <BuyerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/"
          element={<h1 className="text-center mt-20 text-3xl font-bold">🏠 Home</h1>}
        />
      </Routes>
    </Router>
  );
}


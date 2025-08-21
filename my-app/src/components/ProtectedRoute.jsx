import { Navigate } from "react-router-dom";
import { isAuthenticated, getUserFromToken } from "../utils/auth";

export default function ProtectedRoute({ children, role }) {
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }

  const user = getUserFromToken();

  // Normalize case (Buyer vs buyer)
  const userRole = user.role.toLowerCase();

  if (role && !role.map(r => r.toLowerCase()).includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

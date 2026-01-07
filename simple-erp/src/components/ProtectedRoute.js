import { Navigate } from "react-router-dom";
import { getAuth } from "../auth";

export default function ProtectedRoute({ allowRoles, children }) {
  const auth = getAuth();
  if (!auth?.token) return <Navigate to="/login" />;

  const role = auth.user?.role;
  if (allowRoles && !allowRoles.includes(role)) return <Navigate to="/products" />;

  return children;
}

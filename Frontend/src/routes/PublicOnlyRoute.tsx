import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

interface PublicOnlyRouteProps {
  children: React.ReactNode;
}

export default function PublicOnlyRoute({
  children,
}: PublicOnlyRouteProps) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <>{children}</>;
  }

  if (user?.role === "Admin") {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (user?.role === "Resident") {
    return <Navigate to="/resident/dashboard" replace />;
  }

  if (user?.role === "Staff") {
    return <Navigate to="/staff/dashboard" replace />;
  }

  return <Navigate to="/" replace />;
}
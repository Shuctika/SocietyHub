import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import type { UserRole } from "../types/Auth";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: UserRole[];
}

export default function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const {
    isAuthenticated,
    user,
    isLoading,
  } = useAuth();

  // VERY IMPORTANT
  // Wait until AuthContext finishes restoring the session
  if (isLoading) {
    return <div>Loading...</div>;
  }

  // Only redirect AFTER session restoration is finished
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  // Check role
  if (
    allowedRoles &&
    (!user ||
      !allowedRoles.includes(user.role))
  ) {
    return (
      <Navigate
        to="/unauthorized"
        replace
      />
    );
  }

  return <>{children}</>;
}
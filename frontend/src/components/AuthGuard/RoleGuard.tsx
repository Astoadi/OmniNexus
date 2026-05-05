// src/components/auth/RoleGuard.tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

interface RoleGuardProps {
  allowedRoles: string[];
}

const RoleGuard = ({ allowedRoles }: RoleGuardProps) => {
  const { isAuthenticated, role } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login but save the current location to return later
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  if (!allowedRoles.includes(role || "")) {
    // If logged in but wrong role, send to unauthorized page or landing
    return <Navigate to="/" replace />;
  }

  // If everything is fine, render the child routes (the Layout + Page)
  return <Outlet />;
};

export default RoleGuard;

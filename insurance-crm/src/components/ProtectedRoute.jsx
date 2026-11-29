import { Navigate, Outlet } from "react-router";
import { useAuth0 } from "@auth0/auth0-react";

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth0();

  // Renders whichever child route matched (/dashboard, /settings, etc.)
  // return <Outlet />;
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

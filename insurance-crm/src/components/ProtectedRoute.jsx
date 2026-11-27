import { Navigate, Outlet } from "react-router";
// import { useSelector } from "react-redux";

export default function ProtectedRoute() {
  // Read auth state directly from your Redux store
  //   const user = useSelector((state) => state.auth.user);
  const user = true;

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Renders whichever child route matched (/dashboard, /settings, etc.)
  return <Outlet />;
}

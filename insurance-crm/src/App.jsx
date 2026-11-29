import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";
import { useDispatch } from "react-redux";
import { setAuthUser, clearAuthUser } from "./features/auth/authSlice";
import "./App.css";
import Footer from "./components/Footer";
import MainLayout from "./components/MainLayout";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./components/Login";
import Dashboard from "./features/dashboard/Dashboard";
import Customers from "./features/claims/pages/Customers";
import ClaimDetails from "./features/claims/pages/ClaimDetails";

import { registerLicense } from "@syncfusion/ej2-base";

// Registering Syncfusion<sup style="font-size:70%">&reg;</sup> license key
registerLicense(
  "NRAiBisUPQgoCzI3AR1rX1RadEFDX2hLflFwWGJbYlx4ZFRBallWTnRaSV9jS3hSd0drWHhbd3dTRWNbUE91Wg==",
);

import { useAuth0 } from "@auth0/auth0-react";
import LogoutButton from "./components/LogoutButton";
import Settings from "./features/settings/pages/Settings";
import Support from "./features/support/Support";

function App() {
  const { user, roles, isAuthenticated, isLoading } = useAuth0();
  const dispatch = useDispatch();

  useEffect(() => {
    // Wait until Auth0 finishes checking the session
    if (isLoading) return;

    if (isAuthenticated && user) {
      const payload = {
        user: user,
        isAuthenticated: isAuthenticated,
      };
      console.log("payload", payload);
      dispatch(setAuthUser(payload));
    } else {
      dispatch(clearAuthUser());
    }
  }, [isAuthenticated, isLoading, user, dispatch]);

  return (
    <div id="insurance-crm" className="bg-white">
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              isAuthenticated ? <Navigate to="/customers" replace /> : <Login />
            }
          />

          <Route path="/login" element={<Login />} />

          {/* Group all protected routes under one ProtectedRoute wrapper */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/customers" element={<Customers />} />
              <Route path="/cliamDetails/:claimId" element={<ClaimDetails />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/support" element={<Support />} />
            </Route>
          </Route>

          <Route path="/logout" element={<LogoutButton />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  );
}
export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router";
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

function App() {
  const { isAuthenticated } = useAuth0();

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

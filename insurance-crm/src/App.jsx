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

function App() {
  return (
    <div id="insurance-crm" className="bg-white">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />

          <Route path="/login" element={<Login />} />

          {/* Group all protected routes under one ProtectedRoute wrapper */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              {/* <Route path="/dashboard" element={<Dashboard />} /> */}
              <Route path="/customers" element={<Customers />} />
              <Route path="/cliamDetails/:claimId" element={<ClaimDetails />} />
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </div>
  );
}

export default App;

import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import CitizenLayout from "./layouts/CitizenLayout";
import DepartmentLayout from "./layouts/DepartmentLayout";

import CitizenHome from "./pages/citizen/Home";
import CitizenRecords from "./pages/citizen/Records";

import DepartmentLogin from "./pages/department/Login";
import DepartmentDashboard from "./pages/department/Dashboard";
import DepartmentNewRegistry from "./pages/department/NewRegistry";
import DepartmentQueue from "./pages/department/Queue";
import DepartmentRecords from "./pages/department/Records";
import RegistryDetail from "./pages/department/RegistryDetail";
import DepartmentHelp from "./pages/department/Help";

import Help from "./pages/Help";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Standalone department login page — no shared header/sidebar chrome.
            (Citizen login is now a popup card from the header, not a route.) */}
        <Route path="/department" element={<DepartmentLogin />} />
        <Route path="/department/login" element={<DepartmentLogin />} />

        {/* Citizen portal */}
        <Route element={<CitizenLayout />}>
          <Route path="/" element={<CitizenHome />} />
          <Route path="/citizen/help" element={<Help />} />
          <Route
            path="/citizen/records"
            element={
              <ProtectedRoute role="citizen">
                <CitizenRecords />
              </ProtectedRoute>
            }
          />
        </Route>

        {/* Department portal */}
        <Route element={<DepartmentLayout />}>
          <Route
            path="/department/dashboard"
            element={
              <ProtectedRoute role="official">
                <DepartmentDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/department/new-registry"
            element={
              <ProtectedRoute role="official">
                <DepartmentNewRegistry />
              </ProtectedRoute>
            }
          />
          <Route
            path="/department/queue"
            element={
              <ProtectedRoute role="official">
                <DepartmentQueue />
              </ProtectedRoute>
            }
          />
          <Route
            path="/department/records"
            element={
              <ProtectedRoute role="official">
                <DepartmentRecords />
              </ProtectedRoute>
            }
          />
          <Route
            path="/department/registry/:khasra"
            element={
              <ProtectedRoute role="official">
                <RegistryDetail />
              </ProtectedRoute>
            }
          />
          <Route
            path="/department/help"
            element={
              <ProtectedRoute role="official">
                <DepartmentHelp />
              </ProtectedRoute>
            }
          />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AuthProvider>
  );
}

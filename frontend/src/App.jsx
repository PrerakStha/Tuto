import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage.jsx";
import TermsPage from "./pages/TermsPage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProtectedRoutes from "./components/ProtectedRoutes.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/terms" element={<TermsPage />} />
      <Route path="/login" element={<AuthPage />} />

      <Route
        path="/dashboard"
        element={
          <ProtectedRoutes roles={["student"]}>
            <Dashboard title="Student Dashboard" />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/tutor/dashboard"
        element={
          <ProtectedRoutes roles={["tutor"]}>
            <Dashboard title="Tutor Dashboard" />
          </ProtectedRoutes>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoutes roles={["admin"]}>
            <Dashboard title="Admin Dashboard" />
          </ProtectedRoutes>
        }
      />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
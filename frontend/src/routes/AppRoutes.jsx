import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute.jsx";
import MainLayout from "../components/layout/MainLayout.jsx";

import LandingPage from "../pages/LandingPage.jsx";
import TermsPage from "../pages/TermsPage.jsx";
import AuthPage from "../pages/AuthPage.jsx";
import DashboardPage from "../pages/DashboardPage.jsx";
import BrowseSlotsPage from "../pages/BrowseSlotsPage.jsx";
import TutorAvailabilityPage from "../pages/TutorAvailabilityPage.jsx";
import AdminSlotsPage from "../pages/AdminSlotsPage.jsx";
import ProfilePage from "../pages/ProfilePage.jsx";
import AdminUsersPage from "../pages/AdminUsersPage.jsx";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<AuthPage mode="login" />} />
      <Route path="/register" element={<AuthPage mode="register" />} />

      <Route element={<MainLayout />}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/terms" element={<TermsPage />} />
        {/* any logged-in user */}
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        <Route element={<ProtectedRoute roles={["student"]} />}>
          <Route
            path="/dashboard"
            element={<DashboardPage title="Student Dashboard" />}
          />
          <Route path="/slots" element={<BrowseSlotsPage />} />
        </Route>

        <Route element={<ProtectedRoute roles={["tutor"]} />}>
          <Route
            path="/tutor/dashboard"
            element={<DashboardPage title="Tutor Dashboard" />}
          />
          <Route
            path="/tutor/availability"
            element={<TutorAvailabilityPage />}
          />
        </Route>

        <Route element={<ProtectedRoute roles={["admin"]} />}>
          <Route
            path="/admin/dashboard"
            element={<DashboardPage title="Admin Dashboard" />}
          />
          <Route path="/admin/slots" element={<AdminSlotsPage />} />
          <Route path="/admin/users" element={<AdminUsersPage />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

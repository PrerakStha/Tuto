import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "../utils/roleHelpers.js";
import AuthSidePanel from "../components/auth/AuthSidePanel.jsx";
import LoginForm from "../components/auth/LoginForm.jsx";
import RegisterForm from "../components/auth/RegisterForm.jsx";

// mode is "login" or "register", decided by the route
export default function AuthPage({ mode }) {
  const { user } = useAuth();

  // already logged in? skip this page
  if (user) return <Navigate to={homePathFor(user.role)} replace />;

  return (
    <div className="auth-layout">
      <AuthSidePanel />

      <div className="auth-right">
        <div className="tabs">
          <Link
            to="/login"
            className={mode === "login" ? "tab active" : "tab"}
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className={mode === "register" ? "tab active" : "tab"}
          >
            Register
          </Link>
        </div>

        {mode === "login" ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
}
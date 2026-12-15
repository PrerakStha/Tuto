import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { homePathFor } from "../utils/roleHelpers.js";
import AuthSidePanel from "../components/auth/AuthSidePanel.jsx";
import LoginForm from "../components/auth/LoginForm.jsx";
import RegisterForm from "../components/auth/RegisterForm.jsx";

export default function AuthPage() {
  const { user } = useAuth();
  const [mode, setMode] = useState("login"); // "login" or "register"

  // already logged in? skip this page
  if (user) return <Navigate to={homePathFor(user.role)} replace />;

  return (
    <div className="auth-layout">
      <AuthSidePanel />

      <div className="auth-right">
        <div className="tabs">
          <button
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => setMode("login")}
            type="button"
          >
            Log in
          </button>
          <button
            className={mode === "register" ? "tab active" : "tab"}
            onClick={() => setMode("register")}
            type="button"
          >
            Create account
          </button>
        </div>

        {mode === "login" ? <LoginForm /> : <RegisterForm />}
      </div>
    </div>
  );
}